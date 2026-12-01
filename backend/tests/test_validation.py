from io import BytesIO

import pandas as pd
from fastapi.testclient import TestClient

from app.services.validation import REQUIRED_COLUMNS, validate_frame
from app.main import app

client = TestClient(app)


def valid_row():
    return {"time": 1500, "status": 0, "trt": 1, "age": 52, "sex": "f", "ascites": 0,
            "hepato": 1, "spiders": 0, "edema": 0.5, "bili": 1.4, "chol": 260,
            "albumin": 3.5, "copper": 65, "alk.phos": 1250, "ast": 115,
            "trig": 120, "platelet": 250, "protime": 10.6}


def test_valid_dataset_codes_and_decimal_category():
    report = validate_frame(pd.DataFrame([valid_row()]))
    assert report["valid_rows"] == 1
    assert not report["errors"]
    assert not report["structure_errors"]


def test_reports_row_column_and_reason_for_bad_values():
    row = valid_row()
    row["bili"] = "not-a-number"
    row["sex"] = "x"
    row["albumin"] = None
    report = validate_frame(pd.DataFrame([row]))
    assert report["valid_rows"] == 0
    assert {(item["column"], item["reason"]) for item in report["errors"]} >= {
        ("bili", "Must be a number."), ("sex", "Unsupported category."),
        ("albumin", "Required value is missing."),
    }


def test_out_of_range_value_is_blocking_error_and_extra_target_column_is_accepted():
    row = valid_row() | {"age": 101, "stage": 3}
    report = validate_frame(pd.DataFrame([row], columns=REQUIRED_COLUMNS + ["stage"]))
    assert report["errors"][0]["column"] == "age"
    assert "Enter the correct range values" in report["errors"][0]["reason"]
    assert not report["warnings"]


def test_missing_and_unexpected_columns_are_structure_errors():
    row = valid_row() | {"surprise": 4}
    del row["time"]
    report = validate_frame(pd.DataFrame([row]))
    assert "time" in report["missing_columns"]
    assert "surprise" in report["unexpected_columns"]
    assert report["structure_errors"]


def test_batch_validation_and_prediction_reject_invalid_and_out_of_range_values():
    csv = pd.DataFrame([valid_row()]).to_csv(index=False).encode()
    checked = client.post("/api/validate-batch", files={"file": ("patients.csv", BytesIO(csv), "text/csv")})
    assert checked.status_code == 200
    assert checked.json()["valid_rows"] == 1
    invalid = pd.DataFrame([valid_row() | {"bili": "bad"}]).to_csv(index=False).encode()
    refused = client.post("/api/predict-batch", files={"file": ("patients.csv", BytesIO(invalid), "text/csv")})
    assert refused.status_code == 422
    assert refused.json()["error"]["errors"][0]["column"] == "bili"
    out_of_range = pd.DataFrame([valid_row() | {"age": 101}]).to_csv(index=False).encode()
    warned = client.post("/api/predict-batch", files={"file": ("patients.csv", BytesIO(out_of_range), "text/csv")})
    assert warned.status_code == 422
    assert warned.json()["error"]["errors"][0]["column"] == "age"
    assert "Enter the correct range values" in warned.json()["error"]["errors"][0]["reason"]

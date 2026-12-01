"""Shared request and tabular validation before inference preprocessing."""
from __future__ import annotations

import math
from typing import Any

import pandas as pd

NUMERIC_RANGES = {
    "time": (41, 4795), "age": (26.28, 100), "bili": (0.30, 28),
    "chol": (120, 1775), "albumin": (1.96, 4.64), "copper": (4, 588),
    "alk.phos": (289, 13862.4), "ast": (26.35, 457.25), "trig": (33, 598),
    "platelet": (62, 721), "protime": (9, 18),
}
CATEGORIES = {
    "status": {"0", "1", "2"}, "trt": {"1", "2"}, "sex": {"f", "m"},
    "ascites": {"0", "1"}, "hepato": {"0", "1"}, "spiders": {"0", "1"},
    "edema": {"0", "0.0", "0.5", "1", "1.0"},
}
REQUIRED_COLUMNS = ["time", "status", "trt", "age", "sex", "ascites", "hepato", "spiders", "edema", "bili", "chol", "albumin", "copper", "alk.phos", "ast", "trig", "platelet", "protime"]
ALIASES = {"alk_phos": "alk.phos", "alk.phos": "alk.phos"}


def normalize_column(value: Any) -> str:
    name = str(value).strip().lower().replace(" ", "_")
    return ALIASES.get(name, name)


def validate_frame(frame: pd.DataFrame) -> dict[str, Any]:
    normalized = frame.copy()
    normalized.columns = [normalize_column(column) for column in normalized.columns]
    if normalized.columns.duplicated().any():
        return {"total_rows": len(frame), "valid_rows": 0, "errors": [], "warnings": [], "structure_errors": ["Duplicate column names after normalization."], "missing_columns": [], "unexpected_columns": []}
    normalized = normalized.drop(columns=[column for column in ("id", "stage") if column in normalized.columns])
    cols = set(normalized.columns)
    missing = sorted(set(REQUIRED_COLUMNS) - cols)
    unexpected = sorted(cols - set(REQUIRED_COLUMNS))
    structure = []
    if not len(frame): structure.append("The uploaded file contains no data rows.")
    if missing: structure.append("Missing required columns: " + ", ".join(missing))
    if unexpected: structure.append("Unexpected columns: " + ", ".join(unexpected))
    errors: list[dict[str, Any]] = []
    warnings: list[dict[str, Any]] = []
    if not missing and not unexpected:
        seen: set[tuple] = set()
        for idx, (_, row) in enumerate(normalized.iterrows(), start=2):
            row_errors = []
            for column in REQUIRED_COLUMNS:
                raw = row[column]
                value = None if pd.isna(raw) else str(raw).strip()
                if not value:
                    row_errors.append({"row": idx, "column": column, "value": "", "reason": "Required value is missing."})
                    continue
                if column in NUMERIC_RANGES:
                    try: number = float(value)
                    except (TypeError, ValueError):
                        row_errors.append({"row": idx, "column": column, "value": value, "reason": "Must be a number."}); continue
                    if not math.isfinite(number):
                        row_errors.append({"row": idx, "column": column, "value": value, "reason": "Must be a finite number."}); continue
                    low, high = NUMERIC_RANGES[column]
                    if number < low or number > high:
                        row_errors.append({"row": idx, "column": column, "value": value, "reason": f"Enter the correct range values ({low}–{high})."})
                else:
                    category = value if column == "sex" else value.lower()
                    if column != "sex":
                        try: category = str(float(category)).removesuffix(".0")
                        except ValueError: pass
                    if category not in CATEGORIES[column]:
                        row_errors.append({"row": idx, "column": column, "value": value, "reason": "Unsupported category."})
            fingerprint = tuple("" if pd.isna(v) else str(v).strip() for v in row.tolist())
            if fingerprint in seen:
                row_errors.append({"row": idx, "column": "row", "value": "duplicate", "reason": "Duplicate record."})
            seen.add(fingerprint)
            errors.extend(row_errors)
    bad_rows = {item["row"] for item in errors}
    valid_rows = 0 if structure else max(0, len(frame) - len(bad_rows))
    return {"total_rows": len(frame), "valid_rows": valid_rows, "errors": errors, "warnings": warnings, "structure_errors": structure, "missing_columns": missing, "unexpected_columns": unexpected}


def validate_patient(data: dict[str, Any]) -> list[dict[str, Any]]:
    issues = []
    for column in REQUIRED_COLUMNS:
        raw = data.get(column)
        if raw is None or (isinstance(raw, str) and not raw.strip()):
            issues.append({"column": column, "value": raw, "reason": "Required value is missing."}); continue
        if column in NUMERIC_RANGES:
            try: value = float(raw)
            except (ValueError, TypeError):
                issues.append({"column": column, "value": raw, "reason": "Must be a number."}); continue
            if not math.isfinite(value):
                issues.append({"column": column, "value": raw, "reason": "Must be a finite number."})
            else:
                low, high = NUMERIC_RANGES[column]
                if value < low or value > high:
                    issues.append({"column": column, "value": raw, "reason": f"Enter the correct range values ({low}–{high})."})
        else:
            category = str(raw).strip()
            if column != "sex":
                category = category.lower()
            if column != "sex":
                try: category = str(float(category)).removesuffix(".0")
                except ValueError: pass
            if category not in CATEGORIES[column]:
                issues.append({"column": column, "value": raw, "reason": "Unsupported category."})
    return issues




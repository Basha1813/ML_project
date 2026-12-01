from __future__ import annotations

from io import BytesIO

import pandas as pd
from fastapi import APIRouter, File, HTTPException, UploadFile
from fastapi.responses import StreamingResponse

from ..schemas.prediction_schema import BatchResponse, PatientInput, PredictionResponse
from ..services.prediction_service import DISCLAIMER, predict_frame, result_rows
from ..services.validation import validate_frame, validate_patient

router = APIRouter(tags=["Predictions"])
MAX_UPLOAD_BYTES = 5 * 1024 * 1024


def read_upload(upload: UploadFile, content: bytes) -> pd.DataFrame:
    suffix = (upload.filename or "").lower().rsplit(".", 1)[-1]
    if suffix not in {"csv", "xlsx"}:
        raise HTTPException(400, "Unsupported file type. Upload CSV or XLSX.")
    content_type = (upload.content_type or "").lower()
    accepted_types = {"", "application/octet-stream", "application/zip", "text/plain"}
    accepted_types.add("text/csv" if suffix == "csv" else "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
    if content_type not in accepted_types:
        raise HTTPException(400, "File extension and content type do not match. Upload a CSV or XLSX file.")
    if not content:
        raise HTTPException(400, "Uploaded file is empty.")
    try:
        return pd.read_csv(BytesIO(content)) if suffix == "csv" else pd.read_excel(BytesIO(content), engine="openpyxl")
    except Exception as exc:
        raise HTTPException(400, "Could not read the uploaded file.") from exc


async def uploaded_frame(upload: UploadFile) -> pd.DataFrame:
    content = await upload.read(MAX_UPLOAD_BYTES + 1)
    if len(content) > MAX_UPLOAD_BYTES:
        raise HTTPException(413, "Uploaded file exceeds the 5 MB limit.")
    return read_upload(upload, content)


@router.post("/predict", response_model=PredictionResponse, summary="Predict one patient's stage")
def predict(patient: PatientInput) -> PredictionResponse:
    data = patient.model_dump(by_alias=True)
    issues = validate_patient(data)
    if issues:
        raise HTTPException(422, {"message": "Patient input contains invalid values.", "errors": issues})
    _, predictions, confidence = predict_frame(pd.DataFrame([data]))
    label = "Advanced Stage" if predictions[0] else "Early Stage"
    return PredictionResponse(prediction=predictions[0], stage=label, confidence=confidence[0], disclaimer=DISCLAIMER)


@router.post("/validate-batch", summary="Validate uploaded patient rows")
async def validate_batch(file: UploadFile = File(...)) -> dict:
    return validate_frame(await uploaded_frame(file))


@router.post("/predict-batch", response_model=BatchResponse, summary="Predict a CSV or XLSX patient cohort")
async def predict_batch(file: UploadFile = File(...)) -> BatchResponse:
    frame = await uploaded_frame(file)
    report = validate_frame(frame)
    if report["structure_errors"]:
        raise HTTPException(400, {"message": "Invalid batch file structure.", **report})
    if report["errors"]:
        raise HTTPException(422, {"message": "Batch contains invalid row values.", **report})
    rows = result_rows(frame)
    return BatchResponse(results=rows, count=len(rows))


@router.post("/predict-batch/download", summary="Download batch predictions as CSV or XLSX")
async def download_batch(format: str = "csv", file: UploadFile = File(...)) -> StreamingResponse:
    frame = await uploaded_frame(file)
    report = validate_frame(frame)
    if report["structure_errors"]:
        raise HTTPException(400, {"message": "Invalid batch file structure.", **report})
    if report["errors"]:
        raise HTTPException(422, {"message": "Batch validation must be resolved before downloading predictions.", **report})
    result = pd.DataFrame(result_rows(frame))
    if format == "csv":
        data = result.to_csv(index=False).encode("utf-8")
        return StreamingResponse(BytesIO(data), media_type="text/csv", headers={"Content-Disposition": "attachment; filename=predictions.csv"})
    if format == "xlsx":
        buffer = BytesIO()
        with pd.ExcelWriter(buffer, engine="openpyxl") as writer:
            result.to_excel(writer, index=False)
        return StreamingResponse(BytesIO(buffer.getvalue()), media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", headers={"Content-Disposition": "attachment; filename=predictions.xlsx"})
    raise HTTPException(400, "format must be csv or xlsx")

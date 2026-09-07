from pathlib import Path

from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse

from ..services.model_service import BACKEND_DIR, load_artifacts

router = APIRouter(tags=["Dataset"])
SAMPLE_FILE = BACKEND_DIR.parent / "Frontend" / "src" / "data" / "sample_dataset.csv"


@router.get("/dataset-info", summary="Get dataset fields and observed values")
def dataset_info() -> dict:
    return load_artifacts()["metadata"]["dataset_info"]


@router.get("/sample-dataset", summary="Download a sample derived from pbc.csv")
def sample_dataset() -> FileResponse:
    if not SAMPLE_FILE.exists():
        raise HTTPException(404, "Sample dataset has not been generated. Run model training first.")
    return FileResponse(SAMPLE_FILE, media_type="text/csv", filename="sample_dataset.csv")

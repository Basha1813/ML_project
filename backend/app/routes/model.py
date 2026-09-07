from fastapi import APIRouter

from ..services.model_service import load_artifacts

router = APIRouter(tags=["Model"])


@router.get("/model-info", summary="Get saved training configuration")
def model_info() -> dict:
    metadata = load_artifacts()["metadata"]
    return {key: metadata[key] for key in ("model", "classes", "balancing", "training")}

from fastapi import APIRouter

from ..services.model_service import model_is_loaded

router = APIRouter(tags=["Health"])


@router.get("/health", summary="Check API and model availability")
def health() -> dict:
    return {"status": "healthy", "model_loaded": model_is_loaded(), "model": "Gradient Boosting Classifier"}

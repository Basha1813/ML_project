from __future__ import annotations

import json
from functools import lru_cache
from pathlib import Path
from typing import Any

import joblib

BACKEND_DIR = Path(__file__).resolve().parents[2]
MODELS_DIR = BACKEND_DIR / "models"


class ArtifactError(RuntimeError):
    pass


@lru_cache
def load_artifacts() -> dict[str, Any]:
    required = {
        "model": MODELS_DIR / "liver_cirrhosis_model.pkl",
        "encoders": MODELS_DIR / "label_encoders.pkl",
        "features": MODELS_DIR / "feature_columns.pkl",
        "metadata": MODELS_DIR / "metadata.json",
    }
    absent = [path.name for path in required.values() if not path.exists()]
    if absent:
        raise ArtifactError("Model artifacts are unavailable. Add pbc.csv and run `python train_model.py` first.")
    with required["metadata"].open(encoding="utf-8") as file:
        metadata = json.load(file)
    return {
        "model": joblib.load(required["model"]),
        "encoders": joblib.load(required["encoders"]),
        "features": joblib.load(required["features"]),
        "metadata": metadata,
    }


def model_is_loaded() -> bool:
    try:
        load_artifacts()
        return True
    except ArtifactError:
        return False

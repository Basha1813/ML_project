from __future__ import annotations

from typing import Any

import pandas as pd

RAW_FEATURES = [
    "time", "status", "trt", "age", "sex", "ascites", "hepato", "spiders", "edema",
    "bili", "chol", "albumin", "copper", "alk.phos", "ast", "trig", "platelet", "protime",
]
TARGET = "stage"


def normalize_columns(frame: pd.DataFrame) -> pd.DataFrame:
    frame = frame.copy()
    frame.columns = frame.columns.str.strip().str.lower().str.replace(" ", "_", regex=False)
    return frame


def feature_engineer(frame: pd.DataFrame) -> pd.DataFrame:
    """Notebook feature engineering, shared exactly by training and inference."""
    frame = frame.copy()
    # The supplied project pbc.csv stores age in years (for example, 58.76).
    # Keep that unit unchanged for both training and inference.
    frame["age_years"] = frame["age"]
    frame.drop(columns=["age"], inplace=True)
    frame["bilirubin_high"] = (frame["bili"] >= 1.2).astype(int)
    frame["albumin_low"] = (frame["albumin"] < 3.4).astype(int)
    frame["copper_high"] = (frame["copper"] >= 50).astype(int)
    frame["platelets_low"] = (frame["platelet"] < 180).astype(int)
    frame["prothrombin_high"] = (frame["protime"] > 12.5).astype(int)
    return frame


def prepare_raw_training_data(frame: pd.DataFrame) -> pd.DataFrame:
    frame = normalize_columns(frame)
    if "id" in frame.columns:
        frame.drop(columns=["id"], inplace=True)
    missing = sorted(set(RAW_FEATURES + [TARGET]) - set(frame.columns))
    if missing:
        raise ValueError(f"Dataset is missing required column(s): {', '.join(missing)}")
    frame.fillna(frame.median(numeric_only=True), inplace=True)
    frame.dropna(subset=[TARGET], inplace=True)
    return feature_engineer(frame)


def prepare_inference_data(frame: pd.DataFrame, numeric_medians: dict[str, Any]) -> pd.DataFrame:
    frame = normalize_columns(frame)
    if "id" in frame.columns:
        frame.drop(columns=["id"], inplace=True)
    missing = sorted(set(RAW_FEATURES) - set(frame.columns))
    if missing:
        raise ValueError(f"Missing required column: {missing[0]}")
    frame = frame[RAW_FEATURES].copy()
    for column, median in numeric_medians.items():
        if column in frame.columns:
            frame[column] = pd.to_numeric(frame[column], errors="coerce").fillna(median)
    return feature_engineer(frame)

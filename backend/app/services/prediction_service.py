from __future__ import annotations

import pandas as pd

from .model_service import load_artifacts
from .preprocessing import prepare_inference_data

DISCLAIMER = "This prediction is intended for research and decision-support purposes only and should not replace professional medical diagnosis."


def predict_frame(raw_frame: pd.DataFrame) -> tuple[pd.DataFrame, list[int], list[float]]:
    artifacts = load_artifacts()
    prepared = prepare_inference_data(raw_frame, artifacts["metadata"]["numeric_medians"])
    for column, encoder in artifacts["encoders"].items():
        values = prepared[column].astype(str)
        unknown = sorted(set(values) - set(encoder.classes_))
        if unknown:
            raise ValueError(f"Invalid categorical value for {column}: {unknown[0]}")
        prepared[column] = encoder.transform(values)
    features = artifacts["features"]
    if set(features) != set(prepared.columns):
        raise ValueError("Feature mismatch with the saved model")
    matrix = prepared.reindex(columns=features)
    model = artifacts["model"]
    predictions = model.predict(matrix).astype(int).tolist()
    probabilities = model.predict_proba(matrix)
    confidence = [round(float(probabilities[index][prediction]) * 100, 2) for index, prediction in enumerate(predictions)]
    return raw_frame, predictions, confidence


def result_rows(raw_frame: pd.DataFrame) -> list[dict]:
    original, predictions, confidence = predict_frame(raw_frame)
    output = original.copy()
    output["Prediction"] = predictions
    output["Predicted Stage"] = ["Advanced Stage" if item else "Early Stage" for item in predictions]
    output["Confidence"] = [f"{item:.2f}%" for item in confidence]
    return output.where(pd.notna(output), None).to_dict(orient="records")

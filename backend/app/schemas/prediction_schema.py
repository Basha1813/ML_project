from typing import Any

from pydantic import BaseModel, ConfigDict, Field


class PatientInput(BaseModel):
    """Raw PBC fields. Categorical membership is checked against saved encoders."""

    model_config = ConfigDict(populate_by_name=True)
    time: float
    status: float
    trt: float
    age: float = Field(description="Age in years, matching the supplied pbc.csv")
    sex: str
    ascites: float
    hepato: float
    spiders: float
    edema: float
    bili: float
    chol: float
    albumin: float
    copper: float
    alk_phos: float = Field(alias="alk.phos")
    ast: float
    trig: float
    platelet: float
    protime: float


class PredictionResponse(BaseModel):
    success: bool = True
    prediction: int
    stage: str
    confidence: float = Field(description="Model probability percentage, not medical certainty")
    disclaimer: str


class ErrorResponse(BaseModel):
    success: bool = False
    error: str


class BatchResponse(BaseModel):
    success: bool = True
    results: list[dict[str, Any]]
    count: int

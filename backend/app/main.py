import os

from fastapi import FastAPI, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from .routes import dataset, health, model, prediction
from .services.model_service import ArtifactError

app = FastAPI(title="Liver Cirrhosis Prediction API", version="1.0.0", description="Research and decision-support API; not a medical diagnosis service.")
DEFAULT_FRONTEND_ORIGINS = "http://localhost:8080,http://127.0.0.1:8080,http://localhost:5173,http://127.0.0.1:5173"
origins = [origin.strip() for origin in os.getenv("FRONTEND_ORIGINS", DEFAULT_FRONTEND_ORIGINS).split(",") if origin.strip()]
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_credentials=True, allow_methods=["*"], allow_headers=["*"])


@app.exception_handler(ArtifactError)
async def artifacts_missing(_: Request, exc: ArtifactError) -> JSONResponse:
    return JSONResponse(status_code=503, content={"success": False, "error": str(exc)})


@app.exception_handler(ValueError)
async def validation_error(_: Request, exc: ValueError) -> JSONResponse:
    return JSONResponse(status_code=422, content={"success": False, "error": str(exc)})


@app.exception_handler(RequestValidationError)
async def request_validation_error(_: Request, exc: RequestValidationError) -> JSONResponse:
    first = exc.errors()[0]
    field = ".".join(str(part) for part in first.get("loc", [])[1:])
    message = f"Invalid or missing field: {field}" if field else "Invalid request data"
    return JSONResponse(status_code=422, content={"success": False, "error": message})


@app.exception_handler(HTTPException)
async def http_error(_: Request, exc: HTTPException) -> JSONResponse:
    return JSONResponse(status_code=exc.status_code, content={"success": False, "error": str(exc.detail)})


@app.exception_handler(Exception)
async def internal_error(_: Request, __: Exception) -> JSONResponse:
    return JSONResponse(status_code=500, content={"success": False, "error": "An internal server error occurred."})

app.include_router(health.router, prefix="/api")
app.include_router(prediction.router, prefix="/api")
app.include_router(dataset.router, prefix="/api")
app.include_router(model.router, prefix="/api")

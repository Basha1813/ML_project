# Liver Cirrhosis Backend

FastAPI backend for the existing React app. It trains only when explicitly run and uses the saved Gradient Boosting model for inference. Predictions are research/decision-support output, not a diagnosis.

## Setup

1. Copy the supplied `pbc.csv` to `backend/data/pbc.csv`. The notebook was not included in this workspace; compare `train_model.py` with it before training.
2. Create and activate a virtual environment:

```powershell
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

3. Train artifacts and frontend data from the real dataset:

```powershell
python train_model.py
```

4. Start the API from `backend`:

```powershell
uvicorn app.main:app --reload
```

Open `http://localhost:8000/docs` or `/redoc`. Configure the frontend with `VITE_API_URL=http://localhost:8000`.

## Endpoints

- `GET /api/health`, `/api/dataset-info`, `/api/model-info`, `/api/sample-dataset`
- `POST /api/predict` — JSON patient data using exact PBC column names (`alk.phos` is preserved)
- `POST /api/predict-batch` — multipart field `file`, CSV or XLSX, maximum 5 MB
- `POST /api/predict-batch/download?format=csv|xlsx` — same upload, downloadable results

Batch results preserve uploaded fields and append `Prediction`, `Predicted Stage`, and `Confidence`. Unknown categorical values and missing model artifacts return safe JSON errors.

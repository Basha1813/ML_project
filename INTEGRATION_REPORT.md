# API Integration Report

| Feature | Method | Endpoint | Request | Response | Status |
|---|---|---|---|---|---|
| Single prediction | POST | `/api/predict` | PBC JSON | JSON | Connected |
| Batch prediction | POST | `/api/predict-batch` | CSV/XLSX multipart `file` | JSON | Connected |
| Batch download | POST | `/api/predict-batch/download?format=csv` | multipart `file` | CSV blob | Connected |
| Sample dataset | GET | `/api/sample-dataset` | None | CSV blob | Connected |
| System information | GET | `/api/health`, `/api/model-info`, `/api/dataset-info` | None | JSON | Available |

## Integration challenges

1. The frontend made heuristic offline predictions after API failures. That was removed, so every visible prediction now must come from the backend model.
2. Local sample rows were display-formatted placeholder data and did not match the backend PBC contract. The sample and batch "load sample" flows now use `/api/sample-dataset`.
3. `backend/data/pbc.csv` is absent, and the existing committed model files have names different from the artifacts expected by `model_service.py`. Add the supplied dataset and run training to generate the required artifacts; no ML pipeline code was changed.
4. The frontend runs at port 8080, but the CORS default only allowed port 5173. The default configurable allowlist now supports both localhost and 127.0.0.1 at ports 8080 and 5173.

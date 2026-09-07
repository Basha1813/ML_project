from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"


def test_model_dependent_endpoints_report_missing_artifacts_cleanly():
    response = client.get("/api/model-info")
    assert response.status_code in {200, 503}
    if response.status_code == 503:
        assert response.json()["success"] is False


from fastapi.testclient import TestClient
import pytest

# Co-authored-by: Antigravity <AI@users.noreply.github.com>

def test_root(client):
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "Welcome to Sweet Shop API"}

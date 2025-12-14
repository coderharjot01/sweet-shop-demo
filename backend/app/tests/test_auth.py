
from fastapi.testclient import TestClient
import pytest

# Co-authored-by: Antigravity <AI@users.noreply.github.com>

def test_register_user(client):
    response = client.post(
        "/api/auth/register",
        json={"username": "testuser", "password": "password123", "role": "user"},
    )
    assert response.status_code == 200 # Or 201
    data = response.json()
    assert data["username"] == "testuser"
    assert "id" in data

def test_login_user(client):
    # First register
    client.post(
        "/api/auth/register",
        json={"username": "loginuser", "password": "password123", "role": "user"},
    )
    
    # Then login
    response = client.post(
        "/api/auth/login",
        data={"username": "loginuser", "password": "password123"},
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"

def test_login_invalid_credentials(client):
    client.post(
        "/api/auth/register",
        json={"username": "wronguser", "password": "password123", "role": "user"},
    )
    
    response = client.post(
        "/api/auth/login",
        data={"username": "wronguser", "password": "wrongpassword"},
    )
    assert response.status_code == 401

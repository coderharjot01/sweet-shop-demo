
import pytest
from fastapi.testclient import TestClient

# Co-authored-by: Antigravity <AI@users.noreply.github.com>

@pytest.fixture
def admin_token(client):
    client.post(
        "/api/auth/register",
        json={"username": "admin", "password": "adminpassword", "role": "admin"},
    )
    response = client.post(
        "/api/auth/login",
        data={"username": "admin", "password": "adminpassword"},
    )
    return response.json()["access_token"]

@pytest.fixture
def user_token(client):
    client.post(
        "/api/auth/register",
        json={"username": "user", "password": "userpassword", "role": "user"},
    )
    response = client.post(
        "/api/auth/login",
        data={"username": "user", "password": "userpassword"},
    )
    return response.json()["access_token"]

def test_create_sweet_admin(client, admin_token):
    response = client.post(
        "/api/sweets",
        json={"name": "Chocolate Bar", "category": "Chocolate", "price": 2.5, "quantity": 10},
        headers={"Authorization": f"Bearer {admin_token}"},
    )
    assert response.status_code == 200 # or 201
    data = response.json()
    assert data["name"] == "Chocolate Bar"
    assert data["id"] is not None

def test_create_sweet_user_forbidden(client, user_token):
    response = client.post(
        "/api/sweets",
        json={"name": "Candy", "category": "Hard Candy", "price": 1.0, "quantity": 5},
        headers={"Authorization": f"Bearer {user_token}"},
    )
    assert response.status_code == 403

def test_read_sweets(client):
    # Public endpoint
    response = client.get("/api/sweets")
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_search_sweets(client, admin_token):
    # Create some sweets first
    client.post(
        "/api/sweets",
        json={"name": "Lollipop", "category": "Hard Candy", "price": 0.5, "quantity": 50},
        headers={"Authorization": f"Bearer {admin_token}"},
    )
    
    response = client.get("/api/sweets/search?q=Lollipop")
    assert response.status_code == 200
    data = response.json()
    assert len(data) >= 1
    assert data[0]["name"] == "Lollipop"

def test_delete_sweet_admin(client, admin_token):
    # Create
    create_res = client.post(
        "/api/sweets",
        json={"name": "To Delete", "category": "Temporary", "price": 1.0, "quantity": 1},
        headers={"Authorization": f"Bearer {admin_token}"},
    )
    sweet_id = create_res.json()["id"]
    
    # Delete
    response = client.delete(
        f"/api/sweets/{sweet_id}",
        headers={"Authorization": f"Bearer {admin_token}"},
    )
    assert response.status_code == 200 # or 204
    
    # Verify gone
    get_res = client.get("/api/sweets")
    ids = [s["id"] for s in get_res.json()]
    assert sweet_id not in ids

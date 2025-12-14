
import pytest
from fastapi.testclient import TestClient

# Co-authored-by: Antigravity <AI@users.noreply.github.com>

@pytest.fixture
def admin_token(client):
    client.post(
        "/api/auth/register",
        json={"username": "admin_inv", "password": "adminpassword", "role": "admin"},
    )
    response = client.post(
        "/api/auth/login",
        data={"username": "admin_inv", "password": "adminpassword"},
    )
    return response.json()["access_token"]

@pytest.fixture
def user_token(client):
    client.post(
        "/api/auth/register",
        json={"username": "user_inv", "password": "userpassword", "role": "user"},
    )
    response = client.post(
        "/api/auth/login",
        data={"username": "user_inv", "password": "userpassword"},
    )
    return response.json()["access_token"]

def test_purchase_sweet(client, admin_token, user_token):
    # Setup sweet
    create_res = client.post(
        "/api/sweets",
        json={"name": "KitKat", "category": "Chocolate", "price": 1.5, "quantity": 1},
        headers={"Authorization": f"Bearer {admin_token}"},
    )
    sweet_id = create_res.json()["id"]
    
    # Purchase 1 (OK)
    res = client.post(
        f"/api/sweets/{sweet_id}/purchase",
        headers={"Authorization": f"Bearer {user_token}"}
    )
    assert res.status_code == 200
    assert res.json()["quantity"] == 0
    
    # Purchase 2 (Fail - Out of stock)
    res = client.post(
        f"/api/sweets/{sweet_id}/purchase",
        headers={"Authorization": f"Bearer {user_token}"}
    )
    assert res.status_code == 400

def test_restock_sweet_admin(client, admin_token):
    # Setup sweet
    create_res = client.post(
        "/api/sweets",
        json={"name": "Snickers", "category": "Chocolate", "price": 1.5, "quantity": 0},
        headers={"Authorization": f"Bearer {admin_token}"},
    )
    sweet_id = create_res.json()["id"]
    
    # Restock
    res = client.post(
        f"/api/sweets/{sweet_id}/restock",
        json={"amount": 10},
        headers={"Authorization": f"Bearer {admin_token}"}
    )
    assert res.status_code == 200
    assert res.json()["quantity"] == 10

def test_restock_sweet_user_forbidden(client, admin_token, user_token):
    # Setup sweet
    create_res = client.post(
        "/api/sweets",
        json={"name": "Mars", "category": "Chocolate", "price": 1.5, "quantity": 0},
        headers={"Authorization": f"Bearer {admin_token}"},
    )
    sweet_id = create_res.json()["id"]
    
    # Attempt restock
    res = client.post(
        f"/api/sweets/{sweet_id}/restock",
        json={"amount": 10},
        headers={"Authorization": f"Bearer {user_token}"}
    )
    assert res.status_code == 403

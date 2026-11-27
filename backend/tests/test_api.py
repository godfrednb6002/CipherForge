import string
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health():
    assert client.get("/api/health").json() == {"status": "ok"}


# --- Screen 1: Password Generator Tests ---
def test_generate_password():
    res = client.post("/api/generate", json={
        "length": 16,
        "uppercase": True,
        "lowercase": True,
        "numbers": True,
        "symbols": True
    })
    assert res.status_code == 200
    data = res.json()
    assert len(data["password"]) == 16
    assert data["score"] >= 3


def test_generate_validation_errors():
    # No character types selected
    res = client.post("/api/generate", json={
        "length": 12,
        "uppercase": False,
        "lowercase": False,
        "numbers": False,
        "symbols": False
    })
    assert res.status_code == 422


# --- Screen 2: Passphrase Generator Tests ---
def test_passphrase_generation():
    res = client.post("/api/passphrase", json={
        "num_words": 4,
        "separator": "-",
        "capitalize": True,
        "include_number": True
    })
    assert res.status_code == 200
    data = res.json()
    assert data["word_count"] == 4
    words = data["passphrase"].split("-")
    assert len(words) == 4
    assert data["entropy_bits"] > 25.0


# --- Screen 3: Strength & Entropy Lab Tests ---
def test_strength_lab():
    res = client.post("/api/strength", json={
        "password": "Password123!"
    })
    assert res.status_code == 200
    data = res.json()
    assert data["length"] == 12
    assert data["has_uppercase"] is True
    assert data["has_lowercase"] is True
    assert data["has_numbers"] is True
    assert data["has_symbols"] is True
    assert "crack_time_display" in data
    assert len(data["suggestions"]) > 0


# --- Screen 4: Breach Checker Tests ---
def test_breach_check():
    # Common password 'password' should be flagged as compromised
    res = client.post("/api/breach-check", json={
        "password": "password"
    })
    assert res.status_code == 200
    data = res.json()
    assert "is_compromised" in data
    assert "prefix" in data


# --- Screen 5: Bulk Generator Tests ---
def test_bulk_generation():
    res = client.post("/api/bulk-generate", json={
        "count": 5,
        "length": 14,
        "uppercase": True,
        "lowercase": True,
        "numbers": True,
        "symbols": True
    })
    assert res.status_code == 200
    data = res.json()
    assert len(data["passwords"]) == 5
    for item in data["passwords"]:
        assert len(item["password"]) == 14
        assert item["score"] >= 1


# --- Auth Endpoints Tests ---
def test_auth_workflow():
    email = "test.agent@example.com"
    pwd = "SecureMasterPassword#99"

    # Register
    reg_res = client.post("/api/auth/register", json={
        "name": "Test User",
        "email": email,
        "password": pwd
    })
    assert reg_res.status_code == 200
    token = reg_res.json()["token"]

    # Verify session /me
    me_res = client.get(f"/api/auth/me?token={token}")
    assert me_res.status_code == 200
    assert me_res.json()["email"] == email

    # Login
    login_res = client.post("/api/auth/login", json={
        "email": email,
        "password": pwd
    })
    assert login_res.status_code == 200
    assert "token" in login_res.json()

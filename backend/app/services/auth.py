import hashlib
import secrets
from typing import Dict, Optional

# In-memory user store for demo & authentication persistence during server runtime
# Format: {email: {"id": str, "name": str, "email": str, "password_hash": str, "salt": str}}
USERS_DB: Dict[str, dict] = {}
SESSIONS_DB: Dict[str, str] = {}  # token -> email


def hash_password(password: str, salt: Optional[str] = None) -> tuple[str, str]:
    if not salt:
        salt = secrets.token_hex(16)
    hashed = hashlib.sha256((password + salt).encode("utf-8")).hexdigest()
    return hashed, salt


def register_user(name: str, email: str, password: str) -> dict:
    email_clean = email.strip().lower()
    if email_clean in USERS_DB:
        raise ValueError("An account with this email already exists.")
    
    hashed, salt = hash_password(password)
    user_id = secrets.token_hex(8)
    user = {
        "id": user_id,
        "name": name.strip(),
        "email": email_clean,
        "password_hash": hashed,
        "salt": salt,
    }
    USERS_DB[email_clean] = user
    token = secrets.token_urlsafe(32)
    SESSIONS_DB[token] = email_clean
    return {
        "user": {"id": user["id"], "name": user["name"], "email": user["email"]},
        "token": token,
    }


def authenticate_user(email: str, password: str) -> dict:
    email_clean = email.strip().lower()
    user = USERS_DB.get(email_clean)
    if not user:
        raise ValueError("Invalid email or password.")

    hashed, _ = hash_password(password, user["salt"])
    if hashed != user["password_hash"]:
        raise ValueError("Invalid email or password.")

    token = secrets.token_urlsafe(32)
    SESSIONS_DB[token] = email_clean
    return {
        "user": {"id": user["id"], "name": user["name"], "email": user["email"]},
        "token": token,
    }


def get_current_user(token: str) -> Optional[dict]:
    email = SESSIONS_DB.get(token)
    if not email or email not in USERS_DB:
        return None
    user = USERS_DB[email]
    return {"id": user["id"], "name": user["name"], "email": user["email"]}

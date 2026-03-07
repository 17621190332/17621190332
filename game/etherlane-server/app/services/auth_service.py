"""Authentication service for user registration and login."""
import os
import hashlib
import secrets
from datetime import datetime, timedelta
from jose import jwt
from app.database import get_db

SECRET_KEY = os.environ.get("SECRET_KEY", "etherlane-star-dome-era-secret-key-2026")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_HOURS = 24


def hash_password(password: str) -> str:
    salt = secrets.token_hex(16)
    pw_hash = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 100000).hex()
    return f"{salt}${pw_hash}"


def verify_password(plain: str, hashed: str) -> bool:
    parts = hashed.split("$")
    if len(parts) != 2:
        return False
    salt, stored_hash = parts
    pw_hash = hashlib.pbkdf2_hmac("sha256", plain.encode(), salt.encode(), 100000).hex()
    return pw_hash == stored_hash


def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(hours=ACCESS_TOKEN_EXPIRE_HOURS)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


def decode_token(token: str) -> dict:
    return jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])


def register_user(username: str, password: str) -> dict:
    with get_db() as conn:
        existing = conn.execute("SELECT id FROM users WHERE username = ?", (username,)).fetchone()
        if existing:
            return {"error": "用户名已存在"}
        pw_hash = hash_password(password)
        cursor = conn.execute(
            "INSERT INTO users (username, password_hash) VALUES (?, ?)",
            (username, pw_hash)
        )
        user_id = cursor.lastrowid
        token = create_access_token({"sub": str(user_id), "username": username})
        return {"access_token": token, "token_type": "bearer", "user_id": user_id, "username": username}


def login_user(username: str, password: str) -> dict:
    with get_db() as conn:
        user = conn.execute("SELECT id, username, password_hash FROM users WHERE username = ?", (username,)).fetchone()
        if not user:
            return {"error": "用户名或密码错误"}
        if not verify_password(password, user["password_hash"]):
            return {"error": "用户名或密码错误"}
        token = create_access_token({"sub": str(user["id"]), "username": user["username"]})
        return {"access_token": token, "token_type": "bearer", "user_id": user["id"], "username": user["username"]}


def get_user_from_token(token: str) -> dict:
    try:
        payload = decode_token(token)
        user_id = int(payload.get("sub", 0))
        username = payload.get("username", "")
        if not user_id:
            return {"error": "无效的令牌"}
        return {"user_id": user_id, "username": username}
    except Exception:
        return {"error": "无效的令牌"}

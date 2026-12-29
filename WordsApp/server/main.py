import os
import logging
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from dotenv import load_dotenv
import bcrypt

from dal import UserRepository, DatabaseError

load_dotenv()
logging.basicConfig(level=logging.INFO)

app = FastAPI(title="SpeechCare AI API")

# הרשאת הלקוח (React) לדבר עם השרת — CORS
# הכתובות המורשות נלקחות מ-ALLOWED_ORIGINS (מופרדות בפסיק), ואחרת מהכתובת המקומית
allowed_origins = [
    origin.strip().rstrip("/")
    for origin in os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(DatabaseError)
async def database_exception_handler(request: Request, exc: DatabaseError):
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "error": "DatabaseError",
            "message": exc.message,
            # api.js בלקוח מציג למשתמש את השדה detail
            "detail": exc.message,
        },
    )


class UserCredentials(BaseModel):
    email: str
    password: str


def get_user_repo() -> UserRepository:
    return UserRepository()


@app.post("/api/register")
def register(credentials: UserCredentials):
    repo = get_user_repo()
    existing = repo.get_user_by_email(credentials.email)
    if existing:
        raise HTTPException(status_code=400, detail="המייל כבר רשום במערכת")

    password_hash = bcrypt.hashpw(
        credentials.password.encode("utf-8"), bcrypt.gensalt()
    ).decode("utf-8")

    repo.create_user(credentials.email, password_hash)
    return {"message": "ההרשמה הושלמה בהצלחה!"}


@app.post("/api/login")
def login(credentials: UserCredentials):
    repo = get_user_repo()
    user = repo.get_user_by_email(credentials.email)
    if not user:
        raise HTTPException(status_code=401, detail="מייל או סיסמה שגויים")

    password_matches = bcrypt.checkpw(
        credentials.password.encode("utf-8"),
        user["password_hash"].encode("utf-8"),
    )
    if not password_matches:
        raise HTTPException(status_code=401, detail="מייל או סיסמה שגויים")

    return {"message": f"ברוך הבא, {credentials.email}!", "user_id": user["id"]}


@app.get("/api/health")
def health_check():
    supabase_configured = bool(os.getenv("SUPABASE_URL") and os.getenv("SUPABASE_KEY"))
    return {
        "status": "ok",
        "environment": os.getenv("APP_ENV", "development"),
        "database_configured": supabase_configured,
    }


@app.get("/api/hello/{name}")
def hello(name: str):
    return {"message": "hello", "name": name}
import os
import logging
from typing import Optional, Dict, Any
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger("speechcare.dal")


class DatabaseError(Exception):
    """שגיאה מובנית עבור כשלים בגישה למסד הנתונים."""

    def __init__(self, message: str, status_code: int = 500, detail: Optional[str] = None):
        super().__init__(message)
        self.message = message
        self.status_code = status_code
        self.detail = detail


def get_supabase_client() -> Client:
    supabase_url = os.getenv("SUPABASE_URL")
    supabase_key = os.getenv("SUPABASE_KEY")
    if not supabase_url or not supabase_key:
        logger.error("Missing SUPABASE_URL or SUPABASE_KEY environment variables")
        raise DatabaseError(
            message="תצורת מסד הנתונים חסרה בשרת",
            status_code=500,
            detail="SUPABASE_URL or SUPABASE_KEY is not configured",
        )
    return create_client(supabase_url, supabase_key)


class UserRepository:
    """שכבת גישה לנתונים (DAL) עבור טבלת users."""

    def __init__(self, client: Optional[Client] = None):
        self._client = client or get_supabase_client()

    def get_user_by_email(self, email: str) -> Optional[Dict[str, Any]]:
        try:
            response = self._client.table("users").select("*").eq("email", email).execute()
            return response.data[0] if response.data else None
        except Exception as exc:
            logger.exception("Failed to fetch user by email=%s", email)
            raise DatabaseError(
                message="שגיאה בשליפת נתוני המשתמש ממסד הנתונים",
                status_code=500,
                detail=str(exc),
            ) from exc

    def create_user(self, email: str, password_hash: str) -> Dict[str, Any]:
        try:
            response = (
                self._client.table("users")
                .insert({"email": email, "password_hash": password_hash})
                .execute()
            )
            if not response.data:
                raise DatabaseError(
                    message="לא התקבלה תשובה ממסד הנתונים בעת יצירת המשתמש",
                    status_code=500,
                )
            return response.data[0]
        except DatabaseError:
            raise
        except Exception as exc:
            logger.exception("Failed to create user email=%s", email)
            raise DatabaseError(
                message="שגיאה ביצירת המשתמש במסד הנתונים",
                status_code=500,
                detail=str(exc),
            ) from exc
from datetime import datetime

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import User

router = APIRouter(prefix="/api", tags=["chat"])


class ChatMessage(BaseModel):
    user_id: str
    message: str


@router.post("/chat")
def send_message(payload: ChatMessage, db: Session = Depends(get_db)):
    # In a real system you would stream a response from an LLM here.
    _ = db  # placeholder demonstrating access to the DB/session if you need transcripts.
    return {
        "user_id": payload.user_id,
        "message": payload.message,
        "response": "I'm here with you. Let's take a deep breath together.",
        "timestamp": datetime.utcnow().isoformat(),
    }


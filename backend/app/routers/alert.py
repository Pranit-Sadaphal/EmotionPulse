from datetime import datetime
from typing import Literal

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/api", tags=["alert"])


class AlertPayload(BaseModel):
    user_id: str
    category: Literal["low", "moderate", "high"]
    notes: str | None = None


@router.post("/alert")
def create_alert(payload: AlertPayload):
    # In production this would notify a clinician/safety team.
    return {
        "status": "queued",
        "user_id": payload.user_id,
        "category": payload.category,
        "notes": payload.notes,
        "created_at": datetime.utcnow().isoformat(),
    }


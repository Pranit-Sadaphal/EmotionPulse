from datetime import datetime
from typing import List, Literal, Optional

from pydantic import BaseModel, Field, conlist, validator

RiskCategory = Literal["low", "moderate", "high"]


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: str | None = None


class UserCreate(BaseModel):
    email: str
    password: str = Field(min_length=6)


class UserRead(BaseModel):
    id: str
    email: str
    created_at: datetime

    class Config:
        from_attributes = True


class SurveyBase(BaseModel):
    user_id: str
    phq9: conlist(float | int, min_length=9, max_length=9)
    gad7: conlist(float | int, min_length=7, max_length=7)
    sleep_hours: float
    free_text: str

    @validator("sleep_hours")
    def validate_sleep(cls, v: float) -> float:
        if not 0 <= v <= 24:
            raise ValueError("sleep_hours must be between 0 and 24")
        return v


class SurveyCreate(SurveyBase):
    pass


class RiskResult(BaseModel):
    score: float
    category: RiskCategory
    reasons: List[str]


class SurveyRead(SurveyBase):
    id: str
    risk_score: Optional[float]
    risk_category: Optional[RiskCategory]
    risk_reasons: Optional[List[str]]
    created_at: datetime

    class Config:
        from_attributes = True


class SurveyResponse(SurveyRead):
    risk: RiskResult


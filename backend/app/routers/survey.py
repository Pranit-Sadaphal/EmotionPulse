from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from .. import models, schemas
from ..database import get_db

try:
    from ml.inference import predict_risk
except ModuleNotFoundError as exc:  # pragma: no cover - helpful error during setup
    raise RuntimeError(
        "Unable to import ml.inference. Ensure the project root is on PYTHONPATH."
    ) from exc

router = APIRouter(prefix="/api", tags=["survey"])


@router.post("/survey", response_model=schemas.SurveyResponse, status_code=status.HTTP_201_CREATED)
def submit_survey(payload: schemas.SurveyCreate, db: Session = Depends(get_db)):
    user = db.get(models.User, payload.user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found",
        )

    risk = predict_risk(
        user_id=payload.user_id,
        phq9=list(payload.phq9),
        gad7=list(payload.gad7),
        sleep_hours=payload.sleep_hours,
        free_text=payload.free_text,
    )

    survey = models.Survey(
        user_id=payload.user_id,
        phq9=list(payload.phq9),
        gad7=list(payload.gad7),
        sleep_hours=payload.sleep_hours,
        free_text=payload.free_text,
        risk_score=risk["score"],
        risk_category=risk["category"],
        risk_reasons=risk["reasons"],
    )
    db.add(survey)
    db.commit()
    db.refresh(survey)

    survey_schema = schemas.SurveyRead.model_validate(survey)

    return schemas.SurveyResponse(
        **survey_schema.model_dump(),
        risk=schemas.RiskResult(**risk),
    )


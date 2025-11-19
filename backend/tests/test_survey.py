"""
Unit tests for the /api/survey endpoint.
"""

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.database import Base, get_db
from app.main import create_app
from app import models


# Test database (SQLite in-memory for tests)
SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


@pytest.fixture(scope="function")
def db_session():
    """Create a fresh database for each test."""
    Base.metadata.create_all(bind=engine)
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()
        Base.metadata.drop_all(bind=engine)


@pytest.fixture(scope="function")
def client(db_session):
    """Create a test client with database dependency override."""
    def override_get_db():
        try:
            yield db_session
        finally:
            pass

    app = create_app()
    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()


@pytest.fixture
def test_user(db_session):
    """Create a test user."""
    from app import auth
    user = models.User(
        email="test@example.com",
        hashed_password=auth.get_password_hash("testpass123"),
    )
    db_session.add(user)
    db_session.commit()
    db_session.refresh(user)
    return user


def test_submit_survey_success(client, test_user):
    """Test successful survey submission."""
    payload = {
        "user_id": test_user.id,
        "phq9": [0, 1, 2, 1, 0, 1, 2, 1, 0],
        "gad7": [1, 2, 1, 1, 0, 1, 1],
        "sleep_hours": 7.5,
        "free_text": "Feeling okay today.",
    }
    response = client.post("/api/survey", json=payload)
    assert response.status_code == 201
    data = response.json()
    assert "id" in data
    assert "risk_score" in data
    assert "risk_category" in data
    assert data["risk"]["category"] in ["low", "moderate", "high"]
    assert 0 <= data["risk"]["score"] <= 100
    assert isinstance(data["risk"]["reasons"], list)


def test_submit_survey_user_not_found(client):
    """Test survey submission with non-existent user."""
    payload = {
        "user_id": "non-existent-id",
        "phq9": [0, 1, 2, 1, 0, 1, 2, 1, 0],
        "gad7": [1, 2, 1, 1, 0, 1, 1],
        "sleep_hours": 7.5,
        "free_text": "Test",
    }
    response = client.post("/api/survey", json=payload)
    assert response.status_code == 404
    assert "not found" in response.json()["detail"].lower()


def test_submit_survey_invalid_phq9_length(client, test_user):
    """Test survey submission with invalid PHQ-9 array length."""
    payload = {
        "user_id": test_user.id,
        "phq9": [0, 1, 2],  # Should be 9 items
        "gad7": [1, 2, 1, 1, 0, 1, 1],
        "sleep_hours": 7.5,
        "free_text": "Test",
    }
    response = client.post("/api/survey", json=payload)
    assert response.status_code == 422  # Validation error


def test_submit_survey_invalid_sleep_hours(client, test_user):
    """Test survey submission with invalid sleep hours."""
    payload = {
        "user_id": test_user.id,
        "phq9": [0, 1, 2, 1, 0, 1, 2, 1, 0],
        "gad7": [1, 2, 1, 1, 0, 1, 1],
        "sleep_hours": 25.0,  # Invalid: > 24
        "free_text": "Test",
    }
    response = client.post("/api/survey", json=payload)
    assert response.status_code == 422  # Validation error


def test_submit_survey_risk_calculation(client, test_user):
    """Test that risk calculation works correctly."""
    # Low risk case
    payload_low = {
        "user_id": test_user.id,
        "phq9": [0, 0, 0, 0, 0, 0, 0, 0, 0],
        "gad7": [0, 0, 0, 0, 0, 0, 0],
        "sleep_hours": 8.0,
        "free_text": "Feeling great!",
    }
    response_low = client.post("/api/survey", json=payload_low)
    assert response_low.status_code == 201
    assert response_low.json()["risk"]["category"] == "low"

    # High risk case
    payload_high = {
        "user_id": test_user.id,
        "phq9": [3, 3, 3, 3, 3, 3, 3, 3, 3],
        "gad7": [3, 3, 3, 3, 3, 3, 3],
        "sleep_hours": 3.0,
        "free_text": "I feel very depressed and hopeless.",
    }
    response_high = client.post("/api/survey", json=payload_high)
    assert response_high.status_code == 201
    assert response_high.json()["risk"]["category"] in ["moderate", "high"]
    assert response_high.json()["risk"]["score"] > response_low.json()["risk"]["score"]


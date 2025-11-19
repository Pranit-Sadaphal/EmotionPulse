"""
ML Inference module for EmotionPulse.

This module provides risk prediction functionality. Currently uses a simple
rule-based approach, but is designed to be replaced with a trained model.

To use a real model:
1. Train a model using train_risk.py
2. Save the model using torch.save() or joblib.dump()
3. Load the model in predict_risk() below
4. Replace the rule-based logic with model inference
"""

from typing import Dict, List


# Simple negative sentiment lexicon for rule-based scoring
NEGATIVE_WORDS = {
    "sad", "depressed", "anxious", "worried", "stressed", "hopeless",
    "tired", "exhausted", "lonely", "empty", "numb", "angry", "frustrated",
    "overwhelmed", "scared", "afraid", "panic", "suicidal", "hurt", "pain",
    "suffering", "crying", "tears", "despair", "helpless", "worthless"
}


def predict_risk(
    user_id: str,
    phq9: List[float | int],
    gad7: List[float | int],
    sleep_hours: float,
    free_text: str = "",
) -> Dict[str, any]:
    """
    Predict mental health risk from survey data.

    Args:
        user_id: User identifier
        phq9: List of 9 PHQ-9 scores (0-3 each)
        gad7: List of 7 GAD-7 scores (0-3 each)
        sleep_hours: Hours of sleep per night
        free_text: Optional free text entry

    Returns:
        Dictionary with:
            - score: float (0-100)
            - category: "low" | "moderate" | "high"
            - reasons: List[str] explaining the risk factors
    """
    # TODO: Replace with actual model loading
    # Example:
    # import torch
    # model = torch.load("ml/models/risk_classifier.pt")
    # model.eval()
    # with torch.no_grad():
    #     features = prepare_features(phq9, gad7, sleep_hours, free_text)
    #     score = model(features).item() * 100

    # Rule-based scoring (placeholder)
    phq9_sum = sum(phq9)
    gad7_sum = sum(gad7)
    max_phq9 = 27.0  # 9 questions * 3 max
    max_gad7 = 21.0  # 7 questions * 3 max

    # Normalize PHQ-9 and GAD-7 scores (0-1 scale)
    phq9_normalized = phq9_sum / max_phq9 if max_phq9 > 0 else 0
    gad7_normalized = gad7_sum / max_gad7 if max_gad7 > 0 else 0

    # Sleep factor: less sleep = higher risk (normalize 0-8 hours as high risk)
    sleep_factor = max(0, (8 - sleep_hours) / 8.0) if sleep_hours < 8 else 0

    # Text sentiment analysis (simple word matching)
    text_lower = free_text.lower() if free_text else ""
    words = text_lower.split()
    negative_count = sum(1 for word in words if word in NEGATIVE_WORDS)
    negative_sentiment_ratio = negative_count / len(words) if words else 0

    # Combine factors
    # PHQ-9 contributes up to 40 points, GAD-7 up to 20, sleep up to 20, text up to 20
    score = (
        phq9_normalized * 40 +
        gad7_normalized * 20 +
        sleep_factor * 20 +
        min(negative_sentiment_ratio * 2, 1.0) * 20
    )

    # Clamp to 0-100
    score = max(0, min(100, score))

    # Determine category
    if score < 30:
        category = "low"
    elif score < 70:
        category = "moderate"
    else:
        category = "high"

    # Generate reasons
    reasons = []
    if phq9_normalized > 0.5:
        reasons.append(f"Elevated PHQ-9 score ({phq9_sum:.1f}/27)")
    if gad7_normalized > 0.5:
        reasons.append(f"Elevated GAD-7 score ({gad7_sum:.1f}/21)")
    if sleep_hours < 6:
        reasons.append(f"Low sleep duration ({sleep_hours:.1f} hours)")
    if negative_sentiment_ratio > 0.1:
        reasons.append("Negative sentiment detected in free text")
    if not reasons:
        reasons.append("Baseline assessment")

    return {
        "score": round(score, 2),
        "category": category,
        "reasons": reasons,
    }


"""
Training script for the risk classifier.

Usage:
    python ml/train_risk.py --data data/sample_surveys.csv --epochs 10 --output ml/models/risk_classifier.pt

This script:
1. Loads survey data from CSV
2. Prepares features (tabular + text embeddings)
3. Trains a RiskClassifier model
4. Saves the trained model
"""

import argparse
import csv
from pathlib import Path
from typing import List, Tuple

import torch
import torch.nn as nn
from torch.utils.data import Dataset, DataLoader

from .models import RiskClassifier


class SurveyDataset(Dataset):
    """Dataset for loading survey data."""

    def __init__(self, csv_path: str):
        self.data = []
        with open(csv_path, "r", encoding="utf-8") as f:
            reader = csv.DictReader(f)
            for row in reader:
                # Parse PHQ-9 and GAD-7 scores
                phq9 = [float(x) for x in row["phq9"].split(",")]
                gad7 = [float(x) for x in row["gad7"].split(",")]
                sleep_hours = float(row.get("sleep_hours", 7.0))
                free_text = row.get("free_text", "")
                risk_score = float(row.get("risk_score", 0.0)) / 100.0  # Normalize to 0-1

                self.data.append({
                    "phq9": phq9,
                    "gad7": gad7,
                    "sleep_hours": sleep_hours,
                    "free_text": free_text,
                    "risk_score": risk_score,
                })

    def __len__(self):
        return len(self.data)

    def __getitem__(self, idx):
        return self.data[idx]


def prepare_tabular_features(
    phq9: List[float],
    gad7: List[float],
    sleep_hours: float,
) -> torch.Tensor:
    """Convert survey data to tabular feature vector."""
    features = phq9 + gad7 + [sleep_hours]
    # Add derived features
    features.append(sum(phq9))
    features.append(sum(gad7))
    features.append(sum(phq9) / 27.0)  # Normalized PHQ-9
    features.append(sum(gad7) / 21.0)  # Normalized GAD-7
    return torch.tensor(features, dtype=torch.float32)


def prepare_text_embedding(text: str) -> torch.Tensor:
    """
    Generate text embedding.

    TODO: Replace with actual sentence transformer (e.g., sentence-transformers/all-MiniLM-L6-v2)
    For now, returns a random embedding as placeholder.
    """
    # Placeholder: return random embedding
    # In production, use:
    # from sentence_transformers import SentenceTransformer
    # model = SentenceTransformer('all-MiniLM-L6-v2')
    # return torch.tensor(model.encode(text), dtype=torch.float32)
    return torch.randn(384, dtype=torch.float32)


def train(
    data_path: str,
    epochs: int = 10,
    batch_size: int = 32,
    learning_rate: float = 0.001,
    output_path: str = "ml/models/risk_classifier.pt",
):
    """Train the risk classifier model."""
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    print(f"Using device: {device}")

    # Load dataset
    dataset = SurveyDataset(data_path)
    dataloader = DataLoader(dataset, batch_size=batch_size, shuffle=True)

    # Initialize model
    model = RiskClassifier(
        tabular_input_dim=20,  # 9 + 7 + 1 + 3 derived = 20
        embedding_dim=384,
    ).to(device)

    criterion = nn.MSELoss()
    optimizer = torch.optim.Adam(model.parameters(), lr=learning_rate)

    # Training loop
    model.train()
    for epoch in range(epochs):
        total_loss = 0.0
        for batch in dataloader:
            # Prepare features
            tabular_features = torch.stack([
                prepare_tabular_features(
                    item["phq9"],
                    item["gad7"],
                    item["sleep_hours"],
                )
                for item in batch
            ]).to(device)

            text_embeddings = torch.stack([
                prepare_text_embedding(item["free_text"])
                for item in batch
            ]).to(device)

            targets = torch.tensor(
                [item["risk_score"] for item in batch],
                dtype=torch.float32,
            ).unsqueeze(1).to(device)

            # Forward pass
            optimizer.zero_grad()
            predictions = model(tabular_features, text_embeddings)
            loss = criterion(predictions, targets)

            # Backward pass
            loss.backward()
            optimizer.step()

            total_loss += loss.item()

        avg_loss = total_loss / len(dataloader)
        print(f"Epoch {epoch + 1}/{epochs}, Loss: {avg_loss:.4f}")

    # Save model
    Path(output_path).parent.mkdir(parents=True, exist_ok=True)
    torch.save(model, output_path)
    print(f"Model saved to {output_path}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Train risk classifier")
    parser.add_argument("--data", type=str, required=True, help="Path to CSV data")
    parser.add_argument("--epochs", type=int, default=10, help="Number of epochs")
    parser.add_argument("--batch-size", type=int, default=32, help="Batch size")
    parser.add_argument("--lr", type=float, default=0.001, help="Learning rate")
    parser.add_argument("--output", type=str, default="ml/models/risk_classifier.pt", help="Output model path")
    args = parser.parse_args()

    train(
        data_path=args.data,
        epochs=args.epochs,
        batch_size=args.batch_size,
        learning_rate=args.lr,
        output_path=args.output,
    )


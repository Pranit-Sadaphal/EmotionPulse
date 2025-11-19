"""
Training script for the crisis detector.

Usage:
    python ml/train_crisis.py --data data/crisis_samples.csv --epochs 5 --output ml/models/crisis_detector.pt

This script fine-tunes a DistilBERT model for crisis detection.
"""

import argparse
from pathlib import Path

import torch
import torch.nn as nn
from torch.utils.data import Dataset, DataLoader

# TODO: Install transformers library
# from transformers import DistilBERTTokenizer, DistilBERTForSequenceClassification, Trainer, TrainingArguments

from .models import CrisisDetector


class CrisisDataset(Dataset):
    """Dataset for crisis detection training."""

    def __init__(self, csv_path: str):
        self.data = []
        # TODO: Load actual CSV data
        # For now, placeholder
        pass

    def __len__(self):
        return len(self.data)

    def __getitem__(self, idx):
        return self.data[idx]


def train(
    data_path: str,
    epochs: int = 5,
    batch_size: int = 16,
    learning_rate: float = 2e-5,
    output_path: str = "ml/models/crisis_detector.pt",
):
    """
    Train the crisis detector model.

    TODO: Replace with actual DistilBERT fine-tuning:
    1. Load pre-trained DistilBERT
    2. Add classification head
    3. Fine-tune on crisis detection dataset
    4. Save model
    """
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    print(f"Using device: {device}")

    # Placeholder: initialize model
    model = CrisisDetector().to(device)

    # TODO: Implement actual training loop with DistilBERT
    print("Crisis detector training not yet implemented.")
    print("To implement:")
    print("1. Install transformers: pip install transformers")
    print("2. Load DistilBERT tokenizer and model")
    print("3. Fine-tune on labeled crisis detection dataset")
    print("4. Save the fine-tuned model")

    # Save placeholder model
    Path(output_path).parent.mkdir(parents=True, exist_ok=True)
    torch.save(model, output_path)
    print(f"Placeholder model saved to {output_path}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Train crisis detector")
    parser.add_argument("--data", type=str, required=True, help="Path to CSV data")
    parser.add_argument("--epochs", type=int, default=5, help="Number of epochs")
    parser.add_argument("--batch-size", type=int, default=16, help="Batch size")
    parser.add_argument("--lr", type=float, default=2e-5, help="Learning rate")
    parser.add_argument("--output", type=str, default="ml/models/crisis_detector.pt", help="Output model path")
    args = parser.parse_args()

    train(
        data_path=args.data,
        epochs=args.epochs,
        batch_size=args.batch_size,
        learning_rate=args.lr,
        output_path=args.output,
    )


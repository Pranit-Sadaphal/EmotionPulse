"""
PyTorch model definitions for EmotionPulse.

This module contains the neural network architectures for:
- Risk classifier (tabular + text embeddings)
- Crisis detector (DistilBERT-based)
"""

import torch
import torch.nn as nn
from typing import Optional


class RiskClassifier(nn.Module):
    """
    Risk classifier that combines tabular features with text embeddings.

    Architecture:
    - Tabular features (PHQ-9, GAD-7, sleep, etc.) → MLP
    - Text embedding (sentence transformer) → MLP
    - Concatenate → Final MLP → risk score (0-1)
    """

    def __init__(
        self,
        tabular_input_dim: int = 20,
        embedding_dim: int = 384,  # SBERT default
        hidden_dim: int = 128,
        dropout: float = 0.2,
    ):
        super().__init__()
        # Tabular branch
        self.tabular_branch = nn.Sequential(
            nn.Linear(tabular_input_dim, hidden_dim),
            nn.ReLU(),
            nn.Dropout(dropout),
            nn.Linear(hidden_dim, hidden_dim // 2),
            nn.ReLU(),
        )

        # Text embedding branch
        self.text_branch = nn.Sequential(
            nn.Linear(embedding_dim, hidden_dim),
            nn.ReLU(),
            nn.Dropout(dropout),
            nn.Linear(hidden_dim, hidden_dim // 2),
            nn.ReLU(),
        )

        # Fusion layer
        fusion_input = (hidden_dim // 2) * 2
        self.fusion = nn.Sequential(
            nn.Linear(fusion_input, hidden_dim),
            nn.ReLU(),
            nn.Dropout(dropout),
            nn.Linear(hidden_dim, 1),
            nn.Sigmoid(),  # Output 0-1 probability
        )

    def forward(
        self,
        tabular_features: torch.Tensor,
        text_embedding: torch.Tensor,
    ) -> torch.Tensor:
        """
        Forward pass.

        Args:
            tabular_features: [batch_size, tabular_input_dim]
            text_embedding: [batch_size, embedding_dim]

        Returns:
            Risk score: [batch_size, 1]
        """
        tabular_out = self.tabular_branch(tabular_features)
        text_out = self.text_branch(text_embedding)
        combined = torch.cat([tabular_out, text_out], dim=1)
        return self.fusion(combined)


class CrisisDetector(nn.Module):
    """
    Crisis detector using a transformer encoder.

    In production, this would wrap a fine-tuned DistilBERT model.
    For now, this is a placeholder architecture.
    """

    def __init__(
        self,
        vocab_size: int = 30522,  # DistilBERT vocab size
        hidden_dim: int = 768,
        num_classes: int = 2,  # crisis / not crisis
    ):
        super().__init__()
        # In production, replace with:
        # from transformers import DistilBERTModel
        # self.bert = DistilBERTModel.from_pretrained("distilbert-base-uncased")
        # self.classifier = nn.Linear(hidden_dim, num_classes)

        # Placeholder for now
        self.embedding = nn.Embedding(vocab_size, hidden_dim)
        self.transformer = nn.TransformerEncoder(
            nn.TransformerEncoderLayer(hidden_dim, nhead=8, batch_first=True),
            num_layers=2,
        )
        self.classifier = nn.Linear(hidden_dim, num_classes)

    def forward(self, input_ids: torch.Tensor) -> torch.Tensor:
        """
        Forward pass.

        Args:
            input_ids: [batch_size, seq_len]

        Returns:
            Logits: [batch_size, num_classes]
        """
        x = self.embedding(input_ids)
        x = self.transformer(x)
        # Use [CLS] token (first token)
        cls_output = x[:, 0, :]
        return self.classifier(cls_output)


def load_risk_model(model_path: str, device: Optional[torch.device] = None) -> RiskClassifier:
    """Load a trained risk classifier model."""
    if device is None:
        device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    model = torch.load(model_path, map_location=device)
    model.eval()
    return model


def load_crisis_model(model_path: str, device: Optional[torch.device] = None) -> CrisisDetector:
    """Load a trained crisis detector model."""
    if device is None:
        device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    model = torch.load(model_path, map_location=device)
    model.eval()
    return model


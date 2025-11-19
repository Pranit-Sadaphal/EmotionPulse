# EmotionPulse

An AI-based, privacy-first mental health companion app that predicts mental health risk from survey responses and free text, provides an empathetic chatbot, tracks mood from text and optional face selfies, and detects crisis events with human-in-the-loop escalation.

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose
- Python 3.11+ (for local development)
- Node.js 18+ (for local frontend development)

### Using Docker Compose (Recommended)

1. **Clone the repository** (if not already done):
   ```bash
   cd EmotionPulse
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Edit .env with your preferred settings
   ```

3. **Start all services**:
   ```bash
   docker-compose up --build
   ```

   This will start:
   - PostgreSQL database on port 5432
   - FastAPI backend on port 8000
   - React frontend on port 5173

4. **Run database migrations**:
   ```bash
   docker-compose exec backend alembic upgrade head
   ```

5. **Access the application**:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

### Local Development

#### Backend

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Create virtual environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**:
   Create a `.env` file in the `backend/` directory:
   ```
   DATABASE_URL=postgresql+psycopg2://postgres:postgres@localhost:5432/emotionpulse
   SECRET_KEY=your-secret-key-here
   APP_NAME=EmotionPulse
   ```

5. **Run database migrations**:
   ```bash
   alembic upgrade head
   ```

6. **Start the server**:
   ```bash
   uvicorn app.main:app --reload
   ```

#### Frontend

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the `frontend/` directory:
   ```
   VITE_API_BASE_URL=http://localhost:8000
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```
EmotionPulse/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── main.py         # FastAPI application
│   │   ├── config.py       # Configuration settings
│   │   ├── database.py     # Database connection
│   │   ├── models.py       # SQLAlchemy models
│   │   ├── schemas.py      # Pydantic schemas
│   │   ├── auth.py         # JWT authentication
│   │   └── routers/        # API route handlers
│   │       ├── register.py
│   │       ├── survey.py
│   │       ├── chat.py
│   │       └── alert.py
│   ├── alembic/            # Database migrations
│   ├── tests/              # Unit tests
│   ├── requirements.txt    # Python dependencies
│   └── Dockerfile
├── frontend/               # React TypeScript frontend
│   ├── src/
│   │   ├── pages/          # Page components
│   │   │   ├── Onboarding.tsx
│   │   │   ├── Survey.tsx
│   │   │   ├── Chat.tsx
│   │   │   ├── MoodTimeline.tsx
│   │   │   └── Settings.tsx
│   │   ├── components/     # Reusable components
│   │   ├── api/            # API client
│   │   └── App.tsx         # Main app component
│   ├── package.json
│   └── Dockerfile
├── ml/                     # Machine learning models
│   ├── inference.py       # Risk prediction inference
│   ├── models.py          # PyTorch model definitions
│   ├── train_risk.py      # Risk classifier training
│   └── train_crisis.py    # Crisis detector training
├── data/                   # Sample data
│   └── sample_surveys.csv
├── docker-compose.yml      # Docker Compose configuration
├── .env.example           # Environment variables template
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/register` - Register a new user

### Survey
- `POST /api/survey` - Submit PHQ-9 + GAD-7 survey with free text

### Chat
- `POST /api/chat` - Send a message to the supportive chatbot

### Alerts
- `POST /api/alert` - Create an alert (for reviewers)

### Health
- `GET /health` - Health check endpoint

## 🧪 Testing

### Backend Tests

```bash
cd backend
pytest tests/
```

### Test Coverage

The test suite includes:
- Survey submission with valid data
- Survey submission with invalid data
- User authentication
- Risk calculation logic

## 🤖 Machine Learning

### Current Implementation

The ML module currently uses a **rule-based risk scoring** system as a placeholder. The `predict_risk` function in `ml/inference.py` combines:
- PHQ-9 scores (depression screening)
- GAD-7 scores (anxiety screening)
- Sleep hours
- Negative sentiment analysis from free text

### Training Models

To train a real model:

1. **Prepare training data** in CSV format (see `data/sample_surveys.csv`)

2. **Train risk classifier**:
   ```bash
   python ml/train_risk.py --data data/sample_surveys.csv --epochs 10 --output ml/models/risk_classifier.pt
   ```

3. **Update `ml/inference.py`** to load and use the trained model instead of the rule-based approach

### Model Architecture

- **Risk Classifier**: Combines tabular features (PHQ-9, GAD-7, sleep) with text embeddings
- **Crisis Detector**: DistilBERT-based classifier (placeholder implementation)

## 🔒 Privacy & Safety

- **No clinical claims**: Clear disclaimers throughout the app
- **Crisis detection**: Routes to human reviewers, no auto-diagnosis
- **Face analysis**: Strictly opt-in and designed for on-device processing
- **Data minimization**: Only collect necessary data
- **Deletion endpoint**: Users can delete their data

## 📝 Environment Variables

See `.env.example` for all available environment variables:

- `DATABASE_URL` - PostgreSQL connection string
- `SECRET_KEY` - JWT secret key
- `APP_NAME` - Application name
- `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD` - Database credentials

## 🛠️ Development Notes

### Database Migrations

Create a new migration:
```bash
cd backend
alembic revision --autogenerate -m "Description"
alembic upgrade head
```

### Adding New API Endpoints

1. Create a new router in `backend/app/routers/`
2. Import and include it in `backend/app/main.py`
3. Add corresponding Pydantic schemas in `backend/app/schemas.py`

### Frontend Development

- Uses Vite for fast development
- TypeScript for type safety
- React Router for navigation
- Axios for API calls

## ⚠️ Important Disclaimers

**This application is for educational and prototype purposes only.**

- Not a substitute for professional medical advice
- Not intended for clinical use
- Crisis detection requires human review
- Models are placeholders and should be replaced with trained models

## 📄 License

This project is provided as-is for educational purposes.

## 🤝 Contributing

This is an MVP prototype. For production use, consider:
- Replacing placeholder ML models with trained models
- Implementing proper authentication flows
- Adding comprehensive error handling
- Implementing proper logging and monitoring
- Adding more comprehensive tests
- Setting up CI/CD pipelines

#
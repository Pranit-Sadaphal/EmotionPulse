# EmotionPulse - Quick Start Guide

## Option 1: Using Docker Compose (Easiest - Recommended)

### Prerequisites
- Docker Desktop installed and running
- Git (if cloning)

### Steps

1. **Open terminal/PowerShell in the project directory**
   ```powershell
   cd "C:\Users\prani\onedrive2\OneDrive\Desktop\Android studio\EmotionPulse"
   ```

2. **Create environment file** (if not exists):
   ```powershell
   Copy-Item .env.example .env
   ```

3. **Start all services**:
   ```powershell
   docker-compose up --build
   ```
   
   This will:
   - Build Docker images for backend and frontend
   - Start PostgreSQL database
   - Start FastAPI backend
   - Start React frontend
   
   **Wait for all services to start** (you'll see "Application startup complete" for backend)

4. **In a NEW terminal window, run database migrations**:
   ```powershell
   docker-compose exec backend alembic upgrade head
   ```

5. **Access the application**:
   - 🌐 **Frontend**: http://localhost:5173
   - 🔧 **Backend API**: http://localhost:8000
   - 📚 **API Documentation**: http://localhost:8000/docs

### To Stop Services
Press `Ctrl+C` in the terminal, then:
```powershell
docker-compose down
```

### To View Logs
```powershell
docker-compose logs -f backend    # Backend logs
docker-compose logs -f frontend   # Frontend logs
docker-compose logs -f db         # Database logs
```

---

## Option 2: Local Development (Without Docker)

### Prerequisites
- Python 3.11+ installed
- Node.js 18+ installed
- PostgreSQL installed and running

### Backend Setup

1. **Navigate to backend**:
   ```powershell
   cd backend
   ```

2. **Create virtual environment**:
   ```powershell
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```

3. **Install dependencies**:
   ```powershell
   pip install -r requirements.txt
   ```

4. **Create `.env` file in `backend/` directory**:
   ```
   DATABASE_URL=postgresql+psycopg2://postgres:postgres@localhost:5432/emotionpulse
   SECRET_KEY=change_me_to_a_secure_random_string
   APP_NAME=EmotionPulse
   ACCESS_TOKEN_EXPIRE_MINUTES=60
   ALGORITHM=HS256
   ENVIRONMENT=development
   ```

5. **Make sure PostgreSQL is running and create database**:
   ```sql
   CREATE DATABASE emotionpulse;
   ```

6. **Run migrations**:
   ```powershell
   alembic upgrade head
   ```

7. **Start backend server**:
   ```powershell
   uvicorn app.main:app --reload
   ```
   
   Backend will be available at: http://localhost:8000

### Frontend Setup

1. **Open a NEW terminal and navigate to frontend**:
   ```powershell
   cd frontend
   ```

2. **Install dependencies**:
   ```powershell
   npm install
   ```

3. **Create `.env` file in `frontend/` directory**:
   ```
   VITE_API_BASE_URL=http://localhost:8000
   ```

4. **Start frontend dev server**:
   ```powershell
   npm run dev
   ```
   
   Frontend will be available at: http://localhost:5173

---

## Testing the Application

1. **Open browser**: http://localhost:5173

2. **Register a new account**:
   - Go to the onboarding page
   - Enter email and password
   - Accept consent options
   - Click "Get Started"

3. **Take a survey**:
   - Fill out PHQ-9 questions (0-3 for each)
   - Fill out GAD-7 questions (0-3 for each)
   - Enter sleep hours
   - Optionally add free text
   - Submit to see risk assessment

4. **Try other features**:
   - Chat with the supportive bot
   - View mood timeline
   - Check settings

---

## Troubleshooting

### Port Already in Use
If port 8000 or 5173 is already in use:
- **Docker**: Edit `docker-compose.yml` to change ports
- **Local**: Stop the service using that port

### Database Connection Error
- Make sure PostgreSQL is running
- Check `DATABASE_URL` in `.env` file
- Verify database `emotionpulse` exists

### Module Import Errors
- Make sure you're in the correct directory
- For Docker: Check that volumes are mounted correctly
- For local: Ensure virtual environment is activated

### Frontend Can't Connect to Backend
- Check `VITE_API_BASE_URL` in frontend `.env`
- Make sure backend is running
- Check CORS settings in `backend/app/main.py`

---

## Running Tests

### Backend Tests
```powershell
cd backend
pytest tests/
```

### With Coverage
```powershell
pytest tests/ --cov=app
```

---

## Next Steps

- Review the code structure in `PROJECT_STRUCTURE.md`
- Check `README.md` for detailed documentation
- Replace ML placeholders with trained models
- Customize the UI and add features


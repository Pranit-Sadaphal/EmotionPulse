# EmotionPulse Local Setup Script
# This sets up the app to run without Docker

Write-Host "Setting up EmotionPulse for local development..." -ForegroundColor Green

# Step 1: Backend Setup
Write-Host "`n[1/3] Setting up backend..." -ForegroundColor Yellow
cd backend

if (-not (Test-Path "venv")) {
    Write-Host "Creating virtual environment..." -ForegroundColor Cyan
    python -m venv venv
}

Write-Host "Activating virtual environment..." -ForegroundColor Cyan
& .\venv\Scripts\Activate.ps1

Write-Host "Installing Python dependencies..." -ForegroundColor Cyan
pip install -r requirements.txt

# Create .env if not exists
if (-not (Test-Path ".env")) {
    Write-Host "Creating backend .env file..." -ForegroundColor Cyan
    @"
DATABASE_URL=sqlite:///./emotionpulse.db
SECRET_KEY=change_me_to_a_secure_random_string_$(Get-Random)
APP_NAME=EmotionPulse
ACCESS_TOKEN_EXPIRE_MINUTES=60
ALGORITHM=HS256
ENVIRONMENT=development
"@ | Out-File -FilePath .env -Encoding utf8
}

Write-Host "Running database migrations..." -ForegroundColor Cyan
alembic upgrade head

cd ..

# Step 2: Frontend Setup
Write-Host "`n[2/3] Setting up frontend..." -ForegroundColor Yellow
cd frontend

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing Node.js dependencies..." -ForegroundColor Cyan
    npm install
}

# Create .env if not exists
if (-not (Test-Path ".env")) {
    Write-Host "Creating frontend .env file..." -ForegroundColor Cyan
    "VITE_API_BASE_URL=http://localhost:8000" | Out-File -FilePath .env -Encoding utf8
}

cd ..

Write-Host "`n[3/3] Setup complete!" -ForegroundColor Green
Write-Host "`nTo run the application:" -ForegroundColor Cyan
Write-Host "1. Open Terminal 1 and run: cd backend && .\venv\Scripts\Activate.ps1 && uvicorn app.main:app --reload" -ForegroundColor White
Write-Host "2. Open Terminal 2 and run: cd frontend && npm run dev" -ForegroundColor White
Write-Host "3. Open browser: http://localhost:5173" -ForegroundColor White


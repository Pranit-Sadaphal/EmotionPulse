# Running EmotionPulse Without Docker

You have Python and Node.js installed! Here's how to run locally:

## Prerequisites Check

✅ Python 3.12.5 - Installed  
✅ Node.js 24.6.0 - Installed  
❓ PostgreSQL - Need to check/install

## Step 1: Install PostgreSQL (if not installed)

### Option A: Download PostgreSQL
1. Go to: https://www.postgresql.org/download/windows/
2. Download PostgreSQL installer
3. Install with default settings
4. Remember the password you set (default user: `postgres`)

### Option B: Use SQLite for Testing (Simpler)
We can modify the code to use SQLite instead of PostgreSQL for local testing.

## Step 2: Set Up Backend

Open PowerShell in the project directory:

```powershell
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
.\venv\Scripts\Activate.ps1

# Install dependencies
pip install -r requirements.txt
```

## Step 3: Configure Backend

Create `backend/.env` file with:

**For PostgreSQL:**
```
DATABASE_URL=postgresql+psycopg2://postgres:YOUR_PASSWORD@localhost:5432/emotionpulse
SECRET_KEY=change_me_to_a_secure_random_string
APP_NAME=EmotionPulse
ACCESS_TOKEN_EXPIRE_MINUTES=60
ALGORITHM=HS256
ENVIRONMENT=development
```

**For SQLite (simpler for testing):**
```
DATABASE_URL=sqlite:///./emotionpulse.db
SECRET_KEY=change_me_to_a_secure_random_string
APP_NAME=EmotionPulse
ACCESS_TOKEN_EXPIRE_MINUTES=60
ALGORITHM=HS256
ENVIRONMENT=development
```

## Step 4: Run Database Migrations

```powershell
# Make sure you're in backend directory with venv activated
alembic upgrade head
```

## Step 5: Start Backend Server

```powershell
# Still in backend directory with venv activated
uvicorn app.main:app --reload
```

Backend will run on: http://localhost:8000

## Step 6: Set Up Frontend (New Terminal)

Open a NEW PowerShell window:

```powershell
# Navigate to frontend
cd "C:\Users\prani\onedrive2\OneDrive\Desktop\Android studio\EmotionPulse\frontend"

# Install dependencies
npm install

# Create .env file
echo "VITE_API_BASE_URL=http://localhost:8000" > .env

# Start frontend
npm run dev
```

Frontend will run on: http://localhost:5173

## Step 7: Access the App

Open browser: http://localhost:5173

---

## Quick SQLite Setup (Easiest for Testing)

If you want to skip PostgreSQL installation, I can help you modify the code to use SQLite instead. Just let me know!


# Quick Start Guide - Running the Updated App

## 🚀 Quick Start (Docker Compose)

### Step 1: Stop Current Containers (if running)
```powershell
docker compose down
```

### Step 2: Rebuild and Start
```powershell
docker compose up --build
```

This will:
- Rebuild the frontend with all new changes
- Rebuild the backend if needed
- Start all services (database, backend, frontend)

### Step 3: Access the App
Once you see "Application startup complete" in the logs:

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

---

## 🔄 If Containers Are Already Running

If you just want to restart with new changes:

```powershell
# Stop containers
docker compose down

# Rebuild and start
docker compose up --build
```

Or restart just the frontend:
```powershell
docker compose restart frontend
```

---

## 💻 Local Development (Faster for Frontend Changes)

For faster frontend development with hot reload:

### Step 1: Start Backend & Database with Docker
```powershell
docker compose up db backend
```

### Step 2: Run Frontend Locally (in a NEW terminal)
```powershell
cd frontend
npm install
npm run dev
```

This gives you:
- ✅ Hot reload (instant updates when you save files)
- ✅ Faster development cycle
- ✅ Better error messages

---

## 📝 What's New in the Updated App

1. **Modern Sidebar Navigation** - Fixed left sidebar with all features
2. **Dashboard** - New home page with quick actions and stats
3. **Quick Mood Entry** - Fast daily mood logging
4. **Journal** - Daily reflection entries with prompts
5. **Breathing Exercises** - Guided mindfulness exercises
6. **Insights** - Progress tracking with charts
7. **Updated Design** - Modern gradients, cards, and animations

---

## 🎯 First Time Setup

If this is your first time running:

1. **Start Docker Desktop** (if not running)

2. **Navigate to project**:
   ```powershell
   cd "C:\Users\prani\onedrive2\OneDrive\Desktop\Android studio\EmotionPulse"
   ```

3. **Start services**:
   ```powershell
   docker compose up --build
   ```

4. **Run migrations** (in a NEW terminal):
   ```powershell
   docker compose exec backend alembic upgrade head
   ```

5. **Open browser**: http://localhost:5173

---

## 🛠️ Troubleshooting

### Frontend not updating?
```powershell
# Rebuild frontend container
docker compose up --build frontend
```

### Port already in use?
```powershell
# Stop all containers
docker compose down

# Check what's using the port
netstat -ano | findstr :5173
netstat -ano | findstr :8000
```

### Need to clear everything?
```powershell
# Stop and remove everything (including volumes)
docker compose down -v

# Then rebuild
docker compose up --build
```

---

## 📱 Testing the New Features

1. **Register/Login** at http://localhost:5173
2. **Dashboard** - See quick actions and stats
3. **Quick Mood** - Click "Quick Mood Check" or navigate to `/mood/quick`
4. **Journal** - Write daily entries with prompts
5. **Breathing** - Try different breathing techniques
6. **Insights** - View your progress and statistics

Enjoy your updated EmotionPulse app! 🎉


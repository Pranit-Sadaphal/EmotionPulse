# Running EmotionPulse with Docker

## Prerequisites Check

1. **Make sure Docker Desktop is running**
   - Look for the Docker whale icon in your system tray (bottom right)
   - If it's not there, start Docker Desktop from the Start menu
   - Wait until the icon stops animating (this means Docker is ready)

2. **Verify Docker is working**
   - Open a new PowerShell window
   - Run: `docker --version`
   - Run: `docker compose version`
   - If these commands work, you're ready!

## Step-by-Step Instructions

### Step 1: Navigate to Project Directory
Open PowerShell and run:
```powershell
cd "C:\Users\prani\onedrive2\OneDrive\Desktop\Android studio\EmotionPulse"
```

### Step 2: Start All Services
Run this command to build and start all containers:
```powershell
docker compose up --build
```

**Note**: 
- First time will take a few minutes as it downloads images and builds containers
- You'll see logs from all services (database, backend, frontend)
- Wait until you see "Application startup complete" for the backend

### Step 3: Run Database Migrations (in a NEW terminal)
Open a **NEW PowerShell window** and run:
```powershell
cd "C:\Users\prani\onedrive2\OneDrive\Desktop\Android studio\EmotionPulse"
docker compose exec backend alembic upgrade head
```

This sets up the database tables.

### Step 4: Access the Application
Once everything is running, open your browser:

- 🌐 **Frontend (Main App)**: http://localhost:5173
- 🔧 **Backend API**: http://localhost:8000
- 📚 **API Documentation**: http://localhost:8000/docs

## What's Running?

The `docker compose up` command starts:
- **PostgreSQL Database** on port 5432
- **FastAPI Backend** on port 8000
- **React Frontend** on port 5173

## Stopping the Application

1. In the terminal where `docker compose up` is running, press `Ctrl+C`
2. Then run:
```powershell
docker compose down
```

## Viewing Logs

To see logs from specific services:
```powershell
docker compose logs -f backend    # Backend logs
docker compose logs -f frontend   # Frontend logs
docker compose logs -f db         # Database logs
```

## Troubleshooting

### Docker command not found
- Make sure Docker Desktop is running
- Restart your PowerShell window after starting Docker Desktop
- Try restarting Docker Desktop

### Port already in use
If port 8000 or 5173 is already in use:
- Stop other applications using those ports
- Or edit `docker-compose.yml` to use different ports

### Services won't start
- Check Docker Desktop is running
- Make sure no other containers are using the same ports
- Try: `docker compose down` then `docker compose up --build` again

### Database migration fails
- Make sure the backend container is running
- Wait a few seconds after starting services before running migrations
- Check logs: `docker compose logs backend`

## Next Steps After Starting

1. Open http://localhost:5173 in your browser
2. Register a new account
3. Try the survey feature
4. Explore the chat and other features


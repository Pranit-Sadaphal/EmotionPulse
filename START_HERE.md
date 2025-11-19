# 🚀 EmotionPulse - Start Here!

## You have 2 options:

### Option 1: Install Docker (Recommended for Production)

1. **Download Docker Desktop**: https://www.docker.com/products/docker-desktop/
2. **Install and restart** your computer
3. **Start Docker Desktop** (wait for it to fully start)
4. **Run**:
   ```powershell
   docker compose up --build
   ```
   (Note: Use `docker compose` with space, not `docker-compose`)

See `INSTALL_DOCKER.md` for detailed instructions.

---

### Option 2: Run Locally (No Docker Needed) ✅ EASIEST

Since you have Python and Node.js installed, you can run it locally right now!

#### Quick Setup (Automated):

```powershell
# Run the setup script
.\setup_local.ps1
```

#### Manual Setup:

**Terminal 1 - Backend:**
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm install
npm run dev
```

**Then open**: http://localhost:5173

---

## What Changed?

I've updated the code to use **SQLite** instead of PostgreSQL for local development, so you don't need to install a database!

The app will create `emotionpulse.db` file automatically when you run migrations.

---

## Need Help?

- See `RUN_LOCALLY.md` for detailed local setup
- See `QUICKSTART.md` for general instructions
- See `INSTALL_DOCKER.md` for Docker setup


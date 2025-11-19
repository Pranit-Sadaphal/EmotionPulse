# Quick Deployment Guide

## Fastest Options (Recommended)

### Option 1: Railway (Easiest) ⚡

1. Go to [railway.app](https://railway.app) and sign up
2. Click "New Project" → "Deploy from GitHub repo"
3. Add 3 services:
   - **PostgreSQL** (database)
   - **Backend** (from `./backend` folder)
   - **Frontend** (from `./frontend` folder)
4. Set environment variables (see below)
5. Done! Railway gives you URLs automatically

**Time**: ~10 minutes | **Cost**: Free tier available

---

### Option 2: Render (Free PostgreSQL) 🆓

1. Go to [render.com](https://render.com) and sign up
2. Create **PostgreSQL** database (free tier available)
3. Create **Web Service** for backend:
   - Build: `cd backend && pip install -r requirements.txt && pip install torch==2.1.0+cpu --index-url https://download.pytorch.org/whl/cpu`
   - Start: `cd backend && alembic upgrade head && uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Create **Static Site** for frontend:
   - Build: `cd frontend && npm install && npm run build`
   - Publish: `frontend/dist`
5. Set environment variables

**Time**: ~15 minutes | **Cost**: Free tier available

---

## Environment Variables Needed

### Backend
```
DATABASE_URL=<from your database service>
SECRET_KEY=<generate with: python -c "import secrets; print(secrets.token_urlsafe(32))">
ENVIRONMENT=production
```

### Frontend
```
VITE_API_BASE_URL=<your-backend-url>
```

---

## Using Production Docker Compose

If deploying to a VPS or server:

1. **Copy environment file:**
   ```bash
   cp .env.production.example .env
   # Edit .env with your values
   ```

2. **Deploy:**
   ```bash
   docker compose -f docker-compose.prod.yml up -d
   ```

3. **Run migrations:**
   ```bash
   docker compose -f docker-compose.prod.yml exec backend alembic upgrade head
   ```

4. **Check status:**
   ```bash
   docker compose -f docker-compose.prod.yml ps
   ```

---

## Full Documentation

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions for:
- AWS, Azure, Google Cloud
- VPS deployment
- Security setup
- Monitoring and backups


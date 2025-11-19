# Deployment Guide for EmotionPulse

This guide covers deploying EmotionPulse to various platforms. Choose the option that best fits your needs.

## Table of Contents

1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Production Docker Setup](#production-docker-setup)
3. [Cloud Platform Deployments](#cloud-platform-deployments)
   - [Railway](#railway-recommended)
   - [Render](#render)
   - [DigitalOcean App Platform](#digitalocean-app-platform)
   - [AWS (EC2 + RDS)](#aws-ec2--rds)
   - [Azure Container Instances](#azure-container-instances)
   - [Google Cloud Run](#google-cloud-run)
4. [VPS Deployment](#vps-deployment)
5. [Environment Variables](#environment-variables)
6. [Post-Deployment](#post-deployment)

---

## Pre-Deployment Checklist

Before deploying, ensure you have:

- [ ] Updated all environment variables with production values
- [ ] Set a strong `SECRET_KEY` for JWT tokens
- [ ] Configured database credentials
- [ ] Updated `VITE_API_BASE_URL` in frontend to point to your backend
- [ ] Tested the application locally
- [ ] Set up SSL/TLS certificates (HTTPS)
- [ ] Configured domain names (if applicable)
- [ ] Set up monitoring and logging
- [ ] Created database backups strategy

---

## Production Docker Setup

### Production Dockerfiles

The project includes production-ready Dockerfiles that build optimized images.

#### Frontend Production Dockerfile

The frontend is built as static files and served with nginx:

```dockerfile
# frontend/Dockerfile.prod
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Backend Production Dockerfile

The backend runs with production settings:

```dockerfile
# backend/Dockerfile.prod
FROM python:3.11-slim
WORKDIR /app

RUN apt-get update && apt-get install -y \
    gcc \
    postgresql-client \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade pip setuptools wheel && \
    pip install --no-cache-dir -r requirements.txt && \
    pip install --no-cache-dir torch==2.1.0+cpu --index-url https://download.pytorch.org/whl/cpu

COPY . .

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Production Docker Compose

Use `docker-compose.prod.yml` for production:

```yaml
services:
  db:
    image: postgres:15
    environment:
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: ${POSTGRES_DB}
    volumes:
      - pgdata:/var/lib/postgresql/data
    restart: unless-stopped
    # Remove port mapping for internal-only access

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile.prod
    environment:
      DATABASE_URL: postgresql+psycopg2://${POSTGRES_USER}:${POSTGRES_PASSWORD}@db:5432/${POSTGRES_DB}
      SECRET_KEY: ${SECRET_KEY}
      ENVIRONMENT: production
    depends_on:
      - db
    restart: unless-stopped
    # Remove volumes for production

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.prod
    depends_on:
      - backend
    restart: unless-stopped
    ports:
      - "80:80"

volumes:
  pgdata:
```

---

## Cloud Platform Deployments

### Railway (Recommended)

**Railway** is the easiest option for quick deployment.

#### Steps:

1. **Sign up** at [railway.app](https://railway.app)

2. **Create a new project** and select "Deploy from GitHub repo"

3. **Add services:**
   - **PostgreSQL**: Add a PostgreSQL service (Railway will provide connection string)
   - **Backend**: Add a service, point to `./backend` directory
   - **Frontend**: Add a service, point to `./frontend` directory

4. **Configure Backend:**
   - Set root directory: `backend`
   - Build command: `pip install -r requirements.txt && pip install torch==2.1.0+cpu --index-url https://download.pytorch.org/whl/cpu`
   - Start command: `alembic upgrade head && uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - Environment variables:
     ```
     DATABASE_URL=<from PostgreSQL service>
     SECRET_KEY=<generate a strong secret>
     ENVIRONMENT=production
     ```

5. **Configure Frontend:**
   - Set root directory: `frontend`
   - Build command: `npm install && npm run build`
   - Start command: `npm run preview -- --host 0.0.0.0 --port $PORT`
   - Environment variables:
     ```
     VITE_API_BASE_URL=<your-backend-url>
     ```

6. **Generate domains** for each service

**Cost**: Free tier available, then ~$5-20/month

---

### Render

**Render** offers free PostgreSQL and easy deployment.

#### Steps:

1. **Sign up** at [render.com](https://render.com)

2. **Create PostgreSQL Database:**
   - New → PostgreSQL
   - Note the connection string

3. **Deploy Backend:**
   - New → Web Service
   - Connect your GitHub repo
   - Settings:
     - **Build Command**: `cd backend && pip install -r requirements.txt && pip install torch==2.1.0+cpu --index-url https://download.pytorch.org/whl/cpu`
     - **Start Command**: `cd backend && alembic upgrade head && uvicorn app.main:app --host 0.0.0.0 --port $PORT`
     - **Environment Variables**:
       ```
       DATABASE_URL=<from PostgreSQL>
       SECRET_KEY=<generate>
       ENVIRONMENT=production
       ```

4. **Deploy Frontend:**
   - New → Static Site
   - Connect your GitHub repo
   - Settings:
     - **Build Command**: `cd frontend && npm install && npm run build`
     - **Publish Directory**: `frontend/dist`
     - **Environment Variables**:
       ```
       VITE_API_BASE_URL=<your-backend-url>
       ```

**Cost**: Free tier available, then ~$7-25/month

---

### DigitalOcean App Platform

#### Steps:

1. **Create App** from GitHub repository

2. **Add Database:**
   - Add PostgreSQL component
   - Note connection details

3. **Add Backend Component:**
   - Source: `./backend`
   - Build command: `pip install -r requirements.txt && pip install torch==2.1.0+cpu --index-url https://download.pytorch.org/whl/cpu`
   - Run command: `alembic upgrade head && uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - Environment variables: Same as above

4. **Add Frontend Component:**
   - Source: `./frontend`
   - Build command: `npm install && npm run build`
   - Output directory: `dist`
   - Environment variables: Same as above

**Cost**: ~$12-25/month

---

### AWS (EC2 + RDS)

#### Steps:

1. **Create RDS PostgreSQL Instance:**
   - Choose PostgreSQL 15
   - Note endpoint and credentials
   - Configure security group to allow backend access

2. **Launch EC2 Instance:**
   - Use Ubuntu 22.04 LTS
   - t3.medium or larger (for ML models)
   - Configure security group: Allow HTTP (80), HTTPS (443), SSH (22)

3. **Install Docker on EC2:**
   ```bash
   sudo apt update
   sudo apt install docker.io docker-compose -y
   sudo systemctl start docker
   sudo systemctl enable docker
   sudo usermod -aG docker ubuntu
   ```

4. **Clone and Deploy:**
   ```bash
   git clone <your-repo>
   cd EmotionPulse
   # Update docker-compose.prod.yml with RDS connection
   docker compose -f docker-compose.prod.yml up -d
   ```

5. **Set up Nginx Reverse Proxy** (for SSL):
   ```bash
   sudo apt install nginx certbot python3-certbot-nginx
   # Configure nginx to proxy to frontend and backend
   sudo certbot --nginx -d yourdomain.com
   ```

**Cost**: ~$30-100/month depending on instance size

---

### Azure Container Instances

#### Steps:

1. **Create Azure Container Registry:**
   ```bash
   az acr create --resource-group <rg> --name <registry-name> --sku Basic
   ```

2. **Build and Push Images:**
   ```bash
   az acr build --registry <registry-name> --image emotionpulse-backend:latest ./backend
   az acr build --registry <registry-name> --image emotionpulse-frontend:latest ./frontend
   ```

3. **Create Azure Database for PostgreSQL**

4. **Deploy Containers:**
   ```bash
   az container create \
     --resource-group <rg> \
     --name emotionpulse-backend \
     --image <registry-name>.azurecr.io/emotionpulse-backend:latest \
     --cpu 2 --memory 4 \
     --environment-variables DATABASE_URL=... SECRET_KEY=...
   ```

**Cost**: ~$20-50/month

---

### Google Cloud Run

#### Steps:

1. **Enable APIs:**
   ```bash
   gcloud services enable cloudbuild.googleapis.com run.googleapis.com
   ```

2. **Create Cloud SQL PostgreSQL Instance**

3. **Build and Deploy:**
   ```bash
   # Backend
   gcloud builds submit --tag gcr.io/<project-id>/emotionpulse-backend ./backend
   gcloud run deploy emotionpulse-backend \
     --image gcr.io/<project-id>/emotionpulse-backend \
     --platform managed \
     --region us-central1 \
     --set-env-vars DATABASE_URL=... SECRET_KEY=...
   
   # Frontend
   gcloud builds submit --tag gcr.io/<project-id>/emotionpulse-frontend ./frontend
   gcloud run deploy emotionpulse-frontend \
     --image gcr.io/<project-id>/emotionpulse-frontend \
     --platform managed \
     --region us-central1
   ```

**Cost**: Pay-per-use, typically $10-30/month

---

## VPS Deployment

For deploying on a VPS (DigitalOcean Droplet, Linode, Vultr, etc.):

### Steps:

1. **SSH into your VPS:**
   ```bash
   ssh root@your-server-ip
   ```

2. **Install Docker:**
   ```bash
   curl -fsSL https://get.docker.com -o get-docker.sh
   sh get-docker.sh
   ```

3. **Install Docker Compose:**
   ```bash
   sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
   sudo chmod +x /usr/local/bin/docker-compose
   ```

4. **Clone Repository:**
   ```bash
   git clone <your-repo-url>
   cd EmotionPulse
   ```

5. **Set Environment Variables:**
   ```bash
   cp .env.example .env
   nano .env  # Edit with production values
   ```

6. **Deploy:**
   ```bash
   docker compose -f docker-compose.prod.yml up -d
   ```

7. **Set up Nginx and SSL:**
   ```bash
   sudo apt install nginx certbot python3-certbot-nginx
   # Configure nginx (see nginx.example.conf)
   sudo certbot --nginx -d yourdomain.com
   ```

---

## Environment Variables

### Backend (.env)

```env
# Database
DATABASE_URL=postgresql+psycopg2://user:password@host:5432/dbname

# Security
SECRET_KEY=your-very-long-random-secret-key-here-minimum-32-characters
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60

# Application
APP_NAME=EmotionPulse
ENVIRONMENT=production
```

### Frontend (.env)

```env
VITE_API_BASE_URL=https://api.yourdomain.com
```

**Generate SECRET_KEY:**
```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

---

## Post-Deployment

### 1. Run Database Migrations

```bash
docker compose exec backend alembic upgrade head
```

### 2. Verify Services

- Frontend: `https://yourdomain.com`
- Backend API: `https://api.yourdomain.com/docs`
- Health Check: `https://api.yourdomain.com/health`

### 3. Set up Monitoring

- **Uptime Monitoring**: UptimeRobot, Pingdom
- **Error Tracking**: Sentry, Rollbar
- **Logs**: CloudWatch, Datadog, or ELK stack

### 4. Set up Backups

- **Database Backups**: Automated daily backups
- **Volume Backups**: If using Docker volumes

### 5. Security Checklist

- [ ] HTTPS enabled (SSL certificates)
- [ ] Strong SECRET_KEY set
- [ ] Database credentials secure
- [ ] Firewall configured
- [ ] Rate limiting enabled
- [ ] CORS configured properly
- [ ] Environment variables not in code

---

## Troubleshooting

### Database Connection Issues

- Verify DATABASE_URL format
- Check firewall rules
- Ensure database is accessible from backend

### Frontend Can't Reach Backend

- Verify VITE_API_BASE_URL
- Check CORS settings in backend
- Verify backend is publicly accessible

### Build Failures

- Check Docker logs: `docker compose logs`
- Verify all environment variables are set
- Ensure sufficient resources (memory/CPU)

---

## Quick Reference

### Useful Commands

```bash
# View logs
docker compose logs -f backend
docker compose logs -f frontend

# Restart services
docker compose restart backend

# Update and redeploy
git pull
docker compose -f docker-compose.prod.yml up -d --build

# Database backup
docker compose exec db pg_dump -U postgres emotionpulse > backup.sql

# Database restore
docker compose exec -T db psql -U postgres emotionpulse < backup.sql
```

---

## Support

For deployment issues:
1. Check service logs
2. Verify environment variables
3. Test database connectivity
4. Review platform-specific documentation


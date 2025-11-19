# Installing Docker Desktop for Windows

## Step 1: Download Docker Desktop

1. Go to: https://www.docker.com/products/docker-desktop/
2. Click "Download for Windows"
3. Download the installer (Docker Desktop Installer.exe)

## Step 2: Install Docker Desktop

1. Run the installer
2. Follow the installation wizard
3. **Important**: Make sure "Use WSL 2 instead of Hyper-V" is checked (if available)
4. Restart your computer when prompted

## Step 3: Start Docker Desktop

1. Launch Docker Desktop from the Start menu
2. Wait for it to start (whale icon in system tray)
3. You'll know it's ready when the icon stops animating

## Step 4: Verify Installation

Open PowerShell and run:
```powershell
docker --version
docker compose version
```

You should see version numbers for both commands.

## Step 5: Run EmotionPulse

Once Docker is running:
```powershell
cd "C:\Users\prani\onedrive2\OneDrive\Desktop\Android studio\EmotionPulse"
docker compose up --build
```

**Note**: Newer Docker versions use `docker compose` (with space) instead of `docker-compose` (with hyphen).


# Setup Guide — Ubuntu & Windows

This guide walks you through installing and running the Tri-Level Assured Contract Farming Framework on both Ubuntu (Linux) and Windows.

---

## Prerequisites

You need the following accounts before starting:

| Service | What For | Link |
|---------|----------|------|
| **Clerk** | Authentication | https://clerk.com |
| **NeonDB** | PostgreSQL database | https://neon.tech |
| **Google AI Studio** | Gemini API key | https://aistudio.google.com |

---

---

# Ubuntu Setup

## Step 1 — Install System Dependencies

```bash
sudo apt update && sudo apt upgrade -y

# Install Node.js 20 (LTS)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install Python 3.12
sudo apt install -y python3.12 python3.12-venv python3.12-dev python3-pip

# Install Git
sudo apt install -y git

# Verify versions
node -v       # should print v20.x.x
npm -v        # should print 10.x.x
python3.12 -V # should print Python 3.12.x
git --version
```

## Step 2 — Clone the Repository

```bash
git clone <your-repo-url> tri-level-farming
cd tri-level-farming
```

> If you have the project as a zip, extract it and `cd` into the folder instead.

---

## Step 3 — Set Up the Python Backend

```bash
cd backend

# Create a virtual environment
python3.12 -m venv venv

# Activate it
source venv/bin/activate

# Your prompt will change to (venv) ...

# Install all Python dependencies
pip install --upgrade pip
pip install -r requirements.txt
```

### Configure the backend environment

```bash
# Create/edit the .env file
nano .env
```

Paste the following and save (`Ctrl+O`, `Enter`, `Ctrl+X`):

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

> Get your Gemini API key free at https://aistudio.google.com → "Get API key"

### Start the backend server

```bash
# Make sure venv is activated (you should see (venv) in prompt)
python main.py
```

The backend will start at **http://localhost:8000**
You should see: `Uvicorn running on http://0.0.0.0:8000`

> Keep this terminal open. Open a new terminal for the next steps.

---

## Step 4 — Set Up the Frontend

```bash
# Open a new terminal, navigate to the frontend folder
cd tri-level-farming/frontend

# Install Node.js dependencies
npm install
```

### Configure the frontend environment

```bash
nano .env
```

Fill in all values:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
CLERK_SECRET_KEY=sk_test_your_key_here
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding
DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require
NEXT_PUBLIC_API_URL=http://localhost:8000
```

> - Clerk keys: https://dashboard.clerk.com → Your app → API Keys
> - NeonDB URL: https://console.neon.tech → Your project → Connection string

### Set up the database

```bash
# Generate the Prisma client
npx prisma generate

# Push the schema to your NeonDB database (creates all tables)
npx prisma db push
```

### Start the frontend

```bash
npm run dev
```

The frontend will start at **http://localhost:3000**

---

## Step 5 — Verify Everything Works

Open your browser and go to **http://localhost:3000**

- You should see the AgriContract landing page
- Click **Get Started** → sign up → choose your role
- Visit **/market** and click an "AI Market Insights" button to test Gemini
- Visit **/ai-assistant** and send a message to test the chat

### Quick API test (optional)

```bash
# In a new terminal
curl http://localhost:8000/health
# Expected: {"status":"healthy","service":"agricontract-backend"}

curl http://localhost:8000/market/prices
# Expected: JSON with wheat, rice, corn prices
```

---

## Ubuntu — Common Issues

| Problem | Fix |
|---------|-----|
| `pip: command not found` | Use `pip3` instead of `pip`, or re-activate venv |
| `ModuleNotFoundError: google.genai` | Run `pip install google-genai==1.16.0` inside venv |
| `Port 3000 already in use` | Run `kill -9 $(lsof -ti:3000)` then retry |
| `Port 8000 already in use` | Run `kill -9 $(lsof -ti:8000)` then retry |
| Prisma connection error | Check `DATABASE_URL` in `frontend/.env` is correct |
| `GEMINI_API_KEY not set` | Make sure `backend/.env` has the key and venv is active |
| Python venv not activating | Try `source venv/bin/activate` — look for `(venv)` prefix |

---

---

# Windows Setup

## Step 1 — Install System Dependencies

### Node.js 20
1. Go to https://nodejs.org
2. Download the **LTS** installer (`.msi`)
3. Run the installer — accept all defaults
4. Open **Command Prompt** and verify:
   ```cmd
   node -v
   npm -v
   ```

### Python 3.12
1. Go to https://python.org/downloads
2. Download **Python 3.12** (Windows installer 64-bit)
3. Run installer — **tick "Add Python to PATH"** before clicking Install
4. Verify:
   ```cmd
   python --version
   ```

### Git
1. Go to https://git-scm.com/download/win
2. Download and install with default settings
3. Verify:
   ```cmd
   git --version
   ```

---

## Step 2 — Clone the Repository

Open **Command Prompt** or **PowerShell**:

```cmd
git clone <your-repo-url> tri-level-farming
cd tri-level-farming
```

---

## Step 3 — Set Up the Python Backend

```cmd
cd backend

:: Create a virtual environment
python -m venv venv

:: Activate it (Command Prompt)
venv\Scripts\activate.bat

:: OR activate in PowerShell
:: venv\Scripts\Activate.ps1

:: Your prompt will change to (venv) ...

:: Upgrade pip
python -m pip install --upgrade pip

:: Install dependencies
pip install -r requirements.txt
```

> **PowerShell note:** If you get an execution policy error, run:
> ```powershell
> Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
> ```

### Configure the backend environment

Create a file called `.env` inside the `backend` folder.
Open Notepad or any editor and paste:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Save it as `backend\.env` (make sure it is not saved as `.env.txt`).

> Get your Gemini API key free at https://aistudio.google.com → "Get API key"

### Start the backend server

```cmd
:: Make sure venv is active (you see (venv) in prompt)
python main.py
```

The backend starts at **http://localhost:8000**
You should see: `Uvicorn running on http://0.0.0.0:8000`

> Keep this Command Prompt window open. Open a **new** window for the next steps.

---

## Step 4 — Set Up the Frontend

Open a **new** Command Prompt or PowerShell window:

```cmd
cd tri-level-farming\frontend

:: Install dependencies
npm install
```

### Configure the frontend environment

Edit the file `frontend\.env` (it may already exist). Open it in Notepad and fill in all values:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
CLERK_SECRET_KEY=sk_test_your_key_here
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding
DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require
NEXT_PUBLIC_API_URL=http://localhost:8000
```

> - Clerk keys: https://dashboard.clerk.com → Your app → API Keys
> - NeonDB URL: https://console.neon.tech → Your project → Connection string

### Set up the database

```cmd
:: Generate Prisma client
npx prisma generate

:: Push schema to NeonDB (creates all tables)
npx prisma db push
```

### Start the frontend

```cmd
npm run dev
```

The frontend starts at **http://localhost:3000**

---

## Step 5 — Verify Everything Works

Open **http://localhost:3000** in your browser.

- You should see the AgriContract landing page
- Sign up and choose a role (Farmer / Buyer / Regulator)
- Test AI features: go to **/market** → click an AI Insights button

### Quick API test (optional, PowerShell)

```powershell
Invoke-WebRequest -Uri http://localhost:8000/health | Select-Object -ExpandProperty Content
# Expected: {"status":"healthy","service":"agricontract-backend"}
```

---

## Windows — Common Issues

| Problem | Fix |
|---------|-----|
| `python not recognized` | Re-install Python and tick **"Add Python to PATH"** |
| `npm not recognized` | Re-install Node.js and restart Command Prompt |
| `pip install` fails with SSL error | Run `pip install --trusted-host pypi.org --trusted-host files.pythonhosted.org -r requirements.txt` |
| PowerShell script execution blocked | Run `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser` |
| `venv\Scripts\activate` not found | Make sure you ran `python -m venv venv` first |
| Port already in use (Windows) | Run `netstat -ano \| findstr :8000` → note PID → `taskkill /PID <pid> /F` |
| `.env` saved as `.env.txt` | In File Explorer → View → tick "File name extensions" to see and fix it |
| Prisma push fails | Double-check `DATABASE_URL` — NeonDB requires `?sslmode=require` at the end |

---

---

## Running Both Services Together

You need **two terminal windows open at the same time**:

| Terminal | Directory | Command |
|----------|-----------|---------|
| Terminal 1 (Backend) | `tri-level-farming/backend` | `source venv/bin/activate && python main.py` (Ubuntu) or `venv\Scripts\activate && python main.py` (Windows) |
| Terminal 2 (Frontend) | `tri-level-farming/frontend` | `npm run dev` |

Then open **http://localhost:3000** in your browser.

---

## Stopping the Servers

| OS | How to stop |
|----|------------|
| Ubuntu | Press `Ctrl + C` in each terminal |
| Windows | Press `Ctrl + C` in each Command Prompt window |

---

## Quick Reference — All Commands

### Ubuntu (every time you work on the project)

```bash
# Terminal 1 — Backend
cd tri-level-farming/backend
source venv/bin/activate
python main.py

# Terminal 2 — Frontend
cd tri-level-farming/frontend
npm run dev
```

### Windows (every time you work on the project)

```cmd
:: Window 1 — Backend
cd tri-level-farming\backend
venv\Scripts\activate
python main.py

:: Window 2 — Frontend
cd tri-level-farming\frontend
npm run dev
```

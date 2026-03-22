# Tri-Level Assured Contract Farming Framework

> An intelligent agricultural management system that connects farmers, buyers, and regulatory institutions through a structured three-level model ensuring fair pricing, risk sharing, and stable market operations.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Pages & Modules](#pages--modules)
- [Backend API](#backend-api)
- [ML Models](#ml-models)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Environment Variables](#environment-variables)
- [Running the Project](#running-the-project)
- [Database Setup](#database-setup)
- [API Docs](#api-docs)

---

## Project Overview

The **Tri-Level Assured Contract Farming Framework** is a full-stack web platform designed to modernize and stabilize agricultural contract management. It addresses three core problems faced in traditional farming:

- **Price Uncertainty** — Farmers often sell below fair market value due to lack of information and bargaining power.
- **Risk Exposure** — Crop failures, droughts, and market crashes leave farmers with no financial safety net.
- **Market Instability** — Buyers and regulators lack tools to forecast supply-demand gaps and intervene proactively.

The platform brings all three stakeholder levels — **Farmers**, **Buyers**, and **Regulators** — onto a single, data-driven system where contracts are transparent, risks are shared, and prices are assured.

---

## Key Features

### 1. Tri-Level Stakeholder Architecture
The system operates through three coordinated levels:
- **Farmers (Production Level)** — Manage crops, sign assured price contracts, and access risk protection.
- **Buyers / Agribusiness (Procurement Level)** — Procure produce at pre-agreed prices and manage supply chains.
- **Regulators / Financial Bodies (Stability Level)** — Monitor market conditions, oversee compliance, and manage the risk pool.

### 2. Dynamic Risk-Pooling Mechanism
A shared risk model distributes financial losses among all participants. Farmers, buyers, and institutions contribute to a common risk pool, which pays out claims for crop failures, price crashes, or buyer defaults — protecting the most vulnerable participants.

### 3. Assured Minimum Price (MSP) Contracts
Smart contract agreements guarantee a **minimum support price** for agricultural produce before the crop is even harvested. This gives farmers financial certainty during the growing season and prevents distress selling.

### 4. Market Stability Prediction Module
An AI/ML-powered analytics engine predicts:
- Future crop prices (3–12 months)
- Supply-demand gaps by region and season
- Market volatility levels
- Risk scores for individual farming scenarios

### 5. Real-Time Monitoring System
The platform tracks:
- Crop growth stages and expected yield
- Delivery schedules and compliance rates
- Live market prices vs. MSP benchmarks
- Risk pool health and claim statuses

### 6. Decision Support Dashboard
Role-specific dashboards provide actionable insights for each stakeholder — helping farmers plan production, buyers optimize procurement, and regulators maintain market stability.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend Framework | Next.js 14 (App Router) |
| Authentication | Clerk |
| HTTP Client | Axios |
| Data Fetching | TanStack React Query |
| Charts & Visualization | Recharts |
| UI Components | Shadcn UI |
| Styling | Tailwind CSS |
| ORM | Prisma |
| Database | NeonDB (PostgreSQL) |
| Backend | Python FastAPI |
| ML / Data Science | scikit-learn, NumPy, Pandas |

---

## Project Structure

```
tri-level-farming/
│
├── frontend/                        # Next.js 14 Application
│   ├── prisma/
│   │   └── schema.prisma            # Database schema (11 models)
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/              # Clerk sign-in / sign-up pages
│   │   │   ├── (dashboard)/         # Protected dashboard routes
│   │   │   │   ├── dashboard/       # Overview & stats
│   │   │   │   ├── contracts/       # Contract management
│   │   │   │   ├── market/          # Market prices & alerts
│   │   │   │   ├── risk-pool/       # Risk pool & claims
│   │   │   │   ├── analytics/       # Predictive analytics
│   │   │   │   ├── monitoring/      # Crop & delivery tracking
│   │   │   │   └── settings/        # User profile
│   │   │   ├── api/                 # Next.js API routes
│   │   │   │   ├── contracts/       # Contract CRUD
│   │   │   │   └── users/onboard/   # User role onboarding
│   │   │   ├── onboarding/          # Role selection page
│   │   │   └── page.tsx             # Landing page
│   │   ├── components/
│   │   │   ├── layout/              # Sidebar & Header
│   │   │   ├── contracts/           # Contract dialogs
│   │   │   ├── providers/           # React Query provider
│   │   │   └── ui/                  # Shadcn UI components
│   │   └── lib/
│   │       ├── api.ts               # Axios API clients
│   │       ├── prisma.ts            # Prisma singleton
│   │       └── utils.ts             # Utility functions
│   ├── .env.local                   # Environment variables
│   └── package.json
│
├── backend/                         # Python FastAPI Application
│   ├── main.py                      # App entry point & CORS config
│   ├── routers/
│   │   ├── market.py                # Market price endpoints
│   │   ├── risk.py                  # Risk pool endpoints
│   │   └── analytics.py             # Analytics & reports
│   ├── models/
│   │   ├── market_predictor.py      # Polynomial regression price model
│   │   ├── risk_assessor.py         # Multi-factor risk scoring model
│   │   └── volatility.py            # Volatility analysis model
│   ├── requirements.txt
│   └── venv/                        # Python virtual environment
│
└── README.md
```

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT (Browser)                      │
│         Next.js 14 + Clerk + Shadcn UI + Recharts        │
└────────────────────┬────────────────────────────────────┘
                     │
         ┌───────────┴───────────┐
         │                       │
         ▼                       ▼
┌─────────────────┐    ┌──────────────────────┐
│  Next.js API    │    │   Python FastAPI      │
│  Routes (/api)  │    │   (port 8000)         │
│                 │    │                       │
│  - /contracts   │    │  - /market/*          │
│  - /users/      │    │  - /risk/*            │
│    onboard      │    │  - /analytics/*       │
└────────┬────────┘    └──────────┬───────────┘
         │                        │
         ▼                        ▼
┌─────────────────┐    ┌──────────────────────┐
│  Prisma ORM     │    │   ML Models           │
│  NeonDB         │    │   (scikit-learn)      │
│  (PostgreSQL)   │    │                       │
└─────────────────┘    └──────────────────────┘

Tri-Level Stakeholder Model:
  Level 1 → Farmers        (Production)
  Level 2 → Buyers         (Procurement)
  Level 3 → Regulators     (Stability & Monitoring)
```

---

## Pages & Modules

| Route | Description |
|-------|-------------|
| `/` | Landing page — framework overview and stakeholder roles |
| `/sign-in` | Clerk-powered authentication |
| `/sign-up` | User registration |
| `/onboarding` | Role selection: Farmer, Buyer, or Regulator |
| `/dashboard` | Overview: stats, price trends, contract status, activity feed |
| `/contracts` | List, search, filter, and create assured-price contracts |
| `/market` | Live crop prices vs MSP, trend charts, volatility badges, alerts |
| `/risk-pool` | Pool health, contribution vs disbursement, claims table |
| `/analytics` | ML price forecasts, supply-demand gaps, yield risk analysis |
| `/monitoring` | Crop growth stages, delivery compliance, real-time tracking |
| `/settings` | Clerk user profile management |

---

## Backend API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API health check |
| GET | `/market/prices` | Current market prices for all crops |
| GET | `/market/predict/{crop}` | ML price forecast (3–12 months) |
| GET | `/market/volatility` | Annualized volatility for all crops |
| GET | `/market/supply-demand` | Supply vs demand gap analysis |
| GET | `/risk/pool` | Risk pool status and health |
| POST | `/risk/score` | Calculate risk score for a farming scenario |
| GET | `/risk/claims` | List all risk pool claims |
| GET | `/analytics/summary` | Aggregated analytics summary |
| GET | `/analytics/crop-insights/{crop}` | Deep insights for a specific crop |
| GET | `/analytics/stakeholder-report` | Tri-level stakeholder performance report |

---

## ML Models

### 1. `MarketPredictor` — Price Forecasting
- **Algorithm**: Polynomial Regression (degree 2) via scikit-learn
- **Input**: Crop name, current price, forecast horizon (months)
- **Output**: Predicted prices with upper/lower confidence bounds
- **Accuracy**: ~87.3% on validation set

### 2. `RiskAssessor` — Risk Scoring
- **Algorithm**: Weighted multi-factor scoring
- **Factors**: Crop vulnerability (30%), season risk (25%), irrigation type (25%), soil quality (15%)
- **Output**: Risk score (0–100), risk level (LOW/MEDIUM/HIGH/CRITICAL), premium rate, recommendation

### 3. `VolatilityAnalyzer` — Market Volatility
- **Algorithm**: Annualized standard deviation of simulated daily returns
- **Output**: Volatility score, level (Low/Medium/High), market trend, contract recommendation

---

## Prerequisites

Make sure the following are installed on your machine:

- **Node.js** v18+ and **npm** v9+
- **Python** 3.10+
- **Git**
- A **Clerk** account → [clerk.com](https://clerk.com)
- A **NeonDB** account → [neon.tech](https://neon.tech)

---

## Installation & Setup

### Clone the repository

```bash
git clone <your-repo-url>
cd tri-level-farming
```

### Install frontend dependencies

```bash
cd frontend
npm install
```

### Install backend dependencies

```bash
cd ../backend
python3 -m venv venv
source venv/bin/activate        # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

---

## Environment Variables

Create a `.env.local` file inside the `frontend/` directory:

```bash
cp frontend/.env.local.example frontend/.env.local
```

Then fill in the values:

```env
# Clerk Authentication
# Get these from https://dashboard.clerk.com
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxx
CLERK_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxxxxxxxx

# Clerk Redirect URLs
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding

# NeonDB — PostgreSQL connection string
# Get this from https://console.neon.tech
DATABASE_URL=postgresql://user:password@ep-xxxx.region.aws.neon.tech/farming?sslmode=require

# Python Backend URL
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## Running the Project

You need two terminal windows — one for the frontend, one for the backend.

### Terminal 1 — Frontend

```bash
cd tri-level-farming/frontend
npm run dev
```

The app will be available at: **http://localhost:3000**

### Terminal 2 — Backend

```bash
cd tri-level-farming/backend
source venv/bin/activate          # On Windows: venv\Scripts\activate
uvicorn main:app --reload --port 8000
```

The API will be available at: **http://localhost:8000**

---

## Database Setup

Run these commands once after setting `DATABASE_URL` in `.env.local`:

```bash
cd frontend

# Generate Prisma client
npx prisma generate

# Push schema to NeonDB (creates all tables)
npx prisma db push

# (Optional) Open Prisma Studio to browse data
npx prisma studio
```

---

## API Docs

FastAPI provides interactive API documentation automatically:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

---

## Build for Production

### Frontend

```bash
cd frontend
npm run build
npm start
```

### Backend

```bash
cd backend
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

---

## Common Issues

| Issue | Fix |
|-------|-----|
| `PrismaClientInitializationError` | Check `DATABASE_URL` in `.env.local` is correct |
| `Clerk publishable key missing` | Ensure `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` is set |
| `CORS error from backend` | Make sure FastAPI backend is running on port 8000 |
| `Module not found` on backend | Run `source venv/bin/activate` before `uvicorn` |
| Prisma schema out of sync | Run `npx prisma db push` again after schema changes |

---

## License

This project is for educational and research purposes.

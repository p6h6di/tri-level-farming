# Tri-Level Assured Contract Farming Framework — Complete Project Guide

---

## What Is This Project?

The **Tri-Level Assured Contract Farming Framework** (AgriContract) is a full-stack web application that digitises and secures agricultural contract farming in India. It connects three types of stakeholders on a single intelligent platform:

| Level | Who | What They Do |
|-------|-----|-------------|
| **Level 1** | Farmers | Register crops, sign contracts, get price assurance, claim from risk pool |
| **Level 2** | Buyers / Agribusiness | Procure at pre-agreed prices, manage procurement supply chain |
| **Level 3** | Regulators / Institutions | Monitor markets, ensure MSP compliance, oversee risk pools |

### Core Problems Solved

1. **Price Uncertainty** — Farmers often sell below fair market value due to lack of information. This platform enforces minimum guaranteed prices inside every contract.
2. **Risk Exposure** — Crop failures and market crashes leave farmers with no safety net. A shared risk pool provides financial protection.
3. **Market Instability** — Buyers and regulators lack tools to forecast and intervene proactively. AI-powered analytics deliver ahead-of-time insights.

---

## Tech Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 15 (App Router) | React framework — routing, SSR, API routes |
| **TypeScript** | 5 | Type safety across the entire frontend |
| **Tailwind CSS** | 4 | Utility-first styling |
| **Shadcn UI** | latest | Pre-built accessible component library |
| **Clerk** | latest | Authentication — sign-up, sign-in, session management |
| **Prisma ORM** | latest | Type-safe database client and schema management |
| **TanStack Query** | 5 | Server state management and data fetching |
| **Axios** | latest | HTTP client to call the Python backend |
| **Recharts** | latest | Charts — line, bar, area, pie, radial |
| **Lucide React** | latest | Icon library |
| **Sonner** | latest | Toast notifications |

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| **Python** | 3.12 | Backend language |
| **FastAPI** | 0.110.0 | High-performance async REST API framework |
| **Uvicorn** | 0.29.0 | ASGI server to run FastAPI |
| **Pydantic** | 2.6.3 | Request / response data validation |
| **scikit-learn** | 1.4.1.post1 | ML models — price prediction, risk scoring |
| **NumPy** | 1.26.4 | Numerical computations for ML models |
| **Pandas** | 2.2.1 | Data manipulation and analysis |
| **google-genai** | 1.16.0 | Google Gemini AI SDK (Gemini 2.5 Flash Lite) |
| **python-dotenv** | 1.0.1 | Load environment variables from `.env` |

### Database & Infrastructure

| Technology | Purpose |
|------------|---------|
| **PostgreSQL** | Relational database |
| **NeonDB** | Serverless Postgres cloud hosting |
| **Prisma** | ORM + database migrations |

---

## Project Structure

```
tri-level-farming/
│
├── PROJECT_GUIDE.md          ← This file
├── SETUP.md                  ← Setup instructions (Ubuntu & Windows)
│
├── frontend/                 ← Next.js 15 application
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx                    Landing page
│   │   │   ├── (auth)/                     Sign-in / Sign-up pages (Clerk)
│   │   │   ├── onboarding/                 Role selection after sign-up
│   │   │   └── (dashboard)/               Protected dashboard area
│   │   │       ├── dashboard/              Overview — KPIs, activity feed
│   │   │       ├── contracts/              Contract list, create, edit, delete
│   │   │       ├── market/                 Market prices, MSP, AI insights
│   │   │       ├── risk-pool/              Pool health, claims history
│   │   │       ├── analytics/              ML predictions, supply-demand
│   │   │       ├── monitoring/             Crop growth, delivery tracking
│   │   │       └── ai-assistant/           Gemini chat assistant
│   │   ├── components/
│   │   │   ├── ui/                         Shadcn base components + MarkdownRenderer
│   │   │   ├── layout/                     Sidebar, Header
│   │   │   └── contracts/                  CreateContractDialog
│   │   └── lib/
│   │       ├── api.ts                      Axios clients (Python backend + Next API)
│   │       └── utils.ts                    Utility helpers
│   ├── prisma/
│   │   └── schema.prisma                   Database schema (11 models)
│   ├── .env                                Environment variables
│   └── package.json
│
└── backend/                  ← Python FastAPI service
    ├── main.py               App entry point, CORS, router registration
    ├── .env                  GEMINI_API_KEY
    ├── requirements.txt      Python dependencies
    ├── routers/
    │   ├── market.py         GET /market/prices, /predict, /volatility, /supply-demand
    │   ├── risk.py           GET /risk/pool, POST /risk/score, GET /risk/claims
    │   ├── analytics.py      GET /analytics/summary, /crop-insights, /stakeholder-report
    │   └── ai_assistant.py   POST /ai/chat, /ai/market-insights, /ai/contract-analyze
    └── models/
        ├── market_predictor.py   Polynomial regression price forecasting
        ├── risk_assessor.py      Multi-factor weighted risk scoring
        └── volatility.py         Annualised standard deviation volatility
```

---

## Database Schema (11 Models)

```
User ──────────┬── FarmerProfile ── Crop ── Contract
               └── BuyerProfile              │
                                              ├── Payment
                                              └── Dispute

RiskPool ──────┬── RiskPoolContribution (linked to User)
               └── RiskPoolClaim

Notification (standalone, linked to userId)
MarketPrice   (standalone, time-series price records)
```

### Enums
- `UserRole` → FARMER, BUYER, REGULATOR
- `ContractStatus` → DRAFT, ACTIVE, COMPLETED, DISPUTED, CANCELLED
- `RiskLevel` → LOW, MEDIUM, HIGH, CRITICAL

---

## Features — Detailed Walkthrough

### 1. Authentication & Onboarding
- Clerk handles all auth (sign-up, sign-in, OAuth, session).
- After first sign-in, users land on `/onboarding` to choose their role (Farmer / Buyer / Regulator).
- Protected routes redirect unauthenticated users to `/sign-in`.

### 2. Dashboard (`/dashboard`)
- Summary KPI cards: Active Contracts, Market Price Index, Risk Pool Balance, Tracked Crops.
- Recent activity feed.
- Links to all major sections.

### 3. Contract Management (`/contracts`)
- Table of all contracts with search/filter.
- **Create** — dialog form for crop, quantity, prices, delivery date, location, terms.
- **Edit** — pre-filled dialog; update any field including status.
- **Delete** — confirmation dialog before removal.
- **AI Analysis** (Sparkles button) — Gemini analyzes the contract and returns a structured report: overall score, risk level, price fairness, key risks, and recommendations.

### 4. Market Prices (`/market`)
- Live table showing market price vs MSP for 6 crops: Wheat, Rice, Corn, Soybean, Cotton, Sugarcane.
- Price vs MSP trend chart with 6-month history.
- Market alerts panel (below-MSP warnings, volatility alerts).
- **AI Market Insights** card — click any crop (or "Overall Market") to get a Gemini-generated market commentary with trend analysis, top opportunity, key risk, and short-term outlook.

### 5. Risk Pool (`/risk-pool`)
- Pool health visualisation (radial chart showing utilisation).
- Claims history chart.
- Recent claims table with status badges.
- Risk scoring: POST parameters (crop, season, irrigation, soil type) → risk score 0–100, level, premium rate, recommendations.

### 6. Analytics (`/analytics`)
- ML prediction accuracy metrics (87.3% accuracy, 4.2% MAPE).
- Price forecast charts using Polynomial Regression (scikit-learn).
- Supply vs demand gap bar chart.
- Crop-specific yield analysis.
- Stakeholder-level performance reports.

### 7. Monitoring (`/monitoring`)
- Crop growth stage tracking (sowing → harvesting).
- Delivery performance metrics.
- Compliance rates per stakeholder level.

### 8. AI Assistant (`/ai-assistant`)
- Full chat interface powered by **Gemini 2.5 Flash Lite**.
- Multi-turn conversation with preserved history.
- Quick question suggestions panel.
- Context-aware: knows current market prices, MSP values, risk pool status.
- Answers questions about: crop planning, contract terms, market outlook, government schemes (MSP, PM-Fasal Bima), risk management.
- All Gemini responses rendered with proper **Markdown formatting** (headings, bold, lists, code).

---

## ML Models (Backend)

### 1. Market Price Predictor (`models/market_predictor.py`)
- Algorithm: Polynomial Regression (degree 2) via scikit-learn
- Input: crop name, current price, months ahead (1–12)
- Output: price prediction array with lower/upper confidence bounds
- Training: 24 months of synthetic historical data per crop, seeded deterministically

### 2. Risk Assessor (`models/risk_assessor.py`)
- Algorithm: Weighted multi-factor scoring
- Inputs: crop type, quantity, location, season, farm size, irrigation type, soil type
- Weights: crop vulnerability (30%), season risk (25–30%), irrigation (10–35%), soil quality (10–25%)
- Output: risk score 0–100, risk level (LOW/MEDIUM/HIGH/CRITICAL), insurance premium rate, recommendations

### 3. Volatility Analyzer (`models/volatility.py`)
- Algorithm: Annualised standard deviation of simulated daily price returns
- Uses crop-specific historical volatility baselines
- Output: volatility score, level, market trend, contract recommendations

---

## API Endpoints Reference

### Python Backend (port 8000)

```
GET  /                             Health check
GET  /health                       Service status

GET  /market/prices                All crop prices + MSP
GET  /market/predict/{crop}        ML price forecast (query: ?months=3)
GET  /market/volatility            Volatility scores for all crops
GET  /market/supply-demand         Supply vs demand gap analysis

GET  /risk/pool                    Risk pool status and health
POST /risk/score                   Calculate risk score for a farm scenario
GET  /risk/claims                  All risk pool claims

GET  /analytics/summary            Platform-wide analytics
GET  /analytics/crop-insights/{crop}  Deep per-crop insights
GET  /analytics/stakeholder-report    Tri-level performance report

POST /ai/chat                      Multi-turn Gemini farming assistant
POST /ai/market-insights           AI market commentary (body: {focus?})
POST /ai/contract-analyze          AI contract analysis
```

### Next.js API Routes (port 3000)

```
GET  /api/contracts                List contracts (Prisma → NeonDB)
POST /api/contracts                Create contract
GET  /api/contracts/:id            Get single contract
PATCH /api/contracts/:id           Update contract
```

---

## Environment Variables

### `frontend/.env`
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_...
CLERK_SECRET_KEY=sk_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding
DATABASE_URL=postgresql://...
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### `backend/.env`
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

---

## Data Flow Diagram

```
Browser (Next.js)
     │
     ├──[Auth]──► Clerk (external)
     │
     ├──[DB ops]──► Next.js API Routes ──► Prisma ──► NeonDB (PostgreSQL)
     │
     └──[Analytics / AI]──► Python FastAPI (port 8000)
                                 ├── scikit-learn ML models
                                 └── Google Gemini 2.5 Flash Lite
```

---

## Key Design Decisions

| Decision | Reason |
|----------|--------|
| Separate Python backend | scikit-learn and AI/ML libraries are native to Python; keeps ML logic clean and independently scalable |
| Clerk for auth | Production-ready auth with zero boilerplate; supports OAuth, MFA, and role management out of the box |
| NeonDB (serverless Postgres) | Scales to zero — no cost when idle; standard SQL schema via Prisma |
| Gemini 2.5 Flash Lite | Fastest Gemini model at lowest cost; well-suited for real-time in-app AI responses |
| App Router (Next.js 15) | Nested layouts, server components, and file-based API routes simplify full-stack code |
| Shadcn UI | Copy-paste component primitives with full Tailwind control — no vendor lock-in |

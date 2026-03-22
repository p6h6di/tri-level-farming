# Tri-Level Assured Contract Farming Framework — Complete Project Guide

---

## What Is This Project?

The **Tri-Level Assured Contract Farming Framework** (AgriContract) is a full-stack web application that digitises and secures agricultural contract farming in India. It connects three types of stakeholders on a single intelligent platform:

| Level       | Who                       | What They Do                                                              |
| ----------- | ------------------------- | ------------------------------------------------------------------------- |
| **Level 1** | Farmers                   | Register crops, sign contracts, get price assurance, claim from risk pool |
| **Level 2** | Buyers / Agribusiness     | Procure at pre-agreed prices, manage procurement supply chain             |
| **Level 3** | Regulators / Institutions | Monitor markets, ensure MSP compliance, oversee risk pools                |

### Core Problems Solved

1. **Price Uncertainty** — Farmers often sell below fair market value due to lack of information. This platform enforces minimum guaranteed prices inside every contract.
2. **Risk Exposure** — Crop failures and market crashes leave farmers with no safety net. A shared risk pool provides financial protection.
3. **Market Instability** — Buyers and regulators lack tools to forecast and intervene proactively. AI-powered analytics deliver ahead-of-time insights.

---

## Tech Stack

### Frontend

| Technology         | Purpose                                               |
| ------------------ | ----------------------------------------------------- |
| **Next.js**        | React framework — routing, SSR, API routes            |
| **TypeScript**     | Type safety across the entire frontend                |
| **Tailwind CSS**   | Utility-first styling                                 |
| **Shadcn UI**      | Pre-built accessible component library                |
| **Clerk**          | Authentication — sign-up, sign-in, session management |
| **Prisma ORM**     | Type-safe database client and schema management       |
| **TanStack Query** | Server state management and data fetching             |
| **Axios**          | HTTP client to call the Python backend                |
| **Recharts**       | Charts — line, bar, area, pie, radial                 |
| **Lucide React**   | Icon library                                          |
| **Sonner**         | Toast notifications                                   |

### Backend

| Technology        | Purpose                                      |
| ----------------- | -------------------------------------------- |
| **Python**        | Backend language                             |
| **FastAPI**       | High-performance async REST API framework    |
| **Uvicorn**       | ASGI server to run FastAPI                   |
| **Pydantic**      | Request / response data validation           |
| **scikit-learn**  | ML models — price prediction, risk scoring   |
| **NumPy**         | Numerical computations for ML models         |
| **Pandas**        | Data manipulation and analysis               |
| **google-genai**  | Google Gemini AI SDK (Gemini 2.5 Flash Lite) |
| **python-dotenv** | Load environment variables from `.env`       |

### Database & Infrastructure

| Technology     | Purpose                           |
| -------------- | --------------------------------- |
| **PostgreSQL** | Relational database               |
| **NeonDB**     | Serverless Postgres cloud hosting |
| **Prisma**     | ORM + database migrations         |

---

## Project Structure

```
tri-level-farming/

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

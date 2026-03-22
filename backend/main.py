from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import market, risk, analytics, ai_assistant
from dotenv import load_dotenv
import uvicorn

load_dotenv()

app = FastAPI(
    title="AgriContract API",
    description="Tri-Level Assured Contract Farming Framework - Python Backend",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(market.router, prefix="/market", tags=["Market"])
app.include_router(risk.router, prefix="/risk", tags=["Risk"])
app.include_router(analytics.router, prefix="/analytics", tags=["Analytics"])
app.include_router(ai_assistant.router, prefix="/ai", tags=["AI Assistant"])

@app.get("/")
def root():
    return {"message": "AgriContract API - Tri-Level Farming Framework", "status": "active"}

@app.get("/health")
def health():
    return {"status": "healthy", "service": "agricontract-backend"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

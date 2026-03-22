from fastapi import APIRouter
from pydantic import BaseModel
from models.risk_assessor import RiskAssessor
from typing import Optional

router = APIRouter()
risk_assessor = RiskAssessor()

class RiskInput(BaseModel):
    crop: str
    quantity: float
    location: str
    season: str
    farmSize: Optional[float] = 1.0
    irrigationType: Optional[str] = "rain-fed"
    soilType: Optional[str] = "loamy"
    historicalYield: Optional[float] = None

POOL_DATA = {
    "totalFunds": 1240000,
    "usedFunds": 380000,
    "available": 860000,
    "minBalance": 200000,
    "season": "Rabi 2025-26",
    "isActive": True,
    "contributors": 47,
    "totalClaims": 23,
    "approvedClaims": 19
}

@router.get("/pool")
def get_risk_pool():
    """Get current risk pool status"""
    pool = POOL_DATA.copy()
    pool["utilization"] = round((pool["usedFunds"] / pool["totalFunds"]) * 100, 2)
    pool["health"] = "healthy" if pool["available"] > pool["minBalance"] * 2 else "warning"
    return {"status": "success", "data": pool}

@router.post("/score")
def calculate_risk_score(input_data: RiskInput):
    """Calculate risk score for a farming scenario using ML model"""
    score = risk_assessor.assess(
        crop=input_data.crop,
        quantity=input_data.quantity,
        location=input_data.location,
        season=input_data.season,
        farm_size=input_data.farmSize,
        irrigation=input_data.irrigationType,
        soil=input_data.soilType
    )

    return {
        "riskScore": score["score"],
        "riskLevel": score["level"],
        "factors": score["factors"],
        "recommendedCover": score["recommended_cover"],
        "premiumRate": score["premium_rate"],
        "recommendation": score["recommendation"]
    }

@router.get("/claims")
def get_claims():
    """Get all risk pool claims"""
    claims = [
        {"id": "CLM-001", "farmer": "Ramesh Kumar", "crop": "Wheat", "amount": 45000,
         "reason": "Crop failure due to hailstorm", "status": "APPROVED", "date": "2026-02-15"},
        {"id": "CLM-002", "farmer": "Suresh Patel", "crop": "Cotton", "amount": 78000,
         "reason": "Price drop below MSP", "status": "PENDING", "date": "2026-03-01"},
        {"id": "CLM-003", "farmer": "Lakshmi Devi", "crop": "Rice", "amount": 32000,
         "reason": "Drought-affected yield loss", "status": "APPROVED", "date": "2026-02-20"},
    ]
    return {"status": "success", "data": claims, "total": len(claims)}

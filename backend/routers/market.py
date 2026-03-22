from fastapi import APIRouter, Query
from models.market_predictor import MarketPredictor
from models.volatility import VolatilityAnalyzer
from typing import Optional
import numpy as np

router = APIRouter()
predictor = MarketPredictor()
volatility_analyzer = VolatilityAnalyzer()

CURRENT_PRICES = {
    "wheat": {"price": 2350, "msp": 2015, "unit": "quintal", "market": "National"},
    "rice": {"price": 2100, "msp": 1868, "unit": "quintal", "market": "National"},
    "corn": {"price": 1680, "msp": 1700, "unit": "quintal", "market": "National"},
    "soybean": {"price": 4250, "msp": 3950, "unit": "quintal", "market": "National"},
    "cotton": {"price": 6450, "msp": 5726, "unit": "quintal", "market": "National"},
    "sugarcane": {"price": 315, "msp": 305, "unit": "quintal", "market": "National"},
}

@router.get("/prices")
def get_all_prices():
    """Get current market prices for all crops"""
    return {
        "status": "success",
        "data": [
            {
                "crop": crop,
                "currentPrice": info["price"],
                "msp": info["msp"],
                "unit": info["unit"],
                "market": info["market"],
                "aboveMSP": info["price"] >= info["msp"],
                "premium": round((info["price"] - info["msp"]) / info["msp"] * 100, 2)
            }
            for crop, info in CURRENT_PRICES.items()
        ]
    }

@router.get("/predict/{crop}")
def predict_price(crop: str, months: int = Query(default=3, le=12)):
    """Predict future prices for a crop using ML model"""
    crop_lower = crop.lower()
    if crop_lower not in CURRENT_PRICES:
        return {"error": f"Crop '{crop}' not found"}

    current_price = CURRENT_PRICES[crop_lower]["price"]
    predictions = predictor.predict(crop_lower, current_price, months)

    return {
        "crop": crop,
        "currentPrice": current_price,
        "predictions": predictions,
        "modelAccuracy": round(predictor.get_accuracy(), 2),
        "confidence": "high" if predictor.get_accuracy() > 0.85 else "medium"
    }

@router.get("/volatility")
def get_volatility():
    """Analyze market price volatility for all crops"""
    results = {}
    for crop, info in CURRENT_PRICES.items():
        vol_data = volatility_analyzer.analyze(crop, info["price"])
        results[crop] = {
            "volatilityScore": vol_data["score"],
            "level": vol_data["level"],
            "trend": vol_data["trend"],
            "recommendation": vol_data["recommendation"]
        }
    return {"status": "success", "data": results}

@router.get("/supply-demand")
def get_supply_demand():
    """Get supply-demand analysis"""
    crops_data = []
    for crop in CURRENT_PRICES.keys():
        supply = np.random.randint(800, 1500)
        demand = np.random.randint(800, 1400)
        gap = supply - demand
        crops_data.append({
            "crop": crop,
            "supply": int(supply),
            "demand": int(demand),
            "gap": int(gap),
            "status": "surplus" if gap > 50 else "deficit" if gap < -50 else "balanced"
        })
    return {"status": "success", "data": crops_data}

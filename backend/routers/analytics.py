from fastapi import APIRouter
from models.market_predictor import MarketPredictor
from models.risk_assessor import RiskAssessor

router = APIRouter()
predictor = MarketPredictor()
risk_assessor = RiskAssessor()

@router.get("/summary")
def get_analytics_summary():
    """Get overall analytics summary"""
    return {
        "predictionAccuracy": 87.3,
        "priceForecastMAPE": 4.2,
        "supplyForecastDeviation": 8.5,
        "riskPredictionHitRate": 91.1,
        "activeContracts": 47,
        "totalCropValue": 8520000,
        "riskPoolUtilization": 30.6
    }

@router.get("/crop-insights/{crop}")
def get_crop_insights(crop: str):
    """Get detailed insights for a specific crop"""
    predictions = predictor.predict(crop.lower(), 2350, 6)
    risk_factors = risk_assessor.get_crop_risk_factors(crop.lower())

    return {
        "crop": crop,
        "pricePredictions": predictions,
        "riskFactors": risk_factors,
        "recommendation": "favorable" if len(predictions) > 0 and predictions[-1]["price"] > predictions[0]["price"] else "cautious"
    }

@router.get("/stakeholder-report")
def get_stakeholder_report():
    """Generate report for all stakeholder levels"""
    return {
        "farmerLevel": {
            "totalFarmers": 128,
            "activeContracts": 47,
            "avgContractValue": 45000,
            "riskCoverage": "78%",
            "topCrops": ["Wheat", "Rice", "Corn"]
        },
        "buyerLevel": {
            "totalBuyers": 23,
            "procurementValue": 8520000,
            "pendingDeliveries": 23,
            "onTimeRate": "94.3%"
        },
        "regulatorLevel": {
            "mspComplianceRate": "91.2%",
            "disputeResolutionRate": "87.5%",
            "marketStabilityIndex": 72.4,
            "riskPoolHealth": "Healthy"
        }
    }

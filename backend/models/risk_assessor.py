import numpy as np
from typing import Dict, List, Any

class RiskAssessor:
    """
    Risk assessment model for crop farming scenarios.
    Uses rule-based scoring combined with ML-inspired weighting.
    """

    CROP_BASE_RISK = {
        "wheat": 0.15, "rice": 0.20, "corn": 0.25,
        "soybean": 0.22, "cotton": 0.18, "sugarcane": 0.12
    }

    SEASON_RISK = {
        "kharif": 0.25, "rabi": 0.15, "zaid": 0.30
    }

    IRRIGATION_RISK = {
        "irrigated": 0.10, "semi-irrigated": 0.20, "rain-fed": 0.35
    }

    SOIL_RISK = {
        "loamy": 0.10, "clay": 0.15, "sandy": 0.25, "silt": 0.12
    }

    def assess(self, crop: str, quantity: float, location: str,
               season: str, farm_size: float = 1.0,
               irrigation: str = "rain-fed", soil: str = "loamy") -> Dict[str, Any]:
        """Calculate comprehensive risk score"""

        crop_risk = self.CROP_BASE_RISK.get(crop.lower(), 0.20)
        season_risk = self.SEASON_RISK.get(season.lower(), 0.20)
        irrigation_risk = self.IRRIGATION_RISK.get(irrigation.lower(), 0.25)
        soil_risk = self.SOIL_RISK.get(soil.lower(), 0.15)

        # Scale risk by quantity and farm size
        quantity_factor = min(quantity / 1000, 1.0) * 0.1
        size_factor = min(farm_size / 10, 1.0) * 0.05

        # Weighted composite score
        raw_score = (
            crop_risk * 0.30 +
            season_risk * 0.25 +
            irrigation_risk * 0.25 +
            soil_risk * 0.15 +
            quantity_factor * 0.03 +
            size_factor * 0.02
        )

        # Normalize to 0-100
        score = min(round(raw_score * 100, 1), 100)

        level = "LOW" if score < 25 else "MEDIUM" if score < 50 else "HIGH" if score < 75 else "CRITICAL"

        premium_rate = score * 0.001  # 0.1% per risk point
        recommended_cover = quantity * 500 * premium_rate  # rough value estimate

        factors = self._get_risk_factors(crop_risk, season_risk, irrigation_risk, soil_risk)

        return {
            "score": score,
            "level": level,
            "factors": factors,
            "premium_rate": round(premium_rate * 100, 3),
            "recommended_cover": round(recommended_cover, 2),
            "recommendation": self._get_recommendation(level, factors)
        }

    def _get_risk_factors(self, crop_risk, season_risk, irrigation_risk, soil_risk) -> List[Dict]:
        """Identify top risk factors"""
        factors = [
            {"factor": "Crop Vulnerability", "score": round(crop_risk * 100, 1), "weight": 30},
            {"factor": "Season Risk", "score": round(season_risk * 100, 1), "weight": 25},
            {"factor": "Irrigation Type", "score": round(irrigation_risk * 100, 1), "weight": 25},
            {"factor": "Soil Quality", "score": round(soil_risk * 100, 1), "weight": 15},
        ]
        return sorted(factors, key=lambda x: x["score"] * x["weight"], reverse=True)

    def _get_recommendation(self, level: str, factors: List[Dict]) -> str:
        if level == "LOW":
            return "Risk is minimal. Standard contract terms apply."
        elif level == "MEDIUM":
            return "Moderate risk detected. Consider crop insurance and diversified contracts."
        elif level == "HIGH":
            return "High risk scenario. Risk pool contribution recommended. Consider irrigation improvement."
        else:
            return "Critical risk. Mandatory risk pool enrollment required. Reassess farming practices."

    def get_crop_risk_factors(self, crop: str) -> Dict:
        base_risk = self.CROP_BASE_RISK.get(crop, 0.20)
        return {
            "baseRisk": round(base_risk * 100, 1),
            "weatherSensitivity": round(base_risk * 120, 1),
            "marketVolatility": round(base_risk * 80, 1),
            "diseaseRisk": round(base_risk * 90, 1)
        }

import numpy as np
from typing import Dict

class VolatilityAnalyzer:
    """
    Analyzes price volatility for agricultural commodities.
    Uses statistical methods to assess market stability.
    """

    HISTORICAL_VOLATILITY = {
        "wheat": 0.12, "rice": 0.10, "corn": 0.18,
        "soybean": 0.22, "cotton": 0.16, "sugarcane": 0.08
    }

    def analyze(self, crop: str, current_price: float) -> Dict:
        """Analyze volatility for a crop"""
        base_vol = self.HISTORICAL_VOLATILITY.get(crop.lower(), 0.15)

        # Simulate recent price data
        np.random.seed(hash(crop) % 1000)
        prices = current_price * (1 + np.random.normal(0, base_vol, 30))

        daily_returns = np.diff(prices) / prices[:-1]
        annualized_vol = np.std(daily_returns) * np.sqrt(252)

        score = round(annualized_vol * 100, 2)

        if score < 10:
            level = "Low"
            trend = "stable"
            recommendation = "Favorable for long-term contracts"
        elif score < 20:
            level = "Medium"
            trend = "moderate"
            recommendation = "Short to medium term contracts recommended"
        else:
            level = "High"
            trend = "volatile"
            recommendation = "Include price floors and risk clauses in contracts"

        return {
            "score": score,
            "level": level,
            "trend": trend,
            "recommendation": recommendation,
            "annualizedVolatility": round(annualized_vol * 100, 2)
        }

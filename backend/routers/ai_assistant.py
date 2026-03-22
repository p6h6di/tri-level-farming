from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional, List
from google import genai
from google.genai import types
import os

router = APIRouter()

MARKET_CONTEXT = """
Current Indian agricultural market prices (March 2026):
- Wheat: ₹2,350/quintal (MSP: ₹2,015) — 16.6% above MSP
- Rice: ₹2,100/quintal (MSP: ₹1,868) — 12.4% above MSP
- Corn: ₹1,680/quintal (MSP: ₹1,700) — 1.2% BELOW MSP (alert)
- Soybean: ₹4,250/quintal (MSP: ₹3,950) — 7.6% above MSP
- Cotton: ₹6,450/quintal (MSP: ₹5,726) — 12.6% above MSP
- Sugarcane: ₹315/quintal (MSP: ₹305) — 3.3% above MSP

Risk pool: ₹12.4L total, 30.6% utilization, 47 active contributors.
"""

SYSTEM_PROMPT = f"""You are AgriBot, an intelligent agricultural assistant for the Tri-Level Assured Contract Farming Framework in India. You help farmers, buyers, and agricultural regulators with:

1. Crop planning and farming best practices
2. Contract farming guidance (pricing, terms, risk management)
3. Market price analysis and forecasting insights
4. Risk assessment and insurance recommendations
5. Government schemes (MSP, PM-Fasal Bima, etc.)

{MARKET_CONTEXT}

Always give practical, actionable advice. Keep responses concise and relevant to Indian agriculture. Use simple language that farmers can understand. Format with markdown where helpful."""


def get_client() -> genai.Client:
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        raise ValueError("GEMINI_API_KEY environment variable is not set")
    return genai.Client(api_key=api_key)


class ChatMessage(BaseModel):
    role: str  # "user" or "model"
    content: str


class ChatRequest(BaseModel):
    message: str
    history: Optional[List[ChatMessage]] = []


class MarketInsightsRequest(BaseModel):
    focus: Optional[str] = None  # specific crop name or None for overall


class ContractAnalyzeRequest(BaseModel):
    crop: str
    quantity: float
    agreed_price: float
    minimum_price: float
    delivery_date: str
    farmer: str
    buyer: str
    status: str


@router.post("/chat")
async def chat(request: ChatRequest):
    """AI farming assistant — multi-turn chat with Gemini"""
    try:
        client = get_client()

        # Build contents list from history
        contents: list = []
        for msg in request.history:
            contents.append(
                types.Content(
                    role=msg.role,
                    parts=[types.Part(text=msg.content)],
                )
            )
        # Append the new user message
        contents.append(
            types.Content(
                role="user",
                parts=[types.Part(text=request.message)],
            )
        )

        response = client.models.generate_content(
            model="gemini-2.5-flash-lite",
            contents=contents,
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_PROMPT,
                temperature=0.7,
                max_output_tokens=1024,
            ),
        )

        return {
            "status": "success",
            "response": response.text,
            "model": "gemini-2.5-flash-lite",
        }
    except Exception as e:
        return {"status": "error", "error": str(e)}


@router.post("/market-insights")
async def market_insights(request: MarketInsightsRequest):
    """Generate AI-powered market commentary for the dashboard"""
    try:
        client = get_client()

        focus_text = (
            f"Focus specifically on {request.focus} and how it compares to other crops."
            if request.focus
            else "Provide a broad overview of all six crops."
        )

        prompt = f"""Generate a concise market intelligence report for Indian agricultural commodities based on current prices. {focus_text}

Structure your response as:
1. **Market Overview** (2-3 sentences)
2. **Top Opportunity** (1 crop to watch)
3. **Key Risk** (1 main concern)
4. **Outlook** (1-2 sentence short-term forecast)

Keep the entire response under 180 words. Be direct and actionable."""

        response = client.models.generate_content(
            model="gemini-2.5-flash-lite",
            contents=[types.Content(role="user", parts=[types.Part(text=prompt)])],
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_PROMPT,
                temperature=0.5,
                max_output_tokens=512,
            ),
        )

        return {
            "status": "success",
            "insights": response.text,
            "model": "gemini-2.5-flash-lite",
        }
    except Exception as e:
        return {"status": "error", "error": str(e)}


@router.post("/contract-analyze")
async def analyze_contract(request: ContractAnalyzeRequest):
    """AI-powered analysis of a specific contract"""
    try:
        client = get_client()

        safety_buffer = (
            (request.agreed_price - request.minimum_price) / request.minimum_price * 100
        )

        prompt = f"""Analyze this agricultural contract and give a structured assessment:

**Contract Details:**
- Crop: {request.crop}
- Quantity: {request.quantity} quintals
- Agreed Price: ₹{request.agreed_price}/quintal
- Minimum Guaranteed Price: ₹{request.minimum_price}/quintal
- Price Safety Buffer: {safety_buffer:.1f}%
- Delivery Date: {request.delivery_date}
- Farmer: {request.farmer}
- Buyer: {request.buyer}
- Status: {request.status}

Provide exactly this structure:
1. **Overall Score**: X/10
2. **Risk Level**: LOW / MEDIUM / HIGH — one sentence reason
3. **Price Fairness**: Is the agreed price reasonable vs current market? (1-2 sentences)
4. **Key Risks**: 2-3 bullet points
5. **Recommendations for Farmer**: 2-3 actionable bullet points

Be specific, concise, and practical."""

        response = client.models.generate_content(
            model="gemini-2.5-flash-lite",
            contents=[types.Content(role="user", parts=[types.Part(text=prompt)])],
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_PROMPT,
                temperature=0.3,
                max_output_tokens=768,
            ),
        )

        return {
            "status": "success",
            "analysis": response.text,
            "model": "gemini-2.5-flash-lite",
        }
    except Exception as e:
        return {"status": "error", "error": str(e)}

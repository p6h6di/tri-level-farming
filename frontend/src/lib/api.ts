import axios from "axios";

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000",
  headers: { "Content-Type": "application/json" },
});

export const nextApiClient = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

// Market & Analytics
export const marketApi = {
  getPrices: () => apiClient.get("/market/prices"),
  getPrediction: (crop: string) => apiClient.get(`/market/predict/${crop}`),
  getVolatility: () => apiClient.get("/market/volatility"),
  getSupplyDemand: () => apiClient.get("/market/supply-demand"),
};

// Risk Pool
export const riskApi = {
  getPool: () => apiClient.get("/risk/pool"),
  getRiskScore: (data: object) => apiClient.post("/risk/score", data),
  getClaims: () => apiClient.get("/risk/claims"),
};

// Contracts
export const contractApi = {
  getAll: () => nextApiClient.get("/contracts"),
  getById: (id: string) => nextApiClient.get(`/contracts/${id}`),
  create: (data: object) => nextApiClient.post("/contracts", data),
  update: (id: string, data: object) => nextApiClient.patch(`/contracts/${id}`, data),
};

// AI Assistant (Gemini)
export const aiApi = {
  chat: (message: string, history: { role: string; content: string }[]) =>
    apiClient.post("/ai/chat", { message, history }),
  getMarketInsights: (focus?: string) =>
    apiClient.post("/ai/market-insights", { focus }),
  analyzeContract: (data: object) =>
    apiClient.post("/ai/contract-analyze", data),
};

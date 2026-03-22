"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Legend
} from "recharts";
import { TrendingUp, TrendingDown, Minus, AlertTriangle, Sparkles, Loader2, RefreshCw } from "lucide-react";
import axios from "axios";
import { aiApi } from "@/lib/api";
import { MarkdownRenderer } from "@/components/ui/markdown-renderer";

const crops = ["Wheat", "Rice", "Corn", "Soybean", "Cotton", "Sugarcane"];

const priceHistory = {
  Wheat: [
    { date: "Jan", price: 2100, msp: 2015 },
    { date: "Feb", price: 2180, msp: 2015 },
    { date: "Mar", price: 2350, msp: 2015 },
    { date: "Apr", price: 2280, msp: 2015 },
    { date: "May", price: 2400, msp: 2015 },
    { date: "Jun", price: 2320, msp: 2015 },
  ],
  Rice: [
    { date: "Jan", price: 1900, msp: 1868 },
    { date: "Feb", price: 1980, msp: 1868 },
    { date: "Mar", price: 2050, msp: 1868 },
    { date: "Apr", price: 2100, msp: 1868 },
    { date: "May", price: 2020, msp: 1868 },
    { date: "Jun", price: 2150, msp: 1868 },
  ],
};

const marketSummary = [
  { crop: "Wheat", currentPrice: 2350, msp: 2015, change: 3.2, trend: "up", volatility: "Low" },
  { crop: "Rice", currentPrice: 2100, msp: 1868, change: 1.8, trend: "up", volatility: "Low" },
  { crop: "Corn", currentPrice: 1680, msp: 1700, change: -0.8, trend: "down", volatility: "Medium" },
  { crop: "Soybean", currentPrice: 4250, msp: 3950, change: 2.5, trend: "up", volatility: "High" },
  { crop: "Cotton", currentPrice: 6450, msp: 5726, change: 0.2, trend: "stable", volatility: "Medium" },
  { crop: "Sugarcane", currentPrice: 315, msp: 305, change: 1.1, trend: "up", volatility: "Low" },
];

function AIInsightsCard() {
  const [insights, setInsights] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedFocus, setSelectedFocus] = useState<string | undefined>(undefined);

  async function fetchInsights(focus?: string) {
    setLoading(true);
    setSelectedFocus(focus);
    try {
      const res = await aiApi.getMarketInsights(focus);
      if (res.data.status === "success") {
        setInsights(res.data.insights);
      } else {
        setInsights(`Error: ${res.data.error}`);
      }
    } catch {
      setInsights("Could not connect to AI service. Make sure the backend is running and GEMINI_API_KEY is configured.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="border-green-200 bg-linear-to-br from-green-50 to-white">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-green-600" />
            AI Market Insights
            <Badge className="bg-green-100 text-green-700 text-xs">gemini-2.5-flash-lite</Badge>
          </CardTitle>
          {insights && (
            <Button variant="ghost" size="sm" onClick={() => fetchInsights(selectedFocus)} disabled={loading}>
              <RefreshCw className={`h-3 w-3 mr-1 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {!insights && !loading && (
          <div className="text-center py-4">
            <p className="text-sm text-gray-500 mb-4">
              Get AI-generated market commentary and actionable insights for Indian agriculture.
            </p>
            <div className="flex flex-wrap gap-2 justify-center mb-4">
              {["Overall Market", "Wheat", "Rice", "Corn", "Soybean", "Cotton"].map((opt) => (
                <Button
                  key={opt}
                  variant="outline"
                  size="sm"
                  onClick={() => fetchInsights(opt === "Overall Market" ? undefined : opt)}
                  className="text-xs border-green-300 text-green-700 hover:bg-green-50"
                >
                  {opt}
                </Button>
              ))}
            </div>
          </div>
        )}
        {loading && (
          <div className="flex items-center justify-center gap-2 py-6 text-green-600">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="text-sm">Generating market insights…</span>
          </div>
        )}
        {insights && !loading && (
          <div>
            <MarkdownRenderer content={insights} className="text-gray-700" />
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-xs text-gray-400">Focus on:</span>
              {["Overall Market", "Wheat", "Rice", "Corn", "Soybean", "Cotton"].map((opt) => (
                <button
                  key={opt}
                  onClick={() => fetchInsights(opt === "Overall Market" ? undefined : opt)}
                  className={`text-xs px-2 py-0.5 rounded border transition-colors ${
                    (selectedFocus === opt || (!selectedFocus && opt === "Overall Market"))
                      ? "bg-green-600 text-white border-green-600"
                      : "border-green-300 text-green-700 hover:bg-green-50"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function MarketPage() {
  const [selectedCrop, setSelectedCrop] = useState("Wheat");
  const chartData = priceHistory[selectedCrop as keyof typeof priceHistory] || priceHistory["Wheat"];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Market Prices</h1>
        <p className="text-gray-500 mt-1">Real-time market prices and MSP comparison</p>
      </div>

      {/* AI Market Insights */}
      <AIInsightsCard />

      {/* Market Summary Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-600" />
            Market Price Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-gray-500">
                  <th className="text-left py-2">Crop</th>
                  <th className="text-right py-2">Market Price (₹/qt)</th>
                  <th className="text-right py-2">MSP (₹/qt)</th>
                  <th className="text-right py-2">Premium</th>
                  <th className="text-right py-2">24h Change</th>
                  <th className="text-right py-2">Volatility</th>
                </tr>
              </thead>
              <tbody>
                {marketSummary.map((row) => (
                  <tr key={row.crop} className="border-b hover:bg-gray-50">
                    <td className="py-3 font-medium">{row.crop}</td>
                    <td className="text-right font-semibold">₹{row.currentPrice.toLocaleString()}</td>
                    <td className="text-right text-gray-600">₹{row.msp.toLocaleString()}</td>
                    <td className="text-right">
                      <span className={row.currentPrice >= row.msp ? "text-green-600" : "text-red-600"}>
                        {row.currentPrice >= row.msp ? "+" : ""}
                        {(((row.currentPrice - row.msp) / row.msp) * 100).toFixed(1)}%
                      </span>
                    </td>
                    <td className="text-right">
                      <div className={`flex items-center justify-end gap-1 ${row.change > 0 ? "text-green-600" : row.change < 0 ? "text-red-600" : "text-gray-600"}`}>
                        {row.trend === "up" ? <TrendingUp className="h-3 w-3" /> : row.trend === "down" ? <TrendingDown className="h-3 w-3" /> : <Minus className="h-3 w-3" />}
                        {row.change > 0 ? "+" : ""}{row.change}%
                      </div>
                    </td>
                    <td className="text-right">
                      <Badge className={
                        row.volatility === "Low" ? "bg-green-100 text-green-700" :
                        row.volatility === "Medium" ? "bg-yellow-100 text-yellow-700" :
                        "bg-red-100 text-red-700"
                      }>{row.volatility}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Price Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Price vs MSP Trend</CardTitle>
              <div className="flex gap-2">
                {["Wheat", "Rice"].map((crop) => (
                  <Button
                    key={crop}
                    variant={selectedCrop === crop ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCrop(crop)}
                    className={selectedCrop === crop ? "bg-green-600 hover:bg-green-700" : ""}
                  >
                    {crop}
                  </Button>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} domain={["auto", "auto"]} />
                <Tooltip formatter={(value) => [`₹${value}`, ""]} />
                <Legend />
                <Line type="monotone" dataKey="price" stroke="#16a34a" strokeWidth={2} dot name="Market Price" />
                <Line type="monotone" dataKey="msp" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" dot={false} name="MSP" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-orange-500" />
              Market Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { text: "Corn price below MSP by 1.2%", severity: "HIGH", time: "Now" },
                { text: "Soybean high volatility detected", severity: "MEDIUM", time: "2h ago" },
                { text: "Wheat demand surge expected next week", severity: "INFO", time: "4h ago" },
                { text: "Cotton prices stabilizing", severity: "LOW", time: "6h ago" },
              ].map((alert, i) => (
                <div key={i} className="p-3 rounded-lg border border-gray-100 bg-gray-50">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm text-gray-700">{alert.text}</p>
                    <Badge className={
                      alert.severity === "HIGH" ? "bg-red-100 text-red-700" :
                      alert.severity === "MEDIUM" ? "bg-orange-100 text-orange-700" :
                      alert.severity === "INFO" ? "bg-blue-100 text-blue-700" :
                      "bg-green-100 text-green-700"
                    }>{alert.severity}</Badge>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{alert.time}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

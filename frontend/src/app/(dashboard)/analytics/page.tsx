"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  LineChart, Line, BarChart, Bar, ScatterChart, Scatter,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine
} from "recharts";
import { TrendingUp, Brain, AlertTriangle } from "lucide-react";
import axios from "axios";

const predictionData = [
  { month: "Mar", actual: 2350, predicted: 2380, lower: 2200, upper: 2500 },
  { month: "Apr", actual: null, predicted: 2420, lower: 2250, upper: 2580 },
  { month: "May", actual: null, predicted: 2380, lower: 2200, upper: 2560 },
  { month: "Jun", actual: null, predicted: 2450, lower: 2280, upper: 2620 },
  { month: "Jul", actual: null, predicted: 2500, lower: 2300, upper: 2680 },
];

const supplyDemandData = [
  { month: "Jan", supply: 850, demand: 920, gap: -70 },
  { month: "Feb", supply: 900, demand: 950, gap: -50 },
  { month: "Mar", supply: 1050, demand: 980, gap: 70 },
  { month: "Apr", supply: 1200, demand: 1000, gap: 200 },
  { month: "May", supply: 1150, demand: 1050, gap: 100 },
  { month: "Jun", supply: 950, demand: 1100, gap: -150 },
];

const cropYieldData = [
  { crop: "Wheat", expected: 1200, actual: 1150, risk: 15 },
  { crop: "Rice", expected: 800, actual: 820, risk: 8 },
  { crop: "Corn", expected: 600, actual: 550, risk: 25 },
  { crop: "Soybean", expected: 400, actual: 380, risk: 18 },
  { crop: "Cotton", expected: 300, actual: 290, risk: 12 },
];

export default function AnalyticsPage() {
  const [selectedCrop, setSelectedCrop] = useState("Wheat");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Predictive Analytics</h1>
          <p className="text-gray-500 mt-1">AI-powered market predictions and insights</p>
        </div>
        <div className="flex gap-2">
          <Badge className="bg-green-100 text-green-700 px-3 py-1">
            <Brain className="h-3 w-3 mr-1 inline" />
            ML Model Active
          </Badge>
        </div>
      </div>

      {/* Prediction Accuracy Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Prediction Accuracy", value: "87.3%", sub: "Last 30 days", badge: "Good", badgeColor: "bg-green-100 text-green-700" },
          { label: "Price Forecast MAPE", value: "4.2%", sub: "Mean abs % error", badge: "Excellent", badgeColor: "bg-blue-100 text-blue-700" },
          { label: "Supply Forecast", value: "±8.5%", sub: "Deviation margin", badge: "Stable", badgeColor: "bg-purple-100 text-purple-700" },
          { label: "Risk Predictions", value: "91.1%", sub: "Hit rate", badge: "High", badgeColor: "bg-orange-100 text-orange-700" },
        ].map(s => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <p className="text-sm text-gray-500">{s.label}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
              <div className="flex items-center justify-between mt-2">
                <p className="text-xs text-gray-400">{s.sub}</p>
                <Badge className={s.badgeColor}>{s.badge}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Price Prediction Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              Wheat Price Forecast (₹/qt)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={predictionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} domain={[2000, 2800]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="actual" stroke="#16a34a" strokeWidth={2} name="Actual" dot />
                <Line type="monotone" dataKey="predicted" stroke="#2563eb" strokeWidth={2} strokeDasharray="5 5" name="Predicted" dot />
                <Line type="monotone" dataKey="upper" stroke="#94a3b8" strokeWidth={1} strokeDasharray="2 2" name="Upper Bound" dot={false} />
                <Line type="monotone" dataKey="lower" stroke="#94a3b8" strokeWidth={1} strokeDasharray="2 2" name="Lower Bound" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Supply Demand Gap */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Supply-Demand Analysis (000 tons)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={supplyDemandData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="supply" fill="#16a34a" name="Supply" radius={[3,3,0,0]} />
                <Bar dataKey="demand" fill="#2563eb" name="Demand" radius={[3,3,0,0]} />
                <ReferenceLine y={0} stroke="#666" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Yield Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Crop Yield Analysis & Risk Assessment</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-gray-500">
                  <th className="text-left py-2">Crop</th>
                  <th className="text-right py-2">Expected Yield (000 qt)</th>
                  <th className="text-right py-2">Actual/Forecast (000 qt)</th>
                  <th className="text-right py-2">Variance</th>
                  <th className="text-right py-2">Risk Score</th>
                  <th className="text-left py-2">Risk Level</th>
                  <th className="text-left py-2">Recommendation</th>
                </tr>
              </thead>
              <tbody>
                {cropYieldData.map((row) => {
                  const variance = ((row.actual - row.expected) / row.expected * 100).toFixed(1);
                  const riskLevel = row.risk < 10 ? "LOW" : row.risk < 20 ? "MEDIUM" : "HIGH";
                  return (
                    <tr key={row.crop} className="border-b hover:bg-gray-50">
                      <td className="py-3 font-medium">{row.crop}</td>
                      <td className="text-right">{row.expected}</td>
                      <td className="text-right">{row.actual}</td>
                      <td className={`text-right font-medium ${Number(variance) >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {Number(variance) >= 0 ? "+" : ""}{variance}%
                      </td>
                      <td className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div className={`h-2 rounded-full ${row.risk < 10 ? "bg-green-500" : row.risk < 20 ? "bg-yellow-500" : "bg-red-500"}`} style={{ width: `${row.risk * 3}%` }} />
                          </div>
                          <span>{row.risk}%</span>
                        </div>
                      </td>
                      <td>
                        <Badge className={
                          riskLevel === "LOW" ? "bg-green-100 text-green-700" :
                          riskLevel === "MEDIUM" ? "bg-yellow-100 text-yellow-700" :
                          "bg-red-100 text-red-700"
                        }>{riskLevel}</Badge>
                      </td>
                      <td className="text-gray-600 text-xs">
                        {riskLevel === "LOW" ? "No action needed" :
                         riskLevel === "MEDIUM" ? "Monitor closely" :
                         "Activate risk cover"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

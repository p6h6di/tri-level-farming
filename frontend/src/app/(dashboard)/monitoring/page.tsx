"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from "recharts";
import { Activity, Truck, Package, CheckCircle, Clock, AlertTriangle } from "lucide-react";

const deliveryTimeline = [
  { date: "Mar 1", onTime: 12, delayed: 2, pending: 5 },
  { date: "Mar 5", onTime: 15, delayed: 1, pending: 4 },
  { date: "Mar 10", onTime: 18, delayed: 3, pending: 3 },
  { date: "Mar 15", onTime: 20, delayed: 2, pending: 6 },
  { date: "Mar 20", onTime: 22, delayed: 1, pending: 4 },
];

const activeCrops = [
  { farmer: "Ramesh Kumar", crop: "Wheat", acres: 5, stage: "Ripening", progress: 85, expectedYield: 500, risk: "LOW" },
  { farmer: "Suresh Patel", crop: "Rice", acres: 3, stage: "Flowering", progress: 60, expectedYield: 300, risk: "MEDIUM" },
  { farmer: "Lakshmi Devi", crop: "Corn", acres: 8, stage: "Growing", progress: 40, expectedYield: 800, risk: "LOW" },
  { farmer: "Mohan Singh", crop: "Soybean", acres: 4, stage: "Pod Formation", progress: 70, expectedYield: 400, risk: "HIGH" },
  { farmer: "Priya Sharma", crop: "Cotton", acres: 6, stage: "Boll Opening", progress: 90, expectedYield: 600, risk: "LOW" },
];

const upcomingDeliveries = [
  { contractNo: "AGC-001", crop: "Wheat", quantity: 500, buyer: "AgroCorp Ltd", dueDate: "Apr 15", status: "ON_TRACK" },
  { contractNo: "AGC-003", crop: "Corn", quantity: 800, buyer: "FeedMill Co", dueDate: "Apr 30", status: "AT_RISK" },
  { contractNo: "AGC-007", crop: "Rice", quantity: 400, buyer: "FoodGrain Inc", dueDate: "May 10", status: "ON_TRACK" },
  { contractNo: "AGC-009", crop: "Soybean", quantity: 200, buyer: "OilPress Ltd", dueDate: "Apr 05", status: "DELAYED" },
];

export default function MonitoringPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Real-Time Monitoring</h1>
        <p className="text-gray-500 mt-1">Track crops, deliveries, and contract compliance</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Active Crops", value: "128", icon: Package, color: "text-green-600 bg-green-50" },
          { label: "Pending Deliveries", value: "23", icon: Truck, color: "text-blue-600 bg-blue-50" },
          { label: "Delayed", value: "4", icon: AlertTriangle, color: "text-red-600 bg-red-50" },
          { label: "Compliance Rate", value: "94.3%", icon: CheckCircle, color: "text-purple-600 bg-purple-50" },
        ].map(s => (
          <Card key={s.label}>
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`p-2 rounded-lg ${s.color}`}>
                <s.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                <p className="text-sm text-gray-500">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Delivery Timeline Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Activity className="h-5 w-5 text-green-600" />
              Delivery Performance (March)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={deliveryTimeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="onTime" stroke="#16a34a" strokeWidth={2} name="On Time" />
                <Line type="monotone" dataKey="delayed" stroke="#ef4444" strokeWidth={2} name="Delayed" />
                <Line type="monotone" dataKey="pending" stroke="#eab308" strokeWidth={2} name="Pending" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Upcoming Deliveries */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Truck className="h-5 w-5 text-blue-600" />
              Upcoming Deliveries
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingDeliveries.map(d => (
                <div key={d.contractNo} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 bg-gray-50">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm text-gray-600">{d.contractNo}</span>
                      <span className="font-medium text-gray-900">{d.crop}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{d.quantity} qt → {d.buyer} · Due {d.dueDate}</p>
                  </div>
                  <Badge className={
                    d.status === "ON_TRACK" ? "bg-green-100 text-green-700" :
                    d.status === "AT_RISK" ? "bg-yellow-100 text-yellow-700" :
                    "bg-red-100 text-red-700"
                  }>{d.status.replace("_", " ")}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Crops Monitoring */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Active Crop Monitoring</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activeCrops.map((crop, i) => (
              <div key={i} className="grid grid-cols-6 items-center gap-4 p-3 rounded-lg border border-gray-100">
                <div>
                  <p className="font-medium text-gray-900 text-sm">{crop.farmer}</p>
                  <p className="text-xs text-gray-500">{crop.acres} acres</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{crop.crop}</p>
                  <p className="text-xs text-gray-500">{crop.stage}</p>
                </div>
                <div className="col-span-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-500">Growth Progress</span>
                    <span className="text-xs font-medium text-gray-700">{crop.progress}%</span>
                  </div>
                  <Progress value={crop.progress} className="h-2" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{crop.expectedYield} qt</p>
                  <p className="text-xs text-gray-500">Expected yield</p>
                </div>
                <div>
                  <Badge className={
                    crop.risk === "LOW" ? "bg-green-100 text-green-700" :
                    crop.risk === "MEDIUM" ? "bg-yellow-100 text-yellow-700" :
                    "bg-red-100 text-red-700"
                  }>{crop.risk} Risk</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

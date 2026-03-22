"use client";

import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend
} from "recharts";
import { FileText, TrendingUp, Shield, Leaf, ArrowUp, ArrowDown } from "lucide-react";
import { nextApiClient } from "@/lib/api";

const COLORS = ["#16a34a", "#2563eb", "#9333ea", "#ea580c"];

const priceData = [
  { month: "Sep", wheat: 2100, rice: 1800, corn: 1500 },
  { month: "Oct", wheat: 2200, rice: 1850, corn: 1550 },
  { month: "Nov", wheat: 2150, rice: 1900, corn: 1480 },
  { month: "Dec", wheat: 2300, rice: 1950, corn: 1600 },
  { month: "Jan", wheat: 2250, rice: 2000, corn: 1620 },
  { month: "Feb", wheat: 2400, rice: 2100, corn: 1700 },
  { month: "Mar", wheat: 2350, rice: 2050, corn: 1680 },
];

const contractStatus = [
  { name: "Active", value: 45 },
  { name: "Completed", value: 30 },
  { name: "Draft", value: 15 },
  { name: "Disputed", value: 10 },
];

const riskData = [
  { month: "Oct", low: 30, medium: 45, high: 25 },
  { month: "Nov", low: 35, medium: 40, high: 25 },
  { month: "Dec", low: 40, medium: 38, high: 22 },
  { month: "Jan", low: 38, medium: 42, high: 20 },
  { month: "Feb", low: 45, medium: 38, high: 17 },
  { month: "Mar", low: 50, medium: 35, high: 15 },
];

export default function DashboardPage() {
  const stats = [
    { title: "Active Contracts", value: "47", change: "+5", up: true, icon: FileText, color: "text-blue-600 bg-blue-50" },
    { title: "Market Price Index", value: "₹2,350/q", change: "+3.2%", up: true, icon: TrendingUp, color: "text-green-600 bg-green-50" },
    { title: "Risk Pool Balance", value: "₹12.4L", change: "-2.1%", up: false, icon: Shield, color: "text-purple-600 bg-purple-50" },
    { title: "Total Crops Tracked", value: "128", change: "+12", up: true, icon: Leaf, color: "text-orange-600 bg-orange-50" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-500 mt-1">Tri-Level Assured Contract Farming Framework</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {stat.up ? (
                      <ArrowUp className="h-3 w-3 text-green-600" />
                    ) : (
                      <ArrowDown className="h-3 w-3 text-red-600" />
                    )}
                    <span className={`text-xs font-medium ${stat.up ? "text-green-600" : "text-red-600"}`}>
                      {stat.change}
                    </span>
                    <span className="text-xs text-gray-400">vs last month</span>
                  </div>
                </div>
                <div className={`p-2 rounded-lg ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Market Price Trends (₹/quintal)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={priceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="wheat" stackId="0" stroke="#16a34a" fill="#bbf7d0" name="Wheat" />
                <Area type="monotone" dataKey="rice" stackId="0" stroke="#2563eb" fill="#bfdbfe" name="Rice" />
                <Area type="monotone" dataKey="corn" stackId="0" stroke="#ea580c" fill="#fed7aa" name="Corn" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Contract Status</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={contractStatus} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value">
                  {contractStatus.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Risk Distribution by Month</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={riskData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="low" stackId="a" fill="#16a34a" name="Low" />
                <Bar dataKey="medium" stackId="a" fill="#eab308" name="Medium" />
                <Bar dataKey="high" stackId="a" fill="#ef4444" name="High" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { text: "New contract signed: Wheat 500qt", time: "2h ago", badge: "Contract", color: "bg-blue-100 text-blue-700" },
                { text: "Risk claim approved: ₹45,000", time: "4h ago", badge: "Risk Pool", color: "bg-green-100 text-green-700" },
                { text: "Price alert: Rice above MSP", time: "5h ago", badge: "Market", color: "bg-orange-100 text-orange-700" },
                { text: "Delivery confirmed: Corn 200qt", time: "8h ago", badge: "Delivery", color: "bg-purple-100 text-purple-700" },
                { text: "New farmer registered: Ramesh K.", time: "1d ago", badge: "User", color: "bg-gray-100 text-gray-700" },
              ].map((activity, i) => (
                <div key={i} className="flex items-start justify-between">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                    <p className="text-sm text-gray-700">{activity.text}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Badge className={`text-xs ${activity.color}`}>{activity.badge}</Badge>
                    <span className="text-xs text-gray-400">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

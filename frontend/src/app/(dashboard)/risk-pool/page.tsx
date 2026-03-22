"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  RadialBarChart, RadialBar, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from "recharts";
import { Shield, Plus, CheckCircle, Clock, XCircle } from "lucide-react";

const poolData = {
  totalFunds: 1240000,
  usedFunds: 380000,
  available: 860000,
  utilization: 30.6,
};

const claimHistory = [
  { month: "Oct", claims: 120000, approved: 100000 },
  { month: "Nov", claims: 85000, approved: 80000 },
  { month: "Dec", claims: 95000, approved: 90000 },
  { month: "Jan", claims: 110000, approved: 100000 },
  { month: "Feb", claims: 75000, approved: 70000 },
  { month: "Mar", claims: 90000, approved: 85000 },
];

const recentClaims = [
  { id: "CLM-001", farmer: "Ramesh Kumar", crop: "Wheat", amount: 45000, reason: "Crop failure due to hailstorm", status: "APPROVED" },
  { id: "CLM-002", farmer: "Suresh Patel", crop: "Cotton", amount: 78000, reason: "Price drop below MSP", status: "PENDING" },
  { id: "CLM-003", farmer: "Lakshmi Devi", crop: "Rice", amount: 32000, reason: "Drought-affected yield loss", status: "APPROVED" },
  { id: "CLM-004", farmer: "Mohan Singh", crop: "Soybean", amount: 56000, reason: "Buyer default on contract", status: "REVIEWING" },
  { id: "CLM-005", farmer: "Anita Sharma", crop: "Corn", amount: 23000, reason: "Pest damage to crops", status: "REJECTED" },
];

const radialData = [
  { name: "Available", value: 69.4, fill: "#16a34a" },
  { name: "Used", value: 30.6, fill: "#ef4444" },
];

export default function RiskPoolPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Risk Pool Management</h1>
          <p className="text-gray-500 mt-1">Dynamic risk distribution and claim management</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          <Plus className="h-4 w-4 mr-2" /> File a Claim
        </Button>
      </div>

      {/* Pool Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Pool", value: `₹${(poolData.totalFunds / 100000).toFixed(1)}L`, sub: "Contributed funds", color: "text-gray-900" },
          { label: "Available", value: `₹${(poolData.available / 100000).toFixed(1)}L`, sub: "Ready for claims", color: "text-green-600" },
          { label: "Disbursed", value: `₹${(poolData.usedFunds / 100000).toFixed(1)}L`, sub: "Paid out", color: "text-blue-600" },
          { label: "Utilization", value: `${poolData.utilization}%`, sub: "Pool usage", color: "text-orange-600" },
        ].map(s => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <p className="text-sm text-gray-500">{s.label}</p>
              <p className={`text-2xl font-bold ${s.color} mt-1`}>{s.value}</p>
              <p className="text-xs text-gray-400 mt-1">{s.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pool Health */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-600" />
              Pool Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center mb-4">
              <ResponsiveContainer width={200} height={200}>
                <RadialBarChart cx="50%" cy="50%" innerRadius="40%" outerRadius="80%" data={radialData}>
                  <RadialBar dataKey="value" cornerRadius={5} />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Available Funds</span>
                <span className="font-medium text-green-600">69.4%</span>
              </div>
              <Progress value={69.4} className="h-2" />
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Min Required Balance</span>
                <span className="font-medium">₹2.0L</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Pool Status</span>
                <Badge className="bg-green-100 text-green-700">Healthy</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Claims History Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Claims History (₹)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={230}>
              <AreaChart data={claimHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `${(v/1000).toFixed(0)}K`} />
                <Tooltip formatter={v => [`₹${Number(v).toLocaleString()}`, ""]} />
                <Legend />
                <Area type="monotone" dataKey="claims" stroke="#ef4444" fill="#fee2e2" name="Claims Filed" />
                <Area type="monotone" dataKey="approved" stroke="#16a34a" fill="#dcfce7" name="Approved" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Claims */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Claims</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-gray-500">
                  <th className="text-left py-2">Claim ID</th>
                  <th className="text-left py-2">Farmer</th>
                  <th className="text-left py-2">Crop</th>
                  <th className="text-right py-2">Amount</th>
                  <th className="text-left py-2">Reason</th>
                  <th className="text-left py-2">Status</th>
                  <th className="text-left py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {recentClaims.map(claim => (
                  <tr key={claim.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 font-mono">{claim.id}</td>
                    <td>{claim.farmer}</td>
                    <td>{claim.crop}</td>
                    <td className="text-right font-semibold">₹{claim.amount.toLocaleString()}</td>
                    <td className="max-w-xs truncate text-gray-600">{claim.reason}</td>
                    <td>
                      <Badge className={
                        claim.status === "APPROVED" ? "bg-green-100 text-green-700" :
                        claim.status === "PENDING" ? "bg-yellow-100 text-yellow-700" :
                        claim.status === "REVIEWING" ? "bg-blue-100 text-blue-700" :
                        "bg-red-100 text-red-700"
                      }>
                        {claim.status === "APPROVED" ? <CheckCircle className="h-3 w-3 mr-1 inline" /> :
                         claim.status === "PENDING" ? <Clock className="h-3 w-3 mr-1 inline" /> :
                         <XCircle className="h-3 w-3 mr-1 inline" />}
                        {claim.status}
                      </Badge>
                    </td>
                    <td>
                      <Button variant="outline" size="sm">Review</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

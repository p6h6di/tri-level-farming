import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Shield, TrendingUp, Users, Leaf, BarChart3, Lock } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white/80 backdrop-blur border-b border-green-100">
        <div className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-green-600" />
          <span className="text-xl font-bold text-green-800">AgriContract</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/sign-in">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link href="/sign-up">
            <Button className="bg-green-600 hover:bg-green-700">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-8 py-24 text-center max-w-5xl mx-auto">
        <Badge className="mb-4 bg-green-100 text-green-700 border-green-200">
          Tri-Level Assured Contract Farming Framework
        </Badge>
        <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
          Secure Agricultural Contracts
          <span className="text-green-600"> for Every Stakeholder</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Connect farmers, buyers, and regulators through intelligent contracts with
          assured minimum prices, dynamic risk pooling, and data-driven market predictions.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/sign-up">
            <Button size="lg" className="bg-green-600 hover:bg-green-700">
              Start Free <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button size="lg" variant="outline">View Dashboard</Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="px-8 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Users,
              title: "Tri-Level Architecture",
              desc: "Coordinated framework connecting farmers, buyers, and regulatory bodies for seamless operations.",
              color: "text-blue-600 bg-blue-50",
            },
            {
              icon: Shield,
              title: "Dynamic Risk Pooling",
              desc: "Shared risk model distributes financial losses, protecting farmers from crop failures and price drops.",
              color: "text-green-600 bg-green-50",
            },
            {
              icon: Lock,
              title: "Assured Price Contracts",
              desc: "Smart agreements guarantee minimum prices for agricultural produce ensuring fair compensation.",
              color: "text-purple-600 bg-purple-50",
            },
            {
              icon: TrendingUp,
              title: "Market Predictions",
              desc: "AI-powered analytics predict supply-demand variations and market volatility.",
              color: "text-orange-600 bg-orange-50",
            },
            {
              icon: BarChart3,
              title: "Real-Time Monitoring",
              desc: "Track crop production, delivery schedules, and market prices with full transparency.",
              color: "text-red-600 bg-red-50",
            },
            {
              icon: Leaf,
              title: "Decision Support",
              desc: "Centralized dashboard with actionable insights for all stakeholders.",
              color: "text-teal-600 bg-teal-50",
            },
          ].map((f) => (
            <div key={f.title} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${f.color}`}>
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stakeholders */}
      <section className="px-8 py-16 bg-green-800 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Three Levels, One Platform</h2>
          <p className="text-green-200 mb-12">Designed for every participant in the agricultural value chain</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: "Farmers", desc: "Manage crops, sign contracts, access risk protection", emoji: "🌾" },
              { label: "Buyers", desc: "Procure produce at agreed prices, manage supply chain", emoji: "🏭" },
              { label: "Regulators", desc: "Monitor market stability, oversee compliance", emoji: "⚖️" },
            ].map((s) => (
              <div key={s.label} className="bg-green-700 rounded-xl p-6">
                <div className="text-4xl mb-3">{s.emoji}</div>
                <h3 className="text-xl font-bold mb-2">{s.label}</h3>
                <p className="text-green-200 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-8 text-center text-gray-500 text-sm border-t border-gray-100">
        <p>© 2026 AgriContract - Tri-Level Assured Contract Farming Framework</p>
      </footer>
    </div>
  );
}

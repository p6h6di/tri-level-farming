"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, FileText, TrendingUp, Shield,
  BarChart3, Activity, Leaf, Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/contracts", label: "Contracts", icon: FileText },
  { href: "/market", label: "Market Prices", icon: TrendingUp },
  { href: "/risk-pool", label: "Risk Pool", icon: Shield },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/monitoring", label: "Monitoring", icon: Activity },
  { href: "/ai-assistant", label: "AI Assistant", icon: Sparkles },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-green-900 text-white flex flex-col">
      <div className="flex items-center gap-2 p-6 border-b border-green-800">
        <Leaf className="h-6 w-6 text-green-300" />
        <span className="font-bold text-lg">AgriContract</span>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium",
              pathname === item.href || pathname.startsWith(item.href + "/")
                ? "bg-green-700 text-white"
                : "text-green-200 hover:bg-green-800 hover:text-white"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-green-800">
        <p className="text-xs text-green-400 text-center">Tri-Level Framework v1.0</p>
      </div>
    </aside>
  );
}

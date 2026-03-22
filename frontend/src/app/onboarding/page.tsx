"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Leaf, ShoppingCart, Shield } from "lucide-react";

const roles = [
  {
    id: "FARMER",
    title: "Farmer",
    description: "I grow crops and want to sell through secure contracts",
    icon: Leaf,
    color: "border-green-500 bg-green-50",
    activeColor: "ring-2 ring-green-500",
  },
  {
    id: "BUYER",
    title: "Buyer / Agribusiness",
    description: "I want to purchase agricultural produce reliably",
    icon: ShoppingCart,
    color: "border-blue-500 bg-blue-50",
    activeColor: "ring-2 ring-blue-500",
  },
  {
    id: "REGULATOR",
    title: "Regulator / Institution",
    description: "I monitor markets and ensure regulatory compliance",
    icon: Shield,
    color: "border-purple-500 bg-purple-50",
    activeColor: "ring-2 ring-purple-500",
  },
];

export default function OnboardingPage() {
  const [selected, setSelected] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const router = useRouter();

  const handleSubmit = async () => {
    if (!selected) return;
    setLoading(true);
    try {
      await axios.post("/api/users/onboard", {
        role: selected,
        clerkId: user?.id,
        email: user?.emailAddresses[0]?.emailAddress ?? "",
        name: user?.fullName ?? "",
      });
      router.push("/dashboard");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome to AgriContract</CardTitle>
          <CardDescription>Choose your role to get started</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => setSelected(role.id)}
                className={`p-4 rounded-xl border-2 text-left transition-all ${role.color} ${
                  selected === role.id ? role.activeColor : "hover:shadow-md"
                }`}
              >
                <role.icon className="h-8 w-8 mb-2" />
                <h3 className="font-semibold text-gray-900">{role.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{role.description}</p>
              </button>
            ))}
          </div>
          <Button
            onClick={handleSubmit}
            disabled={!selected || loading}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            {loading ? "Setting up..." : "Continue to Dashboard"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

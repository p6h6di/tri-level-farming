import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { clerkId, email, name, role } = body;

    const user = await prisma.user.upsert({
      where: { clerkId },
      update: { role },
      create: { clerkId, email, name, role },
    });

    return NextResponse.json({ user });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to onboard user" }, { status: 500 });
  }
}

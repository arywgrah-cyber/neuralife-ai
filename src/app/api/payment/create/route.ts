import { NextRequest, NextResponse } from "next/server";
import { createMayarPayment } from "@/lib/mayar";

export async function POST(req: NextRequest) {
  try {
    const { name, email, mobile } = await req.json();

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    const result = await createMayarPayment({
      name,
      email,
      amount: 29000,
      mobile: mobile || "",
      description: "NeuraLife Premium - AI Life Advisor tanpa batas",
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Payment creation error:", error);
    return NextResponse.json(
      { error: "Failed to create payment" },
      { status: 500 }
    );
  }
}

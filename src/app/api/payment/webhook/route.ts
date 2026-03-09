import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    console.log("Mayar webhook received:", JSON.stringify(body, null, 2));

    if (body.event === "payment.received") {
      // Payment successful
      // In production, you would update a database here
      console.log("Payment received:", body.data);
    }

    return NextResponse.json({ status: "ok" });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}

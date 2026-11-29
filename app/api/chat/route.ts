import { NextRequest, NextResponse } from "next/server";
import { getChatReply } from "@/lib/ai/chat";
import { checkRateLimit, getClientIp, validateChatPayload } from "@/lib/security";

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req.headers);
    const rate = checkRateLimit(`chat:${ip}`, 20, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { success: false, reply: "Too many requests. Please wait a moment and try again." },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, reply: "Invalid JSON payload." },
        { status: 400 }
      );
    }
    const parsed = validateChatPayload(body);
    if (!parsed.valid || !parsed.data) {
      return NextResponse.json(
        { success: false, reply: parsed.error || "Invalid request." },
        { status: 400 }
      );
    }

    const reply = await getChatReply(parsed.data.message, parsed.data.history, parsed.data.persona);
    return NextResponse.json({ success: true, reply });
  } catch (error) {
    console.error("AI Route Error:", error);
    return NextResponse.json(
      { success: false, reply: "I encountered a temporary error. Please try again." },
      { status: 500 }
    );
  }
}

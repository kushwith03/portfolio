import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { checkRateLimit, getClientIp, validateContactPayload } from "@/lib/security";

const MESSAGES_PATH = path.join(process.cwd(), "lib", "data", "messages.json");

function readMessages() {
  try {
    if (!fs.existsSync(MESSAGES_PATH)) return [];
    return JSON.parse(fs.readFileSync(MESSAGES_PATH, "utf8"));
  } catch {
    return [];
  }
}

function tryPersistMessage(entry: Record<string, unknown>): boolean {
  try {
    const dir = path.dirname(MESSAGES_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const messages = readMessages();
    messages.push(entry);
    fs.writeFileSync(MESSAGES_PATH, JSON.stringify(messages, null, 2));
    return true;
  } catch {
    // Serverless environments (e.g. Vercel) have read-only filesystems
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req.headers);
    const rate = checkRateLimit(`contact:${ip}`, 5, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many messages sent. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON payload." },
        { status: 400 }
      );
    }
    const parsed = validateContactPayload(body);
    if (!parsed.valid || !parsed.data) {
      return NextResponse.json(
        { error: parsed.error || "Invalid contact submission." },
        { status: 400 }
      );
    }

    const { name, email, message } = parsed.data;
    const now = new Date();
    const entry = {
      id: Date.now(),
      name,
      email,
      message,
      createdAt: now.toISOString(),
      createdAtReadable: now.toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
    };

    const persistedLocally = tryPersistMessage(entry);
    const preview = (message.length > 80 ? message.slice(0, 80) + "…" : message).replace(/[\r\n]+/g, " ");
    console.info(`[CONTACT] ${entry.createdAtReadable} | persisted=${persistedLocally} | len=${preview.length}`);

    return NextResponse.json(
      {
        success: true,
        message: "Message received successfully. Khushwith will get back to you soon!",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      { error: "Failed to process message." },
      { status: 500 }
    );
  }
}

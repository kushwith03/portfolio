const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>();

/**
 * Simple in-memory fixed-window rate limiter keyed by client IP and route.
 */
export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number,
  now: number = Date.now()
): { allowed: boolean; remaining: number; resetAt: number } {
  const existing = rateLimitBuckets.get(key);
  if (!existing || now >= existing.resetAt) {
    const resetAt = now + windowMs;
    rateLimitBuckets.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: Math.max(0, maxRequests - 1), resetAt };
  }

  if (existing.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - existing.count),
    resetAt: existing.resetAt,
  };
}

export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim() || "unknown";
  }
  return headers.get("x-real-ip")?.trim() || "unknown";
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactPayload(body: unknown): {
  valid: boolean;
  error?: string;
  data?: { name: string; email: string; message: string };
} {
  if (!body || typeof body !== "object") {
    return { valid: false, error: "Invalid request payload." };
  }
  const { name, email, message } = body as Record<string, unknown>;
  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
    return { valid: false, error: "Name, email, and message must be strings." };
  }

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();

  if (!trimmedName || !trimmedEmail || !trimmedMessage) {
    return { valid: false, error: "Name, email, and message are required." };
  }
  if (trimmedName.length > 120) {
    return { valid: false, error: "Name must be 120 characters or fewer." };
  }
  if (trimmedEmail.length > 254 || !EMAIL_REGEX.test(trimmedEmail)) {
    return { valid: false, error: "Please provide a valid email address." };
  }
  if (trimmedMessage.length > 2000) {
    return { valid: false, error: "Message must be 2000 characters or fewer." };
  }

  return {
    valid: true,
    data: { name: trimmedName, email: trimmedEmail, message: trimmedMessage },
  };
}

export function validateChatPayload(body: unknown): {
  valid: boolean;
  error?: string;
  data?: { message: string; history: Array<{ role: string; text: string }>; persona: string };
} {
  if (!body || typeof body !== "object") {
    return { valid: false, error: "Invalid request payload." };
  }
  const { message, history, persona } = body as Record<string, unknown>;
  if (typeof message !== "string" || !message.trim()) {
    return { valid: false, error: "Message must be a non-empty string." };
  }
  if (message.trim().length > 1000) {
    return { valid: false, error: "Message must be 1000 characters or fewer." };
  }

  const safeHistory: Array<{ role: string; text: string }> = [];
  if (Array.isArray(history)) {
    for (const item of history.slice(-12)) {
      if (
        item &&
        typeof item === "object" &&
        typeof (item as { role?: unknown }).role === "string" &&
        typeof (item as { text?: unknown }).text === "string"
      ) {
        safeHistory.push({
          role: (item as { role: string }).role,
          text: (item as { text: string }).text.slice(0, 1000),
        });
      }
    }
  }

  const safePersona = typeof persona === "string" && persona.trim() ? persona.trim() : "professional";
  return {
    valid: true,
    data: { message: message.trim(), history: safeHistory, persona: safePersona },
  };
}

export function sanitizeHref(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "http:" || parsed.protocol === "https:" || parsed.protocol === "mailto:") {
      return url;
    }
    return null;
  } catch {
    return null;
  }
}

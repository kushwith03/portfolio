import test from "node:test";
import assert from "node:assert/strict";
import {
  checkRateLimit,
  validateChatPayload,
  validateContactPayload,
  sanitizeHref,
} from "../lib/security.ts";

test("checkRateLimit enforces window limit and resets after window", () => {
  const key = "test:ip-1";
  const t0 = 1_000_000;
  assert.equal(checkRateLimit(key, 2, 1000, t0).allowed, true);
  assert.equal(checkRateLimit(key, 2, 1000, t0 + 100).allowed, true);
  assert.equal(checkRateLimit(key, 2, 1000, t0 + 200).allowed, false);
  assert.equal(checkRateLimit(key, 2, 1000, t0 + 1001).allowed, true);
});

test("validateContactPayload accepts valid input and rejects invalid emails/empty fields", () => {
  const ok = validateContactPayload({
    name: "  Alex Morgan ",
    email: "alex@example.com",
    message: "Hello Khushwith!",
  });
  assert.equal(ok.valid, true);
  assert.equal(ok.data?.name, "Alex Morgan");

  assert.equal(validateContactPayload({ name: "", email: "a@b.com", message: "hi" }).valid, false);
  assert.equal(validateContactPayload({ name: "Alex", email: "not-an-email", message: "hi" }).valid, false);
  assert.equal(validateContactPayload(null).valid, false);
});

test("validateChatPayload validates message and caps history", () => {
  const longHistory = Array.from({ length: 20 }, (_, i) => ({
    role: i % 2 === 0 ? "user" : "bot",
    text: `msg-${i}`,
  }));
  const res = validateChatPayload({
    message: "Tell me about Standard Chartered",
    history: longHistory,
    persona: "recruiter",
  });
  assert.equal(res.valid, true);
  assert.equal(res.data?.history.length, 12);
  assert.equal(res.data?.persona, "recruiter");

  assert.equal(validateChatPayload({ message: "   " }).valid, false);
  assert.equal(validateChatPayload({ message: 123 }).valid, false);
});

test("sanitizeHref allows http/https/mailto and blocks javascript:", () => {
  assert.equal(sanitizeHref("https://github.com/kushwith03"), "https://github.com/kushwith03");
  assert.equal(sanitizeHref("mailto:kushwith03@gmail.com"), "mailto:kushwith03@gmail.com");
  assert.equal(sanitizeHref("javascript:alert(1)"), null);
});

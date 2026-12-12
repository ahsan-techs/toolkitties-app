import { NextResponse } from "next/server";
import { createHash } from "crypto";
import { allTools } from "@/lib/tools-data";

// Contact form delivery. The destination mailbox and the sending identity come only from environment
// variables (CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL) and are never sent to the browser or written in code.
// Nothing is stored: the message is passed to the delivery service and then forgotten.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TOPICS = ["Report a problem", "Suggest a tool", "Request a correction", "Question or other"];
const TOOL_NAMES = new Set(allTools.map((t) => t.name));
const MAX_BODY = 12_000;
const MIN_FILL_MS = 3_000;
const MAX_FILL_MS = 6 * 60 * 60 * 1000;
const PER_VISITOR = 5;
const GLOBAL_LIMIT = 100;
const WINDOW_MS = 60 * 60 * 1000;

// In-memory counters. Serverless instances do not share memory, so this is a simple brake, not a guarantee.
const visitors = new Map<string, { n: number; reset: number }>();
const globalHits = { n: 0, reset: Date.now() + WINDOW_MS };

function tooMany(key: string): boolean {
  const now = Date.now();
  if (now > globalHits.reset) { globalHits.n = 0; globalHits.reset = now + WINDOW_MS; }
  if (globalHits.n >= GLOBAL_LIMIT) return true;
  const v = visitors.get(key);
  if (!v || now > v.reset) { visitors.set(key, { n: 1, reset: now + WINDOW_MS }); }
  else if (v.n >= PER_VISITOR) return true;
  else v.n += 1;
  globalHits.n += 1;
  if (visitors.size > 5000) for (const [k, val] of visitors) if (now > val.reset) visitors.delete(k);
  return false;
}

function visitorKey(req: Request): string {
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  const day = new Date().toISOString().slice(0, 10);
  return createHash("sha256").update(`${ip}|${day}`).digest("hex").slice(0, 16); // hashed, never stored or logged
}

const clean = (s: unknown, max: number) =>
  String(s ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);

function reply(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) return reply(503, { error: "unavailable" });

  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin) {
    try { if (new URL(origin).host !== host) return reply(403, { error: "forbidden" }); } catch { return reply(403, { error: "forbidden" }); }
  }
  const length = Number(req.headers.get("content-length") ?? 0);
  if (length > MAX_BODY) return reply(413, { error: "too_large" });

  let data: Record<string, unknown>;
  try { data = await req.json(); } catch { return reply(400, { error: "invalid" }); }

  // Honeypot: a hidden field that people leave empty. Bots that fill it get a normal-looking success.
  if (clean(data.company_website, 200)) return reply(200, { ok: true });
  const started = Number(data.t0);
  const elapsed = Date.now() - started;
  if (!Number.isFinite(started) || elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) return reply(400, { error: "too_fast" });

  if (tooMany(visitorKey(req))) return reply(429, { error: "rate_limited" });

  const topic = clean(data.topic, 40);
  const tool = clean(data.tool, 80);
  const message = clean(data.message, 4000);
  const replyTo = clean(data.replyTo, 254);
  if (!TOPICS.includes(topic) || message.length < 10) return reply(400, { error: "invalid" });
  const toolOk = tool && TOOL_NAMES.has(tool) ? tool : "";
  const replyOk = /^[^\s@<>"',;:]+@[^\s@<>"',;:]+\.[^\s@<>"',;:]{2,}$/.test(replyTo) ? replyTo : "";

  const text = [message, "", "---", `Type: ${topic}`, toolOk && `Tool: ${toolOk}`, replyOk && `Visitor's reply address: ${replyOk}`].filter((l) => l !== "").join("\n");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject: `Toolkitties contact: ${topic}`, text, ...(replyOk ? { reply_to: replyOk } : {}) }),
      signal: controller.signal,
    });
    if (!res.ok) return reply(502, { error: "delivery_failed" });
    return reply(200, { ok: true });
  } catch {
    return reply(502, { error: "delivery_failed" });
  } finally {
    clearTimeout(timer);
  }
}

export async function GET() {
  return reply(405, { error: "method_not_allowed" });
}

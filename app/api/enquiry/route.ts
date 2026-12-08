import { NextResponse } from "next/server";

const MAX_MESSAGE = 4000;

type Payload = Record<string, string>;

const recent = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const windowStart = now - 60_000;
  const hits = (recent.get(key) ?? []).filter((time) => time > windowStart);
  hits.push(now);
  recent.set(key, hits);
  return hits.length > 6;
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function isPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again in a minute." },
      { status: 429 }
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  const payload: Payload = {};

  try {
    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      for (const [key, value] of form.entries()) {
        if (typeof value === "string") payload[key] = value;
      }
    } else {
      const body = (await request.json()) as Record<string, unknown>;
      for (const [key, value] of Object.entries(body)) {
        if (typeof value === "string") payload[key] = value;
      }
    }
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const type = payload.type || payload.enquiryType || "general";
  const email = (payload.email ?? "").trim();

  if (type === "newsletter") {
    if (!isEmail(email)) {
      return NextResponse.json({ ok: false, error: "Valid email required." }, { status: 400 });
    }
    await forward({ type, email });
    return NextResponse.json({ ok: true });
  }

  const name = (payload.fullName ?? payload.name ?? "").trim();
  const phone = (payload.mobile ?? payload.phone ?? "").trim();
  const message = (payload.message ?? "").trim();

  if (!name || !phone || !message) {
    return NextResponse.json(
      { ok: false, error: "Name, phone and message are required." },
      { status: 400 }
    );
  }
  if (!isPhone(phone)) {
    return NextResponse.json({ ok: false, error: "Valid phone number required." }, { status: 400 });
  }
  if (message.length > MAX_MESSAGE) {
    return NextResponse.json({ ok: false, error: "Message is too long." }, { status: 413 });
  }
  if (email && !isEmail(email)) {
    return NextResponse.json({ ok: false, error: "Valid email required." }, { status: 400 });
  }

  const reference = `GX-${new Date().getFullYear()}-${Math.random()
    .toString(36)
    .slice(2, 7)
    .toUpperCase()}`;

  const forwarded = await forward({
    ...payload,
    type,
    fullName: name,
    mobile: phone,
    message,
    reference,
  });

  // Never log contact details. Only the routed reference and outcome are recorded.
  console.info(
    `[enquiry] ${reference} type=${type} routed=${forwarded ? "webhook" : "unconfigured"}`
  );

  return NextResponse.json({ ok: true, reference, routed: forwarded });
}

async function forward(data: Record<string, string>) {
  const endpoint = process.env.ENQUIRY_WEBHOOK_URL;
  if (!endpoint) return false;
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source: "globalexpress.group", ...data }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

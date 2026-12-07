import { NextResponse } from "next/server";

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "image/png",
  "image/jpeg",
  "image/webp",
]);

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
  let attachment: File | null = null;

  try {
    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      for (const [key, value] of form.entries()) {
        if (typeof value === "string") payload[key] = value;
        else if (value instanceof File && value.size > 0) attachment = value;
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

  if (attachment) {
    if (attachment.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Attachment exceeds 10 MB." },
        { status: 413 }
      );
    }
    if (attachment.type && !ALLOWED_TYPES.has(attachment.type)) {
      return NextResponse.json(
        { ok: false, error: "Unsupported attachment type." },
        { status: 415 }
      );
    }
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

  if (!payload.fullName || !payload.company || !email || !payload.message) {
    return NextResponse.json(
      { ok: false, error: "Missing required fields." },
      { status: 400 }
    );
  }
  if (!isEmail(email)) {
    return NextResponse.json({ ok: false, error: "Valid email required." }, { status: 400 });
  }
  if (payload.consent !== "on" && payload.consent !== "true") {
    return NextResponse.json(
      { ok: false, error: "Consent is required." },
      { status: 400 }
    );
  }

  const reference = `GX-${new Date().getFullYear()}-${Math.random()
    .toString(36)
    .slice(2, 7)
    .toUpperCase()}`;

  const forwarded = await forward({
    ...payload,
    type,
    reference,
    attachmentName: attachment?.name ?? "",
    attachmentSize: attachment ? String(attachment.size) : "",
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
      body: JSON.stringify({ source: "globalexpress.in", ...data }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

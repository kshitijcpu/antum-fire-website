import { randomBytes } from "node:crypto";
import { appendFile, mkdir, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import nodemailer from "nodemailer";

import { site } from "@/config/site";
import {
  ALLOWED_ATTACHMENT_RE,
  MAX_ATTACHMENT_BYTES,
  cleanText,
  validateEnquiryFields,
  type NormalizedEnquiry,
} from "@/lib/contact-validation";

export const runtime = "nodejs";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;
const MAX_REQUEST_BYTES = 12 * 1024 * 1024;
const rateBuckets = new Map<string, number[]>();

function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!host) return true;
  try {
    return new URL(origin).host.toLowerCase() === host.split(",")[0].trim().toLowerCase();
  } catch {
    return false;
  }
}

function hasValidMagicBytes(fileName: string, buf: Buffer): boolean {
  const ext = path.extname(fileName).toLowerCase();
  if (ext === ".pdf") {
    return buf.subarray(0, 5).toString("ascii") === "%PDF-";
  }
  if (ext === ".png") {
    return buf.length >= 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  }
  if (ext === ".jpg" || ext === ".jpeg") {
    return buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (ext === ".xlsx") {
    return buf.length >= 4 && buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04;
  }
  if (ext === ".dwg") {
    return buf.subarray(0, 4).toString("ascii") === "AC10";
  }
  return false;
}

type StoredEnquiry = NormalizedEnquiry & {
  id: string;
  submittedAt: string;
  ip: string;
  attachmentName?: string;
  attachmentPath?: string;
};

type ParsedBody = {
  fields: Record<string, unknown>;
  file: File | null;
};

function getClientIp(request: Request): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const cutoff = now - RATE_WINDOW_MS;
  const recent = (rateBuckets.get(ip) ?? []).filter((ts) => ts > cutoff);

  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, recent);
    return true;
  }

  recent.push(now);
  rateBuckets.set(ip, recent);

  if (rateBuckets.size > 1000) {
    for (const [key, times] of rateBuckets) {
      const valid = times.filter((ts) => ts > cutoff);
      if (valid.length === 0) rateBuckets.delete(key);
      else rateBuckets.set(key, valid);
    }
  }
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeFileName(rawName: string): string {
  const base = path.basename(rawName).replace(/[^a-zA-Z0-9._-]/g, "_");
  return base.slice(0, 120) || "attachment";
}

function makeEnquiryId(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randPart = randomBytes(3).toString("hex").toUpperCase();
  return `ENQ-${datePart}-${randPart}`;
}

async function parseRequest(request: Request): Promise<ParsedBody> {
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("multipart/form-data")) {
    const fd = await request.formData();
    const rawFile = fd.get("attachment");
    const file = rawFile instanceof File && rawFile.size > 0 ? rawFile : null;
    const fields: Record<string, unknown> = {};
    for (const [key, value] of fd.entries()) {
      if (typeof value === "string") fields[key] = value;
    }
    return { fields, file };
  }

  const json = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  return { fields: json, file: null };
}

async function persistEnquiry(
  record: StoredEnquiry,
  fileBuffer: Buffer | null,
  safeFileName: string | null,
): Promise<boolean> {
  const candidateDirs = [
    path.join(process.cwd(), "data"),
    path.join(os.tmpdir(), "antum-enquiries"),
  ];

  for (const baseDir of candidateDirs) {
    try {
      await mkdir(baseDir, { recursive: true });
      if (fileBuffer && safeFileName) {
        const uploadsDir = path.join(baseDir, "uploads");
        await mkdir(uploadsDir, { recursive: true });
        const targetPath = path.join(uploadsDir, `${record.id}-${safeFileName}`);
        await writeFile(targetPath, fileBuffer);
        record.attachmentPath = targetPath;
      }
      await appendFile(path.join(baseDir, "enquiries.jsonl"), `${JSON.stringify(record)}\n`, "utf8");
      return true;
    } catch {
      // Try fallback temp directory if app directory is read-only (e.g. serverless)
    }
  }
  return false;
}

function getSmtpConfig() {
  const user = process.env.SMTP_USER?.trim();
  const rawPass = process.env.SMTP_PASS?.trim();
  if (!user || !rawPass) return null;

  const isGmail = user.toLowerCase().endsWith("@gmail.com");
  const pass = isGmail ? rawPass.replace(/\s+/g, "") : rawPass;
  const host = process.env.SMTP_HOST?.trim() || (isGmail ? "smtp.gmail.com" : "");
  if (!host || !pass) return null;

  const port = Number(process.env.SMTP_PORT || "465");
  const secureEnv = process.env.SMTP_SECURE?.trim().toLowerCase();
  const secure = secureEnv ? secureEnv === "true" : port === 465;

  return {
    host,
    port,
    secure,
    auth: { user, pass },
    from: process.env.SMTP_FROM?.trim() || `"${site.name} Website" <${user}>`,
    to: process.env.CONTACT_TO_EMAIL?.trim() || site.emails[0]?.display || site.email,
  };
}

async function sendEnquiryEmail(
  record: StoredEnquiry,
  fileBuffer: Buffer | null,
  safeFileName: string | null,
): Promise<"sent" | "unconfigured"> {
  const smtp = getSmtpConfig();
  if (!smtp) {
    console.warn("[contact] SMTP_USER / SMTP_PASS not set — enquiry saved to disk only:", record.id);
    return "unconfigured";
  }

  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: smtp.auth,
  });

  const rows: Array<[string, string]> = [
    ["Reference ID", record.id],
    ["Name", record.name],
    ["Company", record.company],
    ["Phone", record.phone],
    ["Email", record.email],
    ["Service", record.service],
    ["Submitted At", record.submittedAt],
  ];

  const htmlRows = rows
    .map(
      ([label, val]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e5e7eb;font-weight:600;color:#14214D;background:#f8fafc;">${escapeHtml(label)}</td><td style="padding:8px 12px;border:1px solid #e5e7eb;color:#1f2937;">${escapeHtml(val)}</td></tr>`,
    )
    .join("");

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#14214D;">
      <h2 style="margin:0 0 12px;color:#D12122;">New Website Enquiry — ${escapeHtml(record.service)}</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">${htmlRows}</table>
      <div style="margin-top:16px;padding:14px;border:1px solid #e5e7eb;border-radius:8px;background:#f8fafc;">
        <p style="margin:0 0 6px;font-size:12px;font-weight:700;text-transform:uppercase;color:#64748b;">Message</p>
        <p style="margin:0;white-space:pre-wrap;font-size:14px;line-height:1.5;color:#1f2937;">${escapeHtml(record.message)}</p>
      </div>
    </div>
  `;

  const text = [
    `New Website Enquiry (${record.id})`,
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Message:",
    record.message,
  ].join("\n");

  await transporter.sendMail({
    from: smtp.from,
    to: smtp.to,
    replyTo: record.email,
    subject: `[${site.shortName}] ${record.service} — ${record.name} (${record.id})`,
    text,
    html,
    attachments:
      fileBuffer && safeFileName
        ? [{ filename: safeFileName, content: fileBuffer }]
        : undefined,
  });

  return "sent";
}

export async function GET() {
  return Response.json({
    ok: true,
    status: "ready",
    emailConfigured: Boolean(getSmtpConfig()),
  });
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return Response.json(
      { ok: false, message: "Forbidden cross-origin request." },
      { status: 403 },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
    return Response.json(
      { ok: false, message: "Request payload exceeds the 10 MB attachment limit." },
      { status: 413 },
    );
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return Response.json(
      { ok: false, message: "Too many requests. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let parsed: ParsedBody;
  try {
    parsed = await parseRequest(request);
  } catch {
    return Response.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 },
    );
  }

  const { fields, file } = parsed;
  const honeypot = cleanText(fields.company_website ?? fields.honeypot, 200);
  const tookMs = Number(fields.tookMs ?? 0);

  // Silent discard for bots tripping honeypot or sub-second submit timing
  if (honeypot || (Number.isFinite(tookMs) && tookMs > 0 && tookMs < 800)) {
    return Response.json({ ok: true, id: makeEnquiryId() });
  }

  const validated = validateEnquiryFields(fields);
  if (!validated.ok) {
    return Response.json({ ok: false, message: validated.message }, { status: 400 });
  }

  let fileBuffer: Buffer | null = null;
  let safeFileName: string | null = null;
  if (file) {
    safeFileName = sanitizeFileName(file.name);
    if (!ALLOWED_ATTACHMENT_RE.test(safeFileName)) {
      return Response.json(
        { ok: false, message: "Allowed attachment formats: PDF, DWG, JPG, PNG, or XLSX." },
        { status: 400 },
      );
    }
    if (file.size > MAX_ATTACHMENT_BYTES) {
      return Response.json(
        { ok: false, message: "Attachment must be 10 MB or smaller." },
        { status: 400 },
      );
    }
    fileBuffer = Buffer.from(await file.arrayBuffer());
    if (!hasValidMagicBytes(safeFileName, fileBuffer)) {
      return Response.json(
        { ok: false, message: "Uploaded file contents do not match the allowed file format." },
        { status: 400 },
      );
    }
  }

  const id = makeEnquiryId();
  const record: StoredEnquiry = {
    ...validated.data,
    id,
    submittedAt: new Date().toISOString(),
    ip,
    attachmentName: safeFileName ?? undefined,
  };

  const saved = await persistEnquiry(record, fileBuffer, safeFileName);

  try {
    const emailResult = await sendEnquiryEmail(record, fileBuffer, safeFileName);
    return Response.json({
      ok: true,
      id,
      saved,
      emailed: emailResult === "sent",
    });
  } catch (err) {
    console.error("[contact] Failed to send SMTP email:", err);
    return Response.json(
      {
        ok: false,
        id,
        saved,
        emailed: false,
        message: `Could not send email right now. Please try again or call ${site.phones.map((p) => p.display).join(" / ")}.`,
      },
      { status: 502 },
    );
  }
}

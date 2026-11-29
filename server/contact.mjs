import { createHash } from "node:crypto";
import { isIP } from "node:net";

export const recipient = "website@luminalens.site";
const choices = new Set(["Short-form videos", "Video ads for Meta", "Product videos", "AI lifestyle images", "Not sure yet"]);
const limit = 32 * 1024;

export class ContactError extends Error {
  constructor(status) { super(String(status)); this.status = status; }
}

async function readFields(request) {
  if (request.headers["content-type"]?.split(";")[0] !== "application/x-www-form-urlencoded") {
    throw new ContactError(415);
  }
  if (Number(request.headers["content-length"]) > limit) throw new ContactError(413);
  const chunks = [];
  let length = 0;
  for await (const chunk of request) {
    length += chunk.length;
    if (length > limit) throw new ContactError(413);
    chunks.push(chunk);
  }
  return new URLSearchParams(Buffer.concat(chunks).toString("utf8"));
}

function readText(fields, key, max, required = true) {
  const value = (fields.get(key) || "").trim();
  if ((required && !value) || value.length > max || fields.getAll(key).length > 1 || value.includes("\u0000")) {
    throw new ContactError(422);
  }
  return value;
}

export function validate(fields) {
  const name = readText(fields, "name", 120);
  const email = readText(fields, "email", 254);
  const brand = readText(fields, "brand", 160);
  const website = readText(fields, "website", 2048, false);
  const message = readText(fields, "message", 5000);
  if (!/^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/.test(email)) throw new ContactError(422);
  if (website) {
    let url;
    try { url = new URL(website); } catch { throw new ContactError(422); }
    if (!["https:", "http:"].includes(url.protocol)) throw new ContactError(422);
  }
  const needs = [...new Set(fields.getAll("needs"))];
  if (needs.some(item => !choices.has(item))) throw new ContactError(422);
  return { name, email, brand, website, needs, message };
}

function rateLimiter() {
  const clients = new Map();
  const windowMs = 10 * 60 * 1000;
  return key => {
    const now = Date.now();
    for (const [address, entry] of clients) {
      if (entry.until <= now) clients.delete(address);
    }
    const client = clients.get(key) || { count: 0, until: now + windowMs };
    if (client.count >= 8 || (!clients.has(key) && clients.size >= 10000)) throw new ContactError(429);
    client.count += 1;
    clients.set(key, client);
  };
}

export function createContactHandler({ env = process.env, deliver = fetch } = {}) {
  const checkRate = rateLimiter();
  return async request => {
    const origin = request.headers.origin;
    if (origin) {
      let host;
      try { host = new URL(origin).host; } catch { throw new ContactError(403); }
      if (host !== request.headers.host) throw new ContactError(403);
    }
    const values = validate(await readFields(request));
    const apiKey = env.RESEND_API_KEY;
    if (!apiKey) throw new ContactError(503);
    const forwarded = request.headers["x-real-ip"];
    const client = env.TRUST_PROXY === "1" && typeof forwarded === "string" && isIP(forwarded)
      ? forwarded : request.socket.remoteAddress;
    checkRate(client);
    const from = env.MAIL_FROM || "website@luminalens.site";
    const text = [
      "Your name: " + values.name, "Email: " + values.email, "Brand or business name: " + values.brand,
      values.website && "Website or Instagram link: " + values.website,
      values.needs.length && "What do you need? " + values.needs.join(", "),
      "Tell us about your product:\n" + values.message
    ].filter(Boolean).join("\n\n");
    const mail = { from, to: [recipient], reply_to: values.email, subject: "Lumina | Request My Free Sample", text };
    const payload = JSON.stringify(mail);
    const key = createHash("sha256").update(payload).digest("hex");
    try {
      const response = await deliver("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json", "Idempotency-Key": key },
        body: payload, signal: AbortSignal.timeout(12000)
      });
      if (!response.ok || !(await response.json()).id) throw new ContactError(502);
    } catch {
      throw new ContactError(502);
    }
  };
}

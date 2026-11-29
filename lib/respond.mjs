import { STATUS_CODES } from "node:http";
import { recipient } from "./contact.mjs";

// Keep sentMessage identical to <template id="sent"> in public/index.html (a test checks this).
export const sentMessage = "Thank you! We have received your message and will get back to you soon.";
export const failedMessage = "We couldn't send your request just now. Please email us directly.";

export function resultPage(status) {
  const message = status === 200 ? sentMessage : status >= 500 ? failedMessage : status + " " + STATUS_CODES[status];
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lumina | Contact</title><link rel="stylesheet" href="/styles/fonts.css"><link rel="stylesheet" href="/styles/site.css"><main class="section wrap result"><h1>Lumina</h1><p>${message}</p><p><a href="mailto:${recipient}">${recipient}</a></p><a class="text-link" href="/#contact">Contact</a></main></html>`;
}

// What to send back for a contact-form request: JSON for the page's script, HTML for a plain form post.
export function contactReply(status, accept = "") {
  const headers = status === 429 ? { "Retry-After": "600" } : {};
  if (accept.includes("application/json")) {
    return { status, type: "application/json", body: JSON.stringify({ accepted: status === 200 }), headers };
  }
  return { status, type: "text/html; charset=utf-8", body: resultPage(status), headers };
}

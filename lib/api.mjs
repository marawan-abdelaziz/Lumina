import { isIP } from "node:net";
import { ContactError, bodyLimit, createContactHandler } from "./contact.mjs";
import { contactReply } from "./respond.mjs";

// The contact endpoint written as a standard web handler. Vercel runs it from api/contact.mjs.
export function createContactApi(options) {
  const handle = createContactHandler(options);
  return {
    async fetch(request) {
      if (request.method !== "POST") {
        return new Response("405 Method Not Allowed", { status: 405, headers: { Allow: "POST", "Content-Type": "text/plain" } });
      }
      const headers = Object.fromEntries(request.headers);
      let status = 200;
      try {
        if (Number(headers["content-length"]) > bodyLimit) throw new ContactError(413);
        const forwarded = headers["x-real-ip"] || headers["x-forwarded-for"]?.split(",")[0].trim();
        await handle({ headers, body: await request.text(), address: isIP(forwarded || "") ? forwarded : undefined });
      } catch (error) {
        status = error instanceof ContactError ? error.status : 500;
      }
      const reply = contactReply(status, headers.accept);
      return new Response(reply.body, { status: reply.status, headers: { "Content-Type": reply.type, "Cache-Control": "no-store", ...reply.headers } });
    }
  };
}

// Vercel runs this file as the /api/contact endpoint. The logic lives in lib/ so the local server shares it.
import { createContactApi } from "../lib/api.mjs";

export default createContactApi();

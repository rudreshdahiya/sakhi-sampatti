import { MOBILE_RE } from "@/app/lib/sample";

const KINDS = new Set(["call", "whatsapp", "remind", "advisor", "private", "kyc"]);

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const mobile = String(body?.mobile ?? "").replace(/\D/g, "");
  if (!MOBILE_RE.test(mobile)) return Response.json({ error: "mobile" }, { status: 400 });
  if (body?.consent !== true) return Response.json({ error: "consent" }, { status: 400 });
  if (!KINDS.has(String(body?.kind))) return Response.json({ error: "kind" }, { status: 400 });
  // Prototype: nothing is stored or sent. Production: CRM lead + consent record + WhatsApp opt-in.
  return Response.json({ stored: false, prototype: true });
}

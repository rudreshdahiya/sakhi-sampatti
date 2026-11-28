import { DEMO_OTP, MOBILE_RE, PAN_RE, asGoal, makeToken, maskMobile } from "@/app/lib/sample";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const pan = String(body?.pan ?? "").trim().toUpperCase();
  const mobile = String(body?.mobile ?? "").replace(/\D/g, "");
  if (!PAN_RE.test(pan)) return Response.json({ error: "pan" }, { status: 400 });
  if (!MOBILE_RE.test(mobile)) return Response.json({ error: "mobile" }, { status: 400 });
  if (body?.consent !== true) return Response.json({ error: "consent" }, { status: 400 });
  // Production: send a real OTP through the registrar or account aggregator. Never return it.
  return Response.json({ token: makeToken(pan, mobile, asGoal(body?.goal)), masked: maskMobile(mobile), demoOtp: DEMO_OTP });
}

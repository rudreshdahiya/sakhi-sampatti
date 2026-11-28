import type { Lang } from "@/app/lib/copy";
import { DEMO_OTP, readToken, sampleReport } from "@/app/lib/sample";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const session = readToken(String(body?.token ?? ""));
  if (!session) return Response.json({ error: "token" }, { status: 400 });
  if (Date.now() > session.exp) return Response.json({ error: "expired" }, { status: 410 });
  if (String(body?.otp ?? "") !== DEMO_OTP) return Response.json({ error: "otp" }, { status: 401 });
  const lang: Lang = body?.lang === "hi" ? "hi" : "en";
  return Response.json({ pan: session.pan, report: sampleReport(session.pan, lang, session.goal), sample: true });
}

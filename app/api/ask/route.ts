// Prototype: accepts a typed question or the fact that a voice note was recorded. Nothing is stored or sent.
// Production: route to a human queue (and, later, a vetted-FAQ assistant; PRD § 5.8) with recorded consent.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const kind = String(body?.kind ?? "");
  if (kind !== "text" && kind !== "voice") return Response.json({ error: "kind" }, { status: 400 });
  if (kind === "text" && !String(body?.text ?? "").trim()) return Response.json({ error: "empty" }, { status: 400 });
  return Response.json({ stored: false, prototype: true });
}

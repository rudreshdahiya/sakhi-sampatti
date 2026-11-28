import { CHAT_MODEL, sarvam, systemPrompt } from "@/app/lib/sarvam";
import { asLang } from "@/app/lib/sample";

type Msg = { role: "user" | "assistant"; content: string };

// Answers her question with Sarvam. Nothing is stored; only the last few turns are sent.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const lang = asLang(body?.lang);
  const raw: unknown[] = Array.isArray(body?.messages) ? body.messages : [];
  const messages: Msg[] = raw
    .map((m) => m as Partial<Msg>)
    .filter((m): m is Msg => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim() !== "")
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }))
    .slice(-6);
  if (messages.at(-1)?.role !== "user") return Response.json({ error: "empty" }, { status: 400 });

  const client = sarvam();
  if (!client) return Response.json({ error: "not_configured" }, { status: 503 });

  try {
    const res = await client.chat.completions({
      model: CHAT_MODEL,
      messages: [{ role: "system", content: systemPrompt(lang) }, ...messages],
      max_tokens: 220,
      temperature: 0.4,
    });
    const reply = res.choices[0]?.message?.content?.trim();
    if (!reply) return Response.json({ error: "no_reply" }, { status: 502 });
    return Response.json({ reply });
  } catch {
    return Response.json({ error: "upstream" }, { status: 502 });
  }
}

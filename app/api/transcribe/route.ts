import { STT_MODEL, sarvam, sttOptions } from "@/app/lib/sarvam";
import { asLang } from "@/app/lib/sample";

// Turns her voice note into text with Sarvam Saaras. The audio is not stored.
export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof Blob) || file.size === 0) return Response.json({ error: "no_audio" }, { status: 400 });
  if (file.size > 4 * 1024 * 1024) return Response.json({ error: "too_long" }, { status: 413 });

  const client = sarvam();
  if (!client) return Response.json({ error: "not_configured" }, { status: 503 });

  try {
    const res = await client.speechToText.transcribe({ file, model: STT_MODEL, ...sttOptions(asLang(form?.get("lang"))) });
    const text = res.transcript?.trim();
    if (!text) return Response.json({ error: "no_speech" }, { status: 422 });
    return Response.json({ text });
  } catch {
    return Response.json({ error: "upstream" }, { status: 502 });
  }
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Copy, Lang } from "@/app/lib/copy";
import type { AskTab, SheetDetail } from "@/app/lib/events";
import { MicPill, Segment } from "@/app/components/ui";
import { PathCards } from "./QuickReply";
import CallbackForm from "./CallbackForm";
import Sheet from "./Sheet";

type Msg = { role: "user" | "assistant"; content: string; failed?: boolean };
const MAX_NOTE_MS = 30_000; // Sarvam's sync speech-to-text takes up to 30 seconds.

/** One host for the two sheets, opened from the bottom bar, the nav and section actions. */
export default function SheetHost({ ask, share, form, quick, shareUrl, lang }: { ask: Copy["ask"]; share: Copy["share"]; form: Copy["form"]; quick: Copy["quick"]; shareUrl: string; lang: Lang }) {
  const [open, setOpen] = useState<SheetDetail | null>(null);
  // The conversation lives here, so closing and reopening the sheet keeps it.
  const [chat, setChat] = useState<Msg[]>([]);
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    const on = (e: Event) => setOpen((e as CustomEvent<SheetDetail>).detail);
    window.addEventListener("sakhi:sheet", on);
    return () => window.removeEventListener("sakhi:sheet", on);
  }, []);

  if (!open) return null;
  if (open.name === "paths") {
    return (
      <Sheet title={quick.q} closeLabel={ask.close} onClose={close}>
        <PathCards t={quick} onPick={close} compact />
      </Sheet>
    );
  }
  if (open.name === "share") {
    return (
      <Sheet title={share.title} closeLabel={share.close} onClose={close}>
        <ShareBody t={share} url={shareUrl} />
      </Sheet>
    );
  }
  return (
    <Sheet title={ask.title} closeLabel={ask.close} onClose={close}>
      <AskBody t={ask} form={form} lang={lang} chat={chat} setChat={setChat} start={open.tab ?? "type"} kind={open.kind ?? "call"} />
    </Sheet>
  );
}

function AskBody({ t, form, lang, chat, setChat, start, kind }: {
  t: Copy["ask"]; form: Copy["form"]; lang: Lang; chat: Msg[]; setChat: React.Dispatch<React.SetStateAction<Msg[]>>;
  start: AskTab; kind: "call" | "remind" | "advisor" | "private";
}) {
  // Chat and voice share one composer now, so an old "voice" link opens the chat.
  const [tab, setTab] = useState<"type" | "call">(start === "call" ? "call" : "type");
  const [busy, setBusy] = useState(false);

  async function ask(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const next: Msg[] = [...chat.filter((m) => !m.failed), { role: "user", content: q }];
    setChat(next);
    setBusy(true);
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ lang, messages: next.map(({ role, content }) => ({ role, content })) }),
    }).catch(() => null);
    const data = res?.ok ? await res.json().catch(() => null) : null;
    setChat([...next, data?.reply ? { role: "assistant", content: data.reply } : { role: "assistant", content: t.chatError, failed: true }]);
    setBusy(false);
  }

  return (
    <div className="ask">
      <Segment label={t.title} value={tab} onChange={setTab} items={[["type", t.tabs.type], ["call", t.tabs.call]]} />
      {tab === "type" && <ChatPanel t={t} lang={lang} chat={chat} busy={busy} onAsk={ask} />}
      {tab === "call" && <CallbackForm t={form} kind={kind} slots={t.slots} slotsLabel={t.slotsLabel} />}
      <section className="faq" aria-labelledby="faq-head">
        <h3 id="faq-head" className="faq__head">{t.faqLabel}</h3>
        {t.faqs.map(([q, a]) => (
          <details className="faq__item" key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <p className="faq__flag">{t.faqFlag}</p>
      </section>
    </div>
  );
}

type Voice = "idle" | "rec" | "working" | "heard" | "error" | "unsupported";

/**
 * One composer, like WhatsApp: with nothing typed, the mic shows (tap to talk, or hold and slide left
 * to cancel); once there is text, Send shows. A voice note becomes editable text first, so she can
 * fix what was heard before asking. Up to 30 seconds; the audio is not kept.
 */
function ChatPanel({ t, lang, chat, busy, onAsk }: { t: Copy["ask"]; lang: Lang; chat: Msg[]; busy: boolean; onAsk: (q: string) => void }) {
  const [draft, setDraft] = useState("");
  const [voice, setVoice] = useState<Voice>("idle");
  const [pill, setPill] = useState(0); // remounting the pill resets it when the 30-second limit stops a note
  const log = useRef<HTMLOListElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const rec = useRef<MediaRecorder | null>(null);
  const keep = useRef(true);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [chat.length, busy]);

  useEffect(() => () => {
    window.clearTimeout(timer.current);
    keep.current = false;
    if (rec.current?.state === "recording") rec.current.stop();
  }, []);

  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    if (!draft.trim() || busy) return;
    onAsk(draft);
    setDraft("");
    setVoice("idle");
  }

  async function transcribe(blob: Blob) {
    setVoice("working");
    const body = new FormData();
    body.set("file", blob, `note.${blob.type.includes("mp4") ? "mp4" : blob.type.includes("ogg") ? "ogg" : "webm"}`);
    body.set("lang", lang);
    const res = await fetch("/api/transcribe", { method: "POST", body }).catch(() => null);
    const data = res?.ok ? await res.json().catch(() => null) : null;
    if (data?.text) {
      setDraft(data.text);
      setVoice("heard");
      requestAnimationFrame(() => input.current?.focus());
    } else {
      setVoice("error");
    }
  }

  async function startNote() {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") return setVoice("unsupported");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      keep.current = true;
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = () => {
        window.clearTimeout(timer.current);
        stream.getTracks().forEach((tr) => tr.stop());
        if (keep.current && chunks.length) transcribe(new Blob(chunks, { type: r.mimeType }));
        else setVoice("idle");
      };
      rec.current = r;
      r.start();
      setVoice("rec");
      timer.current = window.setTimeout(() => {
        if (r.state === "recording") r.stop();
        setPill((k) => k + 1);
      }, MAX_NOTE_MS);
    } catch {
      setVoice("unsupported");
    }
  }

  function stopNote(reason: string, ms: number) {
    const r = rec.current;
    if (!r || r.state !== "recording") return;
    // Released, tapped or keyed: send it to be heard. Slid away, escaped or too short: drop it.
    keep.current = (reason === "release" || reason === "tap" || reason === "key") && ms > 600;
    r.stop();
  }

  const status =
    voice === "rec" ? t.voiceLimit :
    voice === "working" ? t.voiceWorking :
    voice === "heard" ? t.voiceReady :
    voice === "error" ? t.voiceError :
    voice === "unsupported" ? t.voiceUnsupported : "";

  return (
    <div className="askchat" data-event="ask-chat">
      <ol className="askchat__log" ref={log} aria-live="polite">
        <li className="askchat__msg askchat__msg--them">{t.chatHello}</li>
        {chat.map((m, i) => (
          <li key={i} className={`askchat__msg askchat__msg--${m.role === "user" ? "me" : "them"}${m.failed ? " askchat__msg--failed" : ""}`}>{m.content}</li>
        ))}
        {busy && (
          <li className="askchat__msg askchat__msg--them askchat__msg--wait">
            <span className="dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="sr-only">{t.chatThinking}</span>
          </li>
        )}
      </ol>
      {chat.length === 0 && !busy && (
        <div className="starters" role="group" aria-label={t.typeLabel}>
          {t.starters.map((q) => (
            <button key={q} type="button" className="chip starters__chip" onClick={() => onAsk(q)} data-event="chat-starter">{q}</button>
          ))}
        </div>
      )}
      <form className="composer" onSubmit={submit} data-voice={voice}>
        <label className="sr-only" htmlFor="chat-q">{t.typeLabel}</label>
        <textarea
          id="chat-q"
          ref={input}
          className="composer__input"
          rows={1}
          maxLength={1000}
          value={draft}
          placeholder={voice === "rec" ? "" : t.typeLabel}
          disabled={voice === "rec" || voice === "working"}
          onChange={(e) => {
            setDraft(e.target.value);
            if (voice !== "idle") setVoice("idle");
          }}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) submit(e); }}
        />
        {draft.trim() ? (
          <button className="composer__send" type="submit" disabled={busy} aria-label={t.typeSend} data-event="chat-send">
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
          </button>
        ) : (
          <span className="composer__mic" data-event="chat-voice">
            <MicPill
              key={pill}
              ariaLabel={t.voiceStart}
              disabled={busy || voice === "working" || voice === "unsupported"}
              onStart={() => { startNote(); }}
              onStop={({ reason, duration }) => {
                if (reason === "mic-denied") {
                  keep.current = false;
                  setVoice("unsupported");
                }
                stopNote(reason, duration);
              }}
            />
          </span>
        )}
      </form>
      <p className={`askchat__note${voice === "error" || voice === "unsupported" ? " askchat__note--warn" : ""}`} aria-live="polite">{status || t.chatNote}</p>
    </div>
  );
}

function ShareBody({ t, url }: { t: Copy["share"]; url: string }) {
  const [note, setNote] = useState("");
  const text = [t.lead, ...t.rows.map(([q, a]) => `${q} ${a}`)].join("\n");
  const wa = `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`;
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";

  async function nativeShare() {
    try {
      await navigator.share({ text, url });
    } catch {
      /* she closed the sheet */
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setNote(t.copied);
    } catch {}
  }

  return (
    <div className="sharebody">
      <p className="sharebody__lead">{t.lead}</p>
      <dl className="sharebody__rows">
        {t.rows.map(([q, a]) => (
          <div key={q}><dt>{q}</dt><dd>{a}</dd></div>
        ))}
      </dl>
      <div className="sharebody__actions">
        {canShare && <button className="btn" type="button" onClick={nativeShare} data-event="share-native">{t.send}</button>}
        <a className={canShare ? "btn btn--quiet" : "btn"} href={wa} target="_blank" rel="noopener" data-event="share-whatsapp">{t.whatsapp}</a>
        <button className="btn btn--quiet" type="button" onClick={copy} data-event="share-copy">{t.copy}</button>
      </div>
      <p className="callback__msg" aria-live="polite">{note}</p>
    </div>
  );
}

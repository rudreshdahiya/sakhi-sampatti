"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SECTIONS, fmt, type Copy, type Lang, type Section } from "@/app/lib/copy";
import { readSection, saveSection, subscribeSection, type AskTab, type SheetDetail } from "@/app/lib/events";
import { useRouter } from "next/navigation";
import { readIntent } from "@/app/lib/intent";
import { MicPill } from "@/app/components/ui";
import { PathCards } from "./QuickReply";
import { COMMUNITY } from "@/app/lib/community";
import Community from "@/app/components/Community";
import CallbackForm from "./CallbackForm";
import Sheet from "./Sheet";

type Kind = "call" | "remind" | "advisor" | "private";
type Msg = { role: "user" | "assistant"; content: string; failed?: boolean; note?: string } | { role: "card"; kind: Kind };
const MAX_NOTE_MS = 30_000; // Sarvam's sync speech-to-text takes up to 30 seconds.

type Props = {
  ask: Copy["ask"]; share: Copy["share"]; form: Copy["form"]; quick: Copy["quick"]; v3: Copy["v3"];
  shareUrl: string; lang: Lang;
};

/** One host for the sheets: Ask (the one conversation), My path, Share. */
export default function SheetHost({ ask, share, form, quick, v3, shareUrl, lang }: Props) {
  const [open, setOpen] = useState<SheetDetail | null>(null);
  // The conversation lives here, so closing and reopening the sheet keeps it.
  const [chat, setChat] = useState<Msg[]>([]);
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<SheetDetail>).detail;
      // A call request from a section drops the call card into the conversation.
      if (d.name === "ask" && d.tab === "call") {
        const kind = d.kind ?? "call";
        setChat((c) => (c.some((m) => m.role === "card") ? c : [...c, { role: "card", kind }]));
      }
      setOpen(d);
    };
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
  if (open.name === "community") {
    return (
      <Sheet title={COMMUNITY[lang].title} closeLabel={ask.close} onClose={close}>
        <Community lang={lang} onShare={() => setOpen({ name: "share" })} />
      </Sheet>
    );
  }
  if (open.name === "share") {
    return (
      <Sheet title={v3.share.title} closeLabel={share.close} onClose={close}>
        <ShareBody t={share} v={v3.share} url={shareUrl} />
      </Sheet>
    );
  }
  return (
    <Sheet title={v3.s1.ask} closeLabel={ask.close} onClose={close}>
      <AskBody t={ask} v={v3} quick={quick} form={form} lang={lang} chat={chat} setChat={setChat} start={open.tab ?? "type"} onClose={close} />
    </Sheet>
  );
}

type Voice = "idle" | "rec" | "working" | "heard" | "demo" | "unsupported";

/**
 * Ask: one conversation for typing, speaking and "talk to a person". With nothing typed the mic
 * shows; once there is text, Send. Whatever she says or types is first read for where she wants to
 * go ("Bas boliye"); if it names a path, the sheet takes her there. Otherwise it is a question.
 */
function AskBody({ t, v, quick, form, lang, chat, setChat, start, onClose }: {
  t: Copy["ask"]; v: Copy["v3"]; quick: Copy["quick"]; form: Copy["form"]; lang: Lang;
  chat: Msg[]; setChat: React.Dispatch<React.SetStateAction<Msg[]>>; start: AskTab; onClose: () => void;
}) {
  const router = useRouter();
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [voice, setVoice] = useState<Voice>("idle");
  const [pill, setPill] = useState(0);
  const [bigRec, setBigRec] = useState(false); // recording started from the big "tap and speak" button
  const started = useRef(0);
  const voiceMode = start === "voice";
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

  function go(section: Section, to: Lang | null) {
    window.setTimeout(() => {
      onClose();
      saveSection(section, "top");
      if (to && to !== lang) router.push(`/?lang=${to}`);
    }, 1100);
  }

  async function handle(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    setDraft("");
    setVoice("idle");
    const intent = readIntent(q);
    if (intent.section) {
      const where = quick.chips[SECTIONS.indexOf(intent.section)];
      setChat((c) => [...c, { role: "user", content: q }, { role: "assistant", content: fmt(v.voice.routed, where) }]);
      go(intent.section, intent.lang);
      return;
    }
    const history = chat.filter((m): m is Extract<Msg, { role: "user" | "assistant" }> => m.role !== "card" && !m.failed);
    const next = [...history, { role: "user" as const, content: q }];
    setChat((c) => [...c, { role: "user", content: q }]);
    setBusy(true);
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ lang, messages: next.map(({ role, content }) => ({ role, content })) }),
    }).catch(() => null);
    const data = res?.ok ? await res.json().catch(() => null) : null;
    // No model in the prototype? The vetted sample answers still work, labelled as samples.
    const faq = t.faqs.find(([fq]) => fq === q);
    const reply: Msg = data?.reply
      ? { role: "assistant", content: data.reply }
      : faq
        ? { role: "assistant", content: faq[1], note: v.ask.offline }
        : { role: "assistant", content: t.chatError, failed: true };
    setChat((c) => [...c, reply]);
    setBusy(false);
  }

  function talk() {
    setChat((c) => (c.some((m) => m.role === "card") ? c : [...c, { role: "user", content: v.ask.talk }, { role: "card", kind: "call" }]));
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
      setVoice("demo");
    }
  }

  async function startNote() {
    if (rec.current?.state === "recording") return;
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
        setBigRec(false);
      };
      rec.current = r;
      r.start();
      started.current = Date.now();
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
    keep.current = (reason === "release" || reason === "tap" || reason === "key") && ms > 600;
    r.stop();
  }

  /** The big button: tap to start, tap again to stop. */
  function bigMic() {
    if (voice === "rec") return stopNote("tap", Date.now() - started.current);
    setBigRec(true);
    startNote();
  }

  const status =
    voice === "rec" ? t.voiceLimit :
    voice === "working" ? t.voiceWorking :
    voice === "heard" ? t.voiceReady :
    voice === "demo" ? v.voice.demo :
    voice === "unsupported" ? t.voiceUnsupported : "";
  const empty = chat.length === 0;

  return (
    <div className="askchat" data-event="ask-chat">
      {(voiceMode || voice === "demo") && empty && (
        <div className="speak">
          <p className="speak__sub">{v.voice.sub}</p>
          {voice !== "unsupported" && (
            <button
              type="button"
              className={`bigmic${voice === "rec" ? " bigmic--rec" : ""}`}
              onClick={bigMic}
              disabled={voice === "working" || busy}
              aria-pressed={voice === "rec"}
              data-event="voice-bigmic"
            >
              <span className="bigmic__icon" aria-hidden="true">
                {voice === "rec" ? (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="7" width="10" height="10" rx="2" /></svg>
                ) : (
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
                )}
              </span>
              <span className="bigmic__label">{voice === "rec" ? v.voice.tapToStop : voice === "working" ? t.voiceWorking : v.voice.tapToSpeak}</span>
            </button>
          )}
          <p className="speak__try">{v.voice.tryLabel}</p>
          <div className="starters">
            {v.voice.tries.map((q) => (
              <button key={q} type="button" className="chip starters__chip" onClick={() => handle(q)} data-event="voice-try">“{q}”</button>
            ))}
          </div>
          <button type="button" className="speak__or" onClick={() => input.current?.focus()} data-event="voice-or-type">{v.voice.orType}</button>
        </div>
      )}
      <ol className="askchat__log" ref={log} aria-live="polite">
        <li className="askchat__msg askchat__msg--them">{t.chatHello}</li>
        {chat.map((m, i) =>
          m.role === "card" ? null : (
            <li key={i} className={`askchat__msg askchat__msg--${m.role === "user" ? "me" : "them"}${m.failed ? " askchat__msg--failed" : ""}`}>
              {m.content}
              {m.note && <small className="askchat__note">{m.note}</small>}
            </li>
          ),
        )}
        {busy && (
          <li className="askchat__msg askchat__msg--them askchat__msg--wait">
            <span className="dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="sr-only">{t.chatThinking}</span>
          </li>
        )}
      </ol>
      {chat.map((m, i) =>
        m.role === "card" ? (
          <section key={i} className="askchat__card" aria-label={v.ask.talkHead}>
            <p className="askchat__cardhead">{v.ask.talkHead}</p>
            <CallbackForm t={form} kind={m.kind} slots={t.slots} slotsLabel={t.slotsLabel} />
          </section>
        ) : null,
      )}
      {empty && !busy && !voiceMode && (
        <div className="starters" role="group" aria-label={t.typeLabel}>
          {t.faqs.map(([q]) => (
            <button key={q} type="button" className="chip starters__chip" onClick={() => handle(q)} data-event="chat-starter">{q}</button>
          ))}
          <button type="button" className="chip starters__chip starters__chip--person" onClick={talk} data-event="chat-person">{v.ask.talk}</button>
        </div>
      )}
      <form className="composer" onSubmit={(e) => { e.preventDefault(); handle(draft); }} data-voice={voice}>
        <label className="sr-only" htmlFor="chat-q">{t.typeLabel}</label>
        <textarea
          id="chat-q"
          ref={input}
          data-autofocus={!voiceMode || undefined}
          enterKeyHint="send"
          className="composer__input"
          rows={1}
          maxLength={1000}
          value={draft}
          placeholder={voice === "rec" ? "" : v.voice.placeholder}
          disabled={voice === "rec" || voice === "working"}
          onChange={(e) => {
            setDraft(e.target.value);
            if (voice !== "idle" && voice !== "demo") setVoice("idle");
          }}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handle(draft); } }}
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
              disabled={busy || voice === "working" || voice === "unsupported" || bigRec}
              onStart={() => { startNote(); }}
              onStop={({ reason, duration }) => {
                if (reason === "mic-denied") {
                  keep.current = false;
                  setVoice("demo");
                }
                stopNote(reason, duration);
              }}
            />
          </span>
        )}
      </form>
      <p className={`askchat__note${voice === "unsupported" ? " askchat__note--warn" : ""}`} aria-live="polite">{status || t.chatNote}</p>
    </div>
  );
}

/** Share: one message she can edit, written for where she is, and one way to send it. */
function ShareBody({ t, v, url }: { t: Copy["share"]; v: Copy["v3"]["share"]; url: string }) {
  const section = useSyncExternalStore(subscribeSection, readSection, () => null);
  const [text, setText] = useState(() => v[section ?? "home"]);
  const [note, setNote] = useState("");
  const full = `${text}\n${url}`;
  const wa = `https://wa.me/?text=${encodeURIComponent(full)}`;
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";

  async function nativeShare() {
    try {
      await navigator.share({ text, url });
    } catch {
      /* she closed the share sheet */
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(full);
      setNote(t.copied);
    } catch {}
  }

  return (
    <div className="sharebody">
      <label className="field">
        <span>{v.lead}</span>
        <textarea className="input input--area sharebody__msg" rows={4} value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <div className="sharebody__actions">
        <a className="btn" href={wa} target="_blank" rel="noopener" data-event="share-whatsapp">{t.whatsapp}</a>
        {canShare && <button className="btn btn--quiet" type="button" onClick={nativeShare} data-event="share-native">{t.send}</button>}
        <button className="btn btn--quiet" type="button" onClick={copy} data-event="share-copy">{t.copy}</button>
      </div>
      <p className="callback__msg" aria-live="polite">{note}</p>
    </div>
  );
}

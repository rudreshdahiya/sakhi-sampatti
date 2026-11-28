"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Copy } from "@/app/lib/copy";
import type { AskTab, SheetDetail } from "@/app/lib/events";
import CallbackForm from "./CallbackForm";
import Sheet from "./Sheet";

/** One host for the two sheets, opened from the bottom bar, the nav and section actions. */
export default function SheetHost({ ask, share, form, shareUrl }: { ask: Copy["ask"]; share: Copy["share"]; form: Copy["form"]; shareUrl: string }) {
  const [open, setOpen] = useState<SheetDetail | null>(null);
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    const on = (e: Event) => setOpen((e as CustomEvent<SheetDetail>).detail);
    window.addEventListener("sakhi:sheet", on);
    return () => window.removeEventListener("sakhi:sheet", on);
  }, []);

  if (!open) return null;
  if (open.name === "share") {
    return (
      <Sheet title={share.title} closeLabel={share.close} onClose={close}>
        <ShareBody t={share} url={shareUrl} />
      </Sheet>
    );
  }
  return (
    <Sheet title={ask.title} closeLabel={ask.close} onClose={close}>
      <AskBody t={ask} form={form} start={open.tab ?? "type"} kind={open.kind ?? "call"} />
    </Sheet>
  );
}

function AskBody({ t, form, start, kind }: { t: Copy["ask"]; form: Copy["form"]; start: AskTab; kind: "call" | "remind" | "advisor" }) {
  const [tab, setTab] = useState<AskTab>(start);
  const tabs: [AskTab, string][] = [["type", t.tabs.type], ["voice", t.tabs.voice], ["call", t.tabs.call]];
  return (
    <div className="ask">
      <div className="seg seg--full" role="radiogroup" aria-label={t.title}>
        {tabs.map(([k, label]) => (
          <span key={k}>
            <input type="radio" name="ask-tab" id={`ask-${k}`} checked={tab === k} onChange={() => setTab(k)} />
            <label htmlFor={`ask-${k}`}>{label}</label>
          </span>
        ))}
      </div>
      {tab === "type" && <TypePanel t={t} />}
      {tab === "voice" && <VoicePanel t={t} />}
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

function TypePanel({ t }: { t: Copy["ask"] }) {
  const [msg, setMsg] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = String(new FormData(e.currentTarget).get("q") ?? "").trim();
    if (!text) return;
    const res = await fetch("/api/ask", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind: "text", text }) }).catch(() => null);
    setMsg(res?.ok ? t.sent : "");
  }
  return (
    <form className="ask__panel" onSubmit={onSubmit} data-event="ask-type">
      <label className="field">
        <span>{t.typeLabel}</span>
        <textarea name="q" rows={3} className="input input--area" />
      </label>
      <button className="btn" type="submit">{t.typeSend}</button>
      <p className="callback__msg" aria-live="polite">{msg}</p>
    </form>
  );
}

/** Records in the browser only. Nothing leaves the phone in this prototype, and the page says so. */
function VoicePanel({ t }: { t: Copy["ask"] }) {
  const [state, setState] = useState<"idle" | "rec" | "ready" | "sent" | "unsupported">("idle");
  const [url, setUrl] = useState<string | null>(null);
  const rec = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);

  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  async function start() {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") return setState("unsupported");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(stream);
      chunks.current = [];
      r.ondataavailable = (e) => chunks.current.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        setUrl(URL.createObjectURL(new Blob(chunks.current, { type: r.mimeType })));
        setState("ready");
      };
      rec.current = r;
      r.start();
      setState("rec");
    } catch {
      setState("unsupported");
    }
  }

  async function send() {
    await fetch("/api/ask", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind: "voice" }) }).catch(() => null);
    setState("sent");
  }

  return (
    <div className="ask__panel" data-event="ask-voice">
      {state === "unsupported" ? (
        <p>{t.voiceUnsupported}</p>
      ) : state === "rec" ? (
        <button className="btn" type="button" onClick={() => rec.current?.stop()}>{t.voiceStop}</button>
      ) : (
        <button className="btn btn--quiet" type="button" onClick={start}>{t.voiceStart}</button>
      )}
      {url && (state === "ready" || state === "sent") && (
        <>
          <p>{t.voiceReady}</p>
          <audio controls src={url} />
          <button className="btn" type="button" onClick={send}>{t.voiceSend}</button>
        </>
      )}
      <p className="callback__msg" aria-live="polite">{state === "sent" ? t.sent : ""}</p>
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

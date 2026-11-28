"use client";

import { useEffect, useId, useState } from "react";
import type { Copy } from "@/app/lib/copy";

type Kind = "call" | "whatsapp" | "remind" | "private";
const MOBILE_RE = /^[6-9][0-9]{9}$/;
const LANGS = ["English", "हिन्दी", "मराठी", "ગુજરાતી", "বাংলা", "தமிழ்", "తెలుగు", "ಕನ್ನಡ", "മലയാളം", "ଓଡ଼ିଆ"];

export default function CallbackForm({ t, fixedKind, compact }: { t: Copy["help"]; fixedKind?: Kind; compact?: boolean }) {
  const id = useId();
  const [kind, setKind] = useState<Kind>(fixedKind ?? "call");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ text: string; field?: "mobile" | "consent" } | null>(null);

  useEffect(() => {
    if (fixedKind) return;
    const on = (e: Event) => setKind((e as CustomEvent<Kind>).detail);
    window.addEventListener("sakhi:kind", on);
    return () => window.removeEventListener("sakhi:kind", on);
  }, [fixedKind]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const mobile = String(f.get("mobile") ?? "").replace(/\D/g, "");
    const consent = f.get("consent") === "on";
    if (!MOBILE_RE.test(mobile)) return fail("mobile", t.mobileError);
    if (!consent) return fail("consent", t.consentError);
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/callback", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: f.get("name"), mobile, language: f.get("language"), kind, consent }),
      });
      setMsg({ text: res.ok ? t.done : t.network });
    } catch {
      setMsg({ text: t.network });
    } finally {
      setBusy(false);
    }
  }

  function fail(field: "mobile" | "consent", text: string) {
    setMsg({ text, field });
    requestAnimationFrame(() => document.getElementById(`${id}-${field}`)?.focus());
  }

  const kinds: [Kind, string][] = [
    ["call", t.call],
    ["whatsapp", t.whatsapp],
    ["remind", t.remind],
  ];

  return (
    <form className={compact ? "callback callback--compact" : "callback"} onSubmit={onSubmit} noValidate data-event={`callback-${kind}`}>
      {!fixedKind && (
        <fieldset className="field">
          <legend className="visually-hidden">{t.kind}</legend>
          <div className="seg seg--stack">
            {kinds.map(([k, label]) => (
              <span key={k}>
                <input type="radio" name="kind" id={`${id}-k-${k}`} value={k} checked={kind === k} onChange={() => setKind(k)} />
                <label htmlFor={`${id}-k-${k}`}>{label}</label>
              </span>
            ))}
          </div>
        </fieldset>
      )}
      <div className="callback__fields">
        <div className="field">
          <label htmlFor={`${id}-name`}>{t.name}</label>
          <input id={`${id}-name`} name="name" autoComplete="given-name" className="input" />
        </div>
        <div className="field">
          <label htmlFor={`${id}-mobile`}>{t.mobile}</label>
          <input
            id={`${id}-mobile`}
            name="mobile"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={10}
            className="input"
            aria-invalid={msg?.field === "mobile" || undefined}
            aria-describedby={msg?.field === "mobile" ? `${id}-msg` : undefined}
          />
        </div>
        {!compact && (
          <div className="field">
            <label htmlFor={`${id}-language`}>{t.language}</label>
            <select id={`${id}-language`} name="language" className="input">
              {LANGS.map((l) => <option key={l}>{l}</option>)}
            </select>
          </div>
        )}
      </div>
      <label className="tick">
        <input
          id={`${id}-consent`}
          name="consent"
          type="checkbox"
          aria-invalid={msg?.field === "consent" || undefined}
          aria-describedby={msg?.field === "consent" ? `${id}-msg` : undefined}
        />
        <span>{t.consent}</span>
      </label>
      <button className="btn" type="submit" disabled={busy} aria-busy={busy || undefined}>
        {busy ? t.sending : fixedKind === "private" ? t.private : t.submit}
      </button>
      <p className="callback__msg" id={`${id}-msg`} aria-live="polite">{msg?.text}</p>
    </form>
  );
}

"use client";

import { useId, useState } from "react";
import type { Copy } from "@/app/lib/copy";

type Kind = "call" | "remind" | "advisor" | "private";
const MOBILE_RE = /^[6-9][0-9]{9}$/;

/**
 * A consented call request. With `slots`, she picks a time first (the Ask sheet); without, it is
 * the short private-call form (S4). Posts to a prototype endpoint that stores nothing, and says so.
 */
export default function CallbackForm({
  t,
  kind,
  slots,
  slotsLabel,
}: {
  t: Copy["form"];
  kind: Kind;
  slots?: string[];
  slotsLabel?: string;
}) {
  const id = useId();
  const [slot, setSlot] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ text: string; field?: "mobile" | "consent" | "slot" } | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const mobile = String(f.get("mobile") ?? "").replace(/\D/g, "");
    const consent = f.get("consent") === "on";
    if (slots && !slot) return fail("slot", t.slotError);
    if (!MOBILE_RE.test(mobile)) return fail("mobile", t.mobileError);
    if (!consent) return fail("consent", t.consentError);
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/callback", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: f.get("name"), mobile, kind, slot, consent }),
      });
      setMsg({ text: res.ok ? t.done : t.network });
    } catch {
      setMsg({ text: t.network });
    } finally {
      setBusy(false);
    }
  }

  function fail(field: "mobile" | "consent" | "slot", text: string) {
    setMsg({ text, field });
    requestAnimationFrame(() => document.getElementById(`${id}-${field}`)?.focus());
  }

  return (
    <form className="callback" onSubmit={onSubmit} noValidate data-event={`callback-${kind}`}>
      {slots && (
        <fieldset className="field" id={`${id}-slot`} tabIndex={-1}>
          <legend>{slotsLabel}</legend>
          <div className="chips">
            {slots.map((s, i) => (
              <span key={s}>
                <input type="radio" name="slot" id={`${id}-s${i}`} value={s} checked={slot === s} onChange={() => setSlot(s)} />
                <label className="chip" htmlFor={`${id}-s${i}`}>{s}</label>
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
        {busy ? t.sending : kind === "private" ? t.private : t.submit}
      </button>
      <p className="callback__msg" id={`${id}-msg`} aria-live="polite">{msg?.text}</p>
    </form>
  );
}

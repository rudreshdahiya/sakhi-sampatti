"use client";

import { useId, useRef, useState } from "react";
import type { Copy } from "@/app/lib/copy";
import { SendWithUndo, Tick } from "@/app/components/ui";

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

  const formRef = useRef<HTMLFormElement>(null);
  const [consent, setConsent] = useState(false);

  // Runs before the send starts; an error stops it and says what to fix.
  function check() {
    const f = new FormData(formRef.current!);
    const mobile = String(f.get("mobile") ?? "").replace(/\D/g, "");
    if (slots && !slot) return fail("slot", t.slotError);
    if (!MOBILE_RE.test(mobile)) return fail("mobile", t.mobileError);
    if (!consent) return fail("consent", t.consentError);
    setMsg(null);
    return true;
  }

  // After the undo window: the request goes.
  async function send() {
    const f = new FormData(formRef.current!);
    const mobile = String(f.get("mobile") ?? "").replace(/\D/g, "");
    setBusy(true);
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

  function fail(field: "mobile" | "consent" | "slot", text: string): false {
    setMsg({ text, field });
    requestAnimationFrame(() => {
      const el = document.getElementById(`${id}-${field}`);
      ((field === "consent" ? el?.querySelector("button") : null) ?? el)?.focus();
    });
    return false;
  }

  return (
    <form className="callback" ref={formRef} onSubmit={(e) => e.preventDefault()} noValidate data-event={`callback-${kind}`}>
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
      <Tick id={`${id}-consent`} label={t.consent} checked={consent} onChange={setConsent} />
      <SendWithUndo
        label={kind === "private" ? t.private : t.submit}
        doneLabel={t.requested}
        undoLabel={t.undo}
        check={check}
        onCommit={send}
        disabled={busy}
      />
      <p className="callback__msg" id={`${id}-msg`} aria-live="polite">{msg?.text}</p>
    </form>
  );
}

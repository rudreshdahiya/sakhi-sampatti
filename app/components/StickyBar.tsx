"use client";

import { useEffect, useState } from "react";
import type { Copy } from "@/app/lib/copy";

/**
 * Phones only (hidden from 60rem up). The action follows the section she is in, and
 * "Call or WhatsApp" opens the help form as a bottom sheet (#help is a :target sheet in CSS),
 * so both links work without JavaScript too.
 */
export default function StickyBar({ t, shareUrl, shareText }: { t: Copy["bar"]; shareUrl: string; shareText: string }) {
  const [inTrust, setInTrust] = useState(false);
  const [typing, setTyping] = useState(false);

  // While she is in a form, the keyboard is up and the bar would cover the form's own button: step aside.
  useEffect(() => {
    const isField = (t: EventTarget | null) => t instanceof HTMLElement && t.closest("form") !== null;
    const on = (e: FocusEvent) => setTyping(isField(e.target));
    const off = (e: FocusEvent) => { if (!isField(e.relatedTarget)) setTyping(false); };
    document.addEventListener("focusin", on);
    document.addEventListener("focusout", off);
    return () => { document.removeEventListener("focusin", on); document.removeEventListener("focusout", off); };
  }, []);

  useEffect(() => {
    const el = document.getElementById("trust");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInTrust(e.isIntersecting), { rootMargin: "-30% 0px -30% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const wa = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;

  return (
    <nav className="bar" aria-label="Quick actions" hidden={typing || undefined}>
      {inTrust ? (
        <a className="btn bar__main" href={wa} target="_blank" rel="noopener" data-event="bar-share">{t.share}</a>
      ) : (
        <a className="btn bar__main" href="#check" data-event="bar-check">{t.check}</a>
      )}
      <a className="btn btn--quiet bar__talk" href="#help" data-event="bar-talk">{t.talk}</a>
    </nav>
  );
}

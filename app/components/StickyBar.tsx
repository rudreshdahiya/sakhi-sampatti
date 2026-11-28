"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { Copy, Section } from "@/app/lib/copy";
import { openSheet, readSection, subscribeSection } from "@/app/lib/events";

const HREF: Record<Section, string> = { watch: "#watch-actions", check: "#check", talk: "#talk", private: "#private" };

/**
 * Phones only, in the thumb zone: Ask | her section's action | Share. Appears once the hero's main
 * button has scrolled out of view, so it never covers the hero. The middle action follows her
 * quick-reply choice (remembered), defaulting to "See my funds". Steps aside while she is in a form.
 */
export default function StickyBar({ t }: { t: Copy["bar"] }) {
  const [past, setPast] = useState(false);
  const [typing, setTyping] = useState(false);
  const section: Section = useSyncExternalStore(subscribeSection, () => readSection() ?? "check", () => "check");

  useEffect(() => {
    const btn = document.querySelector(".hero__actions .btn--primary");
    const io = btn && new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 0));
    if (btn && io) io.observe(btn);

    const inForm = (el: EventTarget | null) => el instanceof HTMLElement && el.closest("form") !== null && el.closest(".sheet") === null;
    const on = (e: FocusEvent) => setTyping(inForm(e.target));
    const off = (e: FocusEvent) => { if (!inForm(e.relatedTarget)) setTyping(false); };
    document.addEventListener("focusin", on);
    document.addEventListener("focusout", off);
    return () => {
      io?.disconnect();
      document.removeEventListener("focusin", on);
      document.removeEventListener("focusout", off);
    };
  }, []);

  function primary(e: React.MouseEvent) {
    if (section === "talk") {
      e.preventDefault();
      openSheet({ name: "ask", tab: "call", kind: "advisor" });
    }
  }

  return (
    <nav className={past ? "bar is-past" : "bar"} aria-label="Quick actions" hidden={typing || undefined}>
      <button type="button" className="btn btn--quiet" onClick={() => openSheet({ name: "ask" })} data-event="bar-ask">{t.ask}</button>
      <a className="btn bar__main" href={HREF[section]} onClick={primary} data-event={`bar-${section}`}>{t.primary[section]}</a>
      <button type="button" className="btn btn--quiet" onClick={() => openSheet({ name: "share" })} aria-label={t.share} data-event="bar-share">{t.shareShort}</button>
    </nav>
  );
}

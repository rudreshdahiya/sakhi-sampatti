"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { Copy, Section } from "@/app/lib/copy";
import { openSheet, readSection, subscribeSection } from "@/app/lib/events";

const HREF: Record<Section, string> = { watch: "#watch-actions", check: "#check", talk: "#talk", private: "#private" };

/**
 * Phones only, always in the thumb zone from the first screen: Ask | her section's action | Share.
 * It carries the page's main action on phones (the hero's own button is hidden there), so it never
 * waits for a scroll. The middle action follows her quick-reply choice (remembered), defaulting to
 * "Where do I start?", which takes her to the picker. Steps aside while she is typing in a form on the page.
 */
export default function StickyBar({ t }: { t: Copy["bar"] }) {
  const [typing, setTyping] = useState(false);
  const section: Section | null = useSyncExternalStore(subscribeSection, readSection, () => null);

  useEffect(() => {
    const inForm = (el: EventTarget | null) => el instanceof HTMLElement && el.closest("form") !== null && el.closest(".sheet") === null;
    const on = (e: FocusEvent) => setTyping(inForm(e.target));
    const off = (e: FocusEvent) => { if (!inForm(e.relatedTarget)) setTyping(false); };
    document.addEventListener("focusin", on);
    document.addEventListener("focusout", off);
    return () => {
      document.removeEventListener("focusin", on);
      document.removeEventListener("focusout", off);
    };
  }, []);

  function primary(e: React.MouseEvent) {
    if (section === "talk" || section === "private") {
      e.preventDefault();
      openSheet({ name: "ask", tab: "call", kind: section === "talk" ? "advisor" : "private" });
    }
  }

  return (
    <nav className="bar" aria-label="Quick actions" hidden={typing || undefined}>
      <button type="button" className="btn btn--quiet" onClick={() => openSheet({ name: "ask" })} data-event="bar-ask">{t.ask}</button>
      <a className="btn bar__main" href={section ? HREF[section] : "#where"} onClick={primary} data-event={`bar-${section ?? "start"}`}>{section ? t.primary[section] : t.start}</a>
      <button type="button" className="btn btn--quiet" onClick={() => openSheet({ name: "share" })} aria-label={t.share} data-event="bar-share">{t.shareShort}</button>
    </nav>
  );
}

"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { Copy } from "@/app/lib/copy";
import { openSheet, readSection, saveSection, subscribeSection } from "@/app/lib/events";

const I = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

/**
 * Phones only: the one place to move around. Four equal tabs, always in thumb reach.
 * Story: back to the chat and the picker. My path: switch paths in a sheet. Ask: the chat (and a call).
 * Share: send it to someone she trusts. Each section's own next step lives in the section, not here.
 * Steps aside while she types in a form on the page, so it never covers the keyboard.
 */
export default function TabBar({ t }: { t: Copy["bar"] }) {
  const [typing, setTyping] = useState(false);
  const section = useSyncExternalStore(subscribeSection, readSection, () => null);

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

  return (
    <nav className="tabbar" aria-label="Quick actions" hidden={typing || undefined}>
      <button type="button" className="tabbar__tab" aria-current={!section ? "page" : undefined} onClick={() => saveSection(null, "top")} data-event="tab-story">
        <svg {...I} aria-hidden="true"><path d="M4 5h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" /><path d="M6 9h8M6 12h5" /></svg>
        <span>{t.story}</span>
      </button>
      <button type="button" className="tabbar__tab" aria-current={section ? "page" : undefined} onClick={() => openSheet({ name: "paths" })} data-event="tab-paths">
        <svg {...I} aria-hidden="true"><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M8.5 6H14a3 3 0 0 1 0 6h-4a3 3 0 0 0 0 6h5.5" /></svg>
        <span>{t.paths}</span>
      </button>
      <button type="button" className="tabbar__tab" onClick={() => openSheet({ name: "ask" })} data-event="tab-ask">
        <svg {...I} aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17h.01" /></svg>
        <span>{t.ask}</span>
      </button>
      <button type="button" className="tabbar__tab" onClick={() => openSheet({ name: "share" })} aria-label={t.share} data-event="tab-share">
        <svg {...I} aria-hidden="true"><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="M8.3 10.8l7.4-4.3M8.3 13.2l7.4 4.3" /></svg>
        <span>{t.shareShort}</span>
      </button>
    </nav>
  );
}

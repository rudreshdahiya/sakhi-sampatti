"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { Copy } from "@/app/lib/copy";
import { openSheet, readSection, saveSection, subscribeSection } from "@/app/lib/events";

const I = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

/**
 * Phones only: the one place to move around. Four equal tabs, always in thumb reach.
 * Home: back to the promise and the picker. My path: switch paths in a sheet. Ask (raised, centre of
 * attention): the one conversation, typed or spoken. Share: send it to someone she trusts.
 * Share: send it to someone she trusts. Each section's own next step lives in the section, not here.
 * Steps aside while she types in a form on the page, so it never covers the keyboard.
 */
export default function TabBar({ t, v, community }: { t: Copy["bar"]; v: Copy["v3"]["bar"]; community: string }) {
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
        <svg {...I} aria-hidden="true"><path d="M3 11l9-7 9 7" /><path d="M5 10v10h5v-6h4v6h5V10" /></svg>
        <span>{v.home}</span>
      </button>
      <button type="button" className="tabbar__tab" aria-current={section ? "page" : undefined} onClick={() => openSheet({ name: "paths" })} data-event="tab-paths">
        <svg {...I} aria-hidden="true"><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M8.5 6H14a3 3 0 0 1 0 6h-4a3 3 0 0 0 0 6h5.5" /></svg>
        <span>{t.paths}</span>
      </button>
      <button type="button" className="tabbar__tab tabbar__tab--ask" onClick={() => openSheet({ name: "ask", tab: "voice" })} data-event="tab-ask">
        <svg {...I} aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
        <span>{v.ask}</span>
      </button>
      <button type="button" className="tabbar__tab" onClick={() => openSheet({ name: "community" })} data-event="tab-community">
        <svg {...I} aria-hidden="true"><circle cx="9" cy="8" r="3" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0" /><circle cx="17" cy="9" r="2.4" /><path d="M15.5 14.2A4.5 4.5 0 0 1 21 18.5" /></svg>
        <span>{community}</span>
      </button>
    </nav>
  );
}

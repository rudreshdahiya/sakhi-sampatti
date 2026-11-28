"use client";

import { useEffect, useSyncExternalStore } from "react";
import { SECTIONS, type Copy } from "@/app/lib/copy";
import { readSection, saveSection, sectionForHref, subscribeSection } from "@/app/lib/events";

/**
 * "Where are you with your money?" Four story cards: a ring that says how she'll take it in
 * (watch, check, talk, private), her own words, and what she'll get. A tap scrolls to that
 * section and is remembered, so the bottom bar offers that section's action.
 * With scripting, only the chosen section is shown (nothing until she picks); without it, all four show.
 */
export default function QuickReply({ t }: { t: Copy["quick"] }) {
  const chosen = useSyncExternalStore(subscribeSection, readSection, () => null);

  // Links from anywhere (hero button, bottom bar) choose their section before the browser scrolls to it.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href^='#']");
      const s = sectionForHref(a?.getAttribute("href") ?? null);
      if (s) saveSection(s);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <div className="quick">
      <p className="quick__q" id="quick-q">{t.q}</p>
      <div className="stories" role="group" aria-labelledby="quick-q">
        {SECTIONS.map((s, i) => (
          <a key={s} className="story" href={`#${s}`} aria-current={chosen === s ? "true" : undefined} data-event={`quick-${s}`}>
            <span className="story__ring" aria-hidden="true"><span className="story__mode">{t.modes[i]}</span></span>
            <span className="story__text">
              <span className="story__say">{t.chips[i]}</span>
              <span className="story__get">{t.previews[i]}</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import { SECTIONS, type Copy, type Section } from "@/app/lib/copy";
import { readSection, saveSection, subscribeSection } from "@/app/lib/events";

/** "Where are you with your money?" Four reply chips. A tap scrolls to that section and is remembered. */
export default function QuickReply({ t }: { t: Copy["quick"] }) {
  const chosen = useSyncExternalStore(subscribeSection, readSection, () => null);

  function pick(s: Section) {
    saveSection(s);
  }

  return (
    <div className="quick">
      <p className="quick__q" id="quick-q">{t.q}</p>
      <div className="quick__chips" role="group" aria-labelledby="quick-q">
        {SECTIONS.map((s, i) => (
          <a key={s} className="chip chip--reply" href={`#${s}`} aria-current={chosen === s ? "true" : undefined} onClick={() => pick(s)} data-event={`quick-${s}`}>
            {t.chips[i]}
          </a>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import { SECTIONS, type Copy, type Section } from "@/app/lib/copy";
import { openSheet, readSection, saveSection, subscribeSection } from "@/app/lib/events";

/** One line icon per path, same size and stroke, so the four cards read as a set. */
export function PathIcon({ s }: { s: Section }) {
  const common = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (s === "watch") return <svg {...common} aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M10 8.5v7l6-3.5z" /></svg>;
  if (s === "check") return <svg {...common} aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2M8.5 11.5l1.8 1.8 3.2-3.6" /></svg>;
  if (s === "talk") return <svg {...common} aria-hidden="true"><path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" /><path d="M17 9h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-3-3h-4" /></svg>;
  return <svg {...common} aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></svg>;
}

/** The four path cards: her words, and what she will get. Used on the page and in the Paths sheet. */
export function PathCards({ t, onPick, compact }: { t: Copy["quick"]; onPick?: () => void; compact?: boolean }) {
  const chosen = useSyncExternalStore(subscribeSection, readSection, () => null);
  return (
    <div className={`stories${compact ? " stories--compact" : ""}`} role="group" aria-labelledby="quick-q">
      {SECTIONS.map((s, i) => (
        <a
          key={s}
          className="story"
          href={`#${s}`}
          aria-current={chosen === s ? "true" : undefined}
          data-event={`quick-${s}`}
          onClick={(e) => {
            e.preventDefault();
            onPick?.();
            saveSection(s, "top");
          }}
        >
          <span className="story__icon"><PathIcon s={s} /></span>
          <span className="story__text">
            <span className="story__say">{t.chips[i]}</span>
            <span className="story__get">{t.previews[i]}</span>
          </span>
          <svg className="story__go" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
        </a>
      ))}
    </div>
  );
}

/**
 * "Where are you with your money?" Without scripting the cards are plain links to the four sections,
 * which all show. With it, a tap folds the story away and her section fills the screen.
 */
export default function QuickReply({ t }: { t: Copy["quick"] }) {
  return (
    <div className="quick">
      <h2 className="quick__q" id="quick-q">{t.q}</h2>
      <PathCards t={t} />
    </div>
  );
}

/**
 * Shown once she has a path: where she is, and one tap back. On desktop the four paths sit in a row
 * so she can hop between them; on phones it is her path and "Change" (the Paths tab does the rest).
 */
export function PathBar({ t }: { t: Copy["quick"] }) {
  const chosen = useSyncExternalStore(subscribeSection, readSection, () => null);
  if (!chosen) return null;
  const i = SECTIONS.indexOf(chosen);
  return (
    <nav className="pathbar" aria-label={t.all}>
      <div className="container pathbar__inner">
        <button type="button" className="pathbar__back" onClick={() => saveSection(null, "where")} data-event="path-back">
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
          <span className="pathbar__backtext">{t.all}</span>
        </button>
        <p className="pathbar__you">
          <span className="pathbar__label">{t.you}:</span> <span className="pathbar__say">{t.chips[i]}</span>
        </p>
        <button type="button" className="btn btn--quiet btn--small pathbar__change" onClick={() => openSheet({ name: "paths" })} data-event="path-change">{t.change}</button>
        <div className="pathbar__tabs" role="list">
          {SECTIONS.map((s, j) => (
            <a
              key={s}
              role="listitem"
              href={`#${s}`}
              className="pathbar__tab"
              aria-current={s === chosen ? "page" : undefined}
              onClick={(e) => {
                e.preventDefault();
                saveSection(s, "top");
              }}
            >
              <PathIcon s={s} />
              <span>{t.chips[j]}</span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

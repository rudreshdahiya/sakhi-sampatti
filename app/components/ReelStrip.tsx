"use client";

import { useRef, useState } from "react";
import type { Copy } from "@/app/lib/copy";

/**
 * Reels the way she already watches them: one at a time, swipe up for the next, inside a fixed frame
 * so the page itself does not move. Nothing autoplays; a tap plays. The videos are not recorded yet,
 * so a tap says so plainly instead of playing a stand-in.
 */
export default function ReelStrip({ t }: { t: Copy["s1"] }) {
  const frame = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [note, setNote] = useState<number | null>(null);

  function onScroll() {
    const el = frame.current;
    if (!el) return;
    setAt(Math.round(el.scrollTop / el.clientHeight));
  }
  function go(i: number) {
    const el = frame.current;
    if (el) el.scrollTo({ top: i * el.clientHeight, behavior: "smooth" });
  }

  return (
    <section className="reels" aria-roledescription="carousel" aria-label={t.reelsLabel}>
      <p className="reels__label">{t.reelsLabel}</p>
      <div className="reels__stage">
        <div className="reels__frame" ref={frame} onScroll={onScroll} tabIndex={0}>
          {t.reels.map((r, i) => (
            <article className="reel" key={r.title} aria-roledescription="slide" aria-label={`${i + 1} / ${t.reels.length}`}>
              <p className="reel__len">{r.len}</p>
              <h3 className="reel__title">{r.title}</h3>
              <p className="reel__note" role="status">{note === i ? t.reelNote : ""}</p>
              <button type="button" className="reel__play" onClick={() => setNote(i)} data-event={`reel-${i + 1}`}>
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                {t.play}
              </button>
            </article>
          ))}
        </div>
        <div className="reels__dots" role="group" aria-label={t.reelsLabel}>
          {t.reels.map((r, i) => (
            <button key={r.title} type="button" className="reels__dot" aria-label={r.title} aria-current={i === at ? "true" : undefined} onClick={() => go(i)} />
          ))}
        </div>
      </div>
      <p className="reels__hint" aria-hidden={at === t.reels.length - 1 || undefined}>
        {at < t.reels.length - 1 ? t.reelHint : " "}
      </p>
    </section>
  );
}

"use client";

import { useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { Copy } from "@/app/lib/copy";

/**
 * 9:16 poster cards, 82% wide so the next one peeks. Nothing autoplays; a tap plays.
 * The videos are not recorded yet, so a tap says so plainly instead of playing a stand-in.
 */
export default function ReelStrip({ t }: { t: Copy["s1"] }) {
  const [emblaRef] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });
  const [note, setNote] = useState<number | null>(null);

  return (
    <section className="reels" aria-roledescription="carousel" aria-label={t.reelsLabel}>
      <p className="reels__label">{t.reelsLabel}</p>
      <div className="reels__viewport" ref={emblaRef}>
        <div className="reels__container">
          {t.reels.map((r, i) => (
            <article className="reel" key={r.title} aria-roledescription="slide">
              <h4 className="reel__title">{r.title}</h4>
              <p className="reel__len">{r.len}</p>
              <button type="button" className="reel__play" onClick={() => setNote(i)} data-event={`reel-${i + 1}`}>
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                {t.play}
              </button>
              <p className="reel__note" role="status">{note === i ? t.reelNote : ""}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { fmt, type Copy } from "@/app/lib/copy";

type Compare = Copy["s3"]["compare"];

/**
 * Mutual fund vs PMS vs AIF. On phones, swipe cards; from 60rem all three sit side by side (no carousel).
 * As swipe cards: Each card is ~82% of the viewport so the next one
 * peeks in from the right (she can see there is more). Without JavaScript the row scrolls natively.
 */
// The four rows that decide fit; withdrawing and fees live in the full comparison an advisor walks through.
const KEY_ROWS = [0, 1, 2, 5];

export default function CompareCards({ t, start = 0 }: { t: Compare; start?: number }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: false, startIndex: start, containScroll: "trimSnaps", breakpoints: { "(min-width: 60rem)": { active: false } } });
  const [index, setIndex] = useState(start);
  const [canPrev, setCanPrev] = useState(start > 0);
  const [canNext, setCanNext] = useState(start < t.cards.length - 1);

  const sync = useCallback(() => {
    if (!emblaApi) return;
    setIndex(emblaApi.selectedScrollSnap());
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", sync).on("reInit", sync);
    return () => { emblaApi.off("select", sync).off("reInit", sync); };
  }, [emblaApi, sync]);

  return (
    <section className="compare" aria-roledescription="carousel" aria-label={t.label}>
      <div className="compare__top">
        <p className="compare__label">{t.label}</p>
        <div className="compare__nav">
          <button type="button" className="compare__btn" onClick={() => emblaApi?.scrollPrev()} disabled={!canPrev} aria-label={t.prev}><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg></button>
          <p className="compare__count num" aria-live="polite">{fmt(t.counter, String(index + 1), String(t.cards.length))}</p>
          <button type="button" className="compare__btn" onClick={() => emblaApi?.scrollNext()} disabled={!canNext} aria-label={t.next}><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg></button>
        </div>
      </div>
      <div className="compare__viewport" ref={emblaRef}>
        <div className="compare__container">
          {t.cards.map((c, i) => (
            <article className="compare__slide" key={c.name} aria-roledescription="slide" aria-label={fmt(t.counter, String(i + 1), String(t.cards.length))} data-active={i === start || undefined}>
              <h4 className="compare__name">{c.name}</h4>
              <dl className="compare__rows">
                {KEY_ROWS.filter((j) => j < t.rows.length).map((j) => (
                  <div key={t.rows[j]}>
                    <dt>{t.rows[j]}</dt>
                    <dd>{c.values[j]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
      <p className="compare__note">{t.note}</p>
    </section>
  );
}

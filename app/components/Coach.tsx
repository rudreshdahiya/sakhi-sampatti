"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { fmt, type Lang } from "@/app/lib/copy";
import { COACH, COACH_TARGETS } from "@/app/lib/coach";

const KEY = "sakhi-coach";
const GAP = 12;
type Box = { top: number; left: number; width: number; height: number };

function visible(sel: string): HTMLElement | null {
  for (const el of document.querySelectorAll<HTMLElement>(sel)) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden") return el;
  }
  return null;
}

const seen = () => { try { return localStorage.getItem(KEY) === "done"; } catch { return true; } };
const markSeen = () => { try { localStorage.setItem(KEY, "done"); } catch {} };

/** First visit only: a short tour of up to seven things, most important first. Skippable, replayable. */
export default function Coach({ lang }: { lang: Lang }) {
  const t = COACH[lang];
  const [steps, setSteps] = useState<number[] | null>(null);
  const [i, setI] = useState(0);
  const [box, setBox] = useState<Box | null>(null);
  const next = useRef<HTMLButtonElement>(null);

  const begin = useCallback(() => {
    const list = COACH_TARGETS.map((sel, k) => (visible(sel) ? k : -1)).filter((k) => k >= 0);
    if (!list.length) return;
    setI(0);
    setBox(null);
    setSteps(list);
  }, []);

  // Start once the page has settled and nothing else (language prompt, a sheet) is asking for attention.
  useEffect(() => {
    if (seen() || new URLSearchParams(location.search).get("coach") === "0") return;
    let waited = 0;
    const id = window.setInterval(() => {
      waited += 400;
      const busy = document.querySelector(".langprompt, .sheet") !== null;
      if (waited >= 1600 && !busy) {
        window.clearInterval(id);
        begin();
      }
    }, 400);
    return () => window.clearInterval(id);
  }, [begin]);

  useEffect(() => {
    const replay = () => begin();
    window.addEventListener("sakhi:coach", replay);
    return () => window.removeEventListener("sakhi:coach", replay);
  }, [begin]);

  const finish = useCallback(() => {
    markSeen();
    setSteps(null);
    setBox(null);
  }, []);

  // Bring the step's target into view, then keep the spotlight on it as the page moves.
  const step = steps?.[i];
  useEffect(() => {
    if (step === undefined) return;
    const el = visible(COACH_TARGETS[step]);
    if (!el) return;
    const fixed = getComputedStyle(el.closest(".tabbar, .nav") ?? el).position === "fixed" || el.closest(".tabbar") !== null;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fixed) el.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
    let raf = 0;
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const top = Math.max(r.top, 8), bottom = Math.min(r.bottom, innerHeight - 8);
        setBox({ top, left: r.left, width: r.width, height: Math.max(bottom - top, 24) });
      });
    };
    const settle = window.setTimeout(measure, calm || fixed ? 30 : 420);
    addEventListener("scroll", measure, { passive: true });
    addEventListener("resize", measure);
    return () => {
      window.clearTimeout(settle);
      cancelAnimationFrame(raf);
      removeEventListener("scroll", measure);
      removeEventListener("resize", measure);
    };
  }, [step]);

  useEffect(() => {
    if (!box) return;
    next.current?.focus({ preventScroll: true });
  }, [box, i]);

  useEffect(() => {
    if (!steps) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") finish(); };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [steps, finish]);

  if (!steps || step === undefined) return null;
  const last = i === steps.length - 1;
  const [title, body] = t.steps[step];

  // Card goes on the roomier side of the target; if neither side has room, it sits at the bottom.
  let place: React.CSSProperties = { bottom: 16 };
  if (box) {
    const vw = innerWidth, vh = innerHeight, w = Math.min(340, vw - 32);
    const left = Math.min(Math.max(box.left + box.width / 2 - w / 2, 16), vw - w - 16);
    const below = vh - (box.top + box.height), above = box.top;
    if (below >= 190 && below >= above) place = { top: box.top + box.height + GAP, left, width: w };
    else if (above >= 190) place = { bottom: vh - box.top + GAP, left, width: w };
    else place = { bottom: 16, left, width: w };
  }

  return (
    <div className="coach" role="dialog" aria-modal="true" aria-label={t.label} aria-describedby="coach-body">
      <div className="coach__veil" aria-hidden="true" />
      {box && (
        <div
          className="coach__spot"
          aria-hidden="true"
          style={{ transform: `translate(${box.left - 6}px, ${box.top - 6}px)`, width: box.width + 12, height: box.height + 12 }}
        />
      )}
      <div className="coach__card" style={place} data-ready={box ? "" : undefined}>
        <p className="coach__count">{fmt(t.count, String(i + 1), String(steps.length))}</p>
        <h2 className="coach__title">{title}</h2>
        <p className="coach__body" id="coach-body" aria-live="polite">{body}</p>
        <div className="coach__actions">
          {!last && <button type="button" className="coach__skip" onClick={finish} data-event="coach-skip">{t.skip}</button>}
          <button
            type="button"
            className="btn coach__next"
            ref={next}
            onClick={() => (last ? finish() : setI((k) => k + 1))}
            data-event={last ? "coach-done" : "coach-next"}
          >
            {last ? t.done : t.next}
          </button>
        </div>
      </div>
    </div>
  );
}

/** In the settings menu: run the tour again. */
export function CoachReplay({ lang }: { lang: Lang }) {
  return (
    <button
      type="button"
      className="settings__replay"
      onClick={(e) => {
        (e.currentTarget.closest("details") as HTMLDetailsElement | null)?.removeAttribute("open");
        window.dispatchEvent(new Event("sakhi:coach"));
      }}
      data-event="coach-replay"
    >
      {COACH[lang].replay}
    </button>
  );
}

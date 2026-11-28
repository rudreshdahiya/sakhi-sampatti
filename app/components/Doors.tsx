"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { lens, lensLabels, type Copy, type Lang } from "@/app/lib/copy";
import type { Report } from "@/app/lib/sample";
import CallbackForm from "./CallbackForm";
import CompareCards from "./CompareCards";
import PortfolioCheck from "./PortfolioCheck";

const noop = () => () => {};

export type Kind = "call" | "whatsapp" | "remind";

/** Opens the help form (a bottom sheet on phones) with the right option chosen. */
export function askFor(kind: Kind) {
  window.dispatchEvent(new CustomEvent("sakhi:kind", { detail: kind }));
}

export default function Doors({
  t,
  help,
  check,
  compare,
  lang,
  shareUrl,
  sample,
  why,
}: {
  t: Copy["doors"];
  help: Copy["help"];
  check: Copy["check"];
  compare: Copy["compare"];
  lang: Lang;
  shareUrl: string;
  sample: Report;
  why: boolean;
}) {
  const [active, setActive] = useState(0);
  // False on the server and in the first paint, so every panel shows when scripting is off.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // The bottom bar's door sheet picks a door from anywhere on the page.
  useEffect(() => {
    const on = (e: Event) => setActive((e as CustomEvent<number>).detail);
    window.addEventListener("sakhi:door", on);
    return () => window.removeEventListener("sakhi:door", on);
  }, []);

  function onKey(e: React.KeyboardEvent, i: number) {
    const n = t.tabs.length;
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  const panel = (i: number) => ({
    role: "tabpanel" as const,
    id: `door-panel-${i}`,
    "aria-labelledby": `door-tab-${i}`,
    hidden: mounted ? active !== i : undefined,
    className: "door",
  });

  return (
    <div className="doors">
      <div className="doors__tabs" role="tablist" aria-label={t.tabsLabel} aria-orientation="vertical">
        {t.tabs.map((label, i) => (
          <button
            key={label}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`door-tab-${i}`}
            aria-controls={`door-panel-${i}`}
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            data-event={`door-${i + 1}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="doors__panels">
        <section {...panel(0)}>
          <h3>{t.s1.head}</h3>
          <p className="journey__label">{t.s1.journeyLabel}</p>
          <ol className="journey">
            {t.s1.journey.map(([title, body]) => (
              <li key={title}><b>{title}</b><span>{body}</span></li>
            ))}
          </ol>
          <p className="door__proof">
            <b>{t.s1.proof}</b> <small>{t.s1.proofSource}</small>
          </p>
          <KycAsk t={t.s1} />
          <Lens on={why} i={0} />
        </section>

        <section {...panel(1)}>
          <h3>{t.s2.head}</h3>
          {/* Opens the check in place instead of sending her back up the page. */}
          {(!mounted || active === 1) && <PortfolioCheck t={check} lang={lang} shareUrl={shareUrl} sample={sample} start="form" />}
          <Lens on={why} i={1} />
        </section>

        <section {...panel(2)}>
          <h3>{t.s3.head}</h3>
          <ul className="door__points">
            {t.s3.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
          {(!mounted || active === 2) && <CompareCards t={compare} start={1} />}
          <FitCheck t={t.s3} />
          <Lens on={why} i={2} />
        </section>

        <section {...panel(3)}>
          <h3>{t.s4.head}</h3>
          <p className="door__body">{t.s4.body}</p>
          {(!mounted || active === 3) && <CompareCards t={compare} start={2} />}
          <CallbackForm t={help} fixedKind="private" compact />
          <Lens on={why} i={3} />
        </section>
      </div>
    </div>
  );
}

/** The gender lens for a door, shown with ?why=1. */
function Lens({ on, i }: { on: boolean; i: number }) {
  if (!on) return null;
  return (
    <aside className="why why--lens" lang="en" aria-label="Gender lens for this door">
      <dl className="why__grid why__grid--3">
        {lensLabels.map(([k, label]) => (
          <div key={k}><dt>{label}</dt><dd>{lens[i][k]}</dd></div>
        ))}
      </dl>
    </aside>
  );
}

function KycAsk({ t }: { t: Copy["doors"]["s1"] }) {
  const [note, setNote] = useState(false);
  return (
    <div className="door__ask">
      <a className="textlink" href="#trust" data-event="s1-check-us">{t.checkUs}</a>
      <div className="door__buttons">
        <button className="btn btn--quiet" type="button" onClick={() => setNote(true)} data-event="kyc-start">{t.kyc}</button>
        <a className="textlink" href="#help" onClick={() => askFor("remind")} data-event="remind-me">{t.remind}</a>
      </div>
      <p className="door__note" role="status">{note ? t.kycNote : ""}</p>
    </div>
  );
}

function FitCheck({ t }: { t: Copy["doors"]["s3"] }) {
  const [answers, setAnswers] = useState<(boolean | null)[]>(t.fit.map(() => null));
  const done = answers.every((a) => a !== null);
  const fits = answers.every((a) => a === true);
  return (
    <div className="fit">
      <p className="fit__label">{t.fitLabel}</p>
      {t.fit.map((q, i) => (
        <fieldset className="fit__q" key={q}>
          <legend>{q}</legend>
          <div className="seg">
            {[true, false].map((v) => (
              <span key={String(v)}>
                <input
                  type="radio"
                  name={`fit-${i}`}
                  id={`fit-${i}-${v}`}
                  checked={answers[i] === v}
                  onChange={() => setAnswers((a) => a.map((x, j) => (j === i ? v : x)))}
                />
                <label htmlFor={`fit-${i}-${v}`}>{v ? t.yes : t.no}</label>
              </span>
            ))}
          </div>
        </fieldset>
      ))}
      <p className="fit__result" role="status">{done ? (fits ? t.fitYes : t.fitNo) : ""}</p>
      <div className="door__ask">
        <a className="btn btn--quiet" href="#help" onClick={() => askFor("call")} data-event="advisor-book">{t.book}</a>
        <p className="door__note">{t.bring}</p>
      </div>
    </div>
  );
}

"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import type { Copy } from "@/app/lib/copy";
import CallbackForm from "./CallbackForm";

const noop = () => () => {};

export function askFor(kind: "call" | "remind" | "advisor" | "private") {
  window.dispatchEvent(new CustomEvent("sakhi:kind", { detail: kind }));
}

export default function Doors({ t, help }: { t: Copy["doors"]; help: Copy["help"] }) {
  const [active, setActive] = useState(0);
  // False on the server and in the first paint, so every panel shows when scripting is off.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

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
          <div className="door__grid">
            <ol className="door__steps">
              {t.s1.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
            <table className="map">
              <caption>{t.s1.mapLabel}</caption>
              <tbody>
                {t.s1.map.map(([k, v]) => (
                  <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <KycAsk t={t.s1} />
        </section>

        <section {...panel(1)}>
          <h3>{t.s2.head}</h3>
          <p>{t.s2.body}</p>
          <div className="door__ask">
            <a className="btn btn--quiet" href="#check" data-event="door-2-to-check">{t.s2.go}</a>
          </div>
        </section>

        <section {...panel(2)}>
          <h3>{t.s3.head}</h3>
          <dl className="myths">
            {t.s3.myths.map(([m, f]) => (
              <div key={m}><dt>{m}</dt><dd>{f}</dd></div>
            ))}
          </dl>
          <FitCheck t={t.s3} />
        </section>

        <section {...panel(3)}>
          <h3>{t.s4.head}</h3>
          <p>{t.s4.body}</p>
          <CallbackForm t={help} fixedKind="private" compact />
        </section>
      </div>
    </div>
  );
}

function KycAsk({ t }: { t: Copy["doors"]["s1"] }) {
  const [note, setNote] = useState(false);
  return (
    <div className="door__ask">
      <button className="btn btn--quiet" type="button" onClick={() => setNote(true)} data-event="kyc-start">{t.kyc}</button>
      <a className="textlink" href="#help" onClick={() => askFor("remind")} data-event="remind-me">{t.remind}</a>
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
        <a className="btn btn--quiet" href="#help" onClick={() => askFor("advisor")} data-event="advisor-book">{t.book}</a>
        <p className="door__note">{t.bring}</p>
      </div>
    </div>
  );
}

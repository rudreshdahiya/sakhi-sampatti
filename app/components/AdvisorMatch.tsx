"use client";

import { useState } from "react";
import { fmt, type Copy } from "@/app/lib/copy";
import { openSheet } from "@/app/lib/events";
import { Tick } from "@/app/components/ui";

const ADVISOR_LANGS = ["English", "हिंदी", "मराठी"];

/**
 * Path 3: four taps, one question a screen, then what her advisor will know before the call.
 * It replaces a comparison and a form: the advisor arrives knowing her goal, her horizon and how
 * involved she wants to be, and the brief goes to her. Nothing is sent from here; "Pick a time" opens
 * the call card.
 */
export default function AdvisorMatch({ t }: { t: Copy["v3"]["s3"] }) {
  const qs = t.qs as unknown as [string, string[]][];
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(qs.map(() => null));
  const [lang, setLang] = useState(0);
  const [woman, setWoman] = useState(false);
  const total = qs.length;
  const done = step >= total;

  function choose(i: number) {
    const next = answers.slice();
    next[step] = i;
    setAnswers(next);
    setStep(step + 1);
  }

  return (
    <section className="match" aria-labelledby="match-head">
      <div className="match__top">
        <h3 id="match-head" className="match__title">{t.title}</h3>
        <p className="match__count num" aria-live="polite">{fmt(t.step, String(Math.min(step + 1, total)), String(total))}</p>
      </div>
      <div className="match__bar" aria-hidden="true"><span style={{ "--v": Math.min(step, total) / total } as React.CSSProperties} /></div>

      {!done ? (
        <div className="match__q" key={step}>
          <p className="match__ask">{qs[step][0]}</p>
          <div className="match__opts">
            {qs[step][1].map((o, i) => (
              <button key={o} type="button" className="match__opt" aria-pressed={answers[step] === i} onClick={() => choose(i)} data-event={`match-${step}-${i}`}>
                {o}
              </button>
            ))}
          </div>
          {step > 0 && <button type="button" className="linkish match__back" onClick={() => setStep(step - 1)}>{t.back}</button>}
        </div>
      ) : (
        <div className="match__result">
          <div className="match__prefs">
            <p className="match__ask">{t.langQ}</p>
            <div className="match__opts match__opts--row">
              {ADVISOR_LANGS.map((l, i) => (
                <button key={l} type="button" className="match__opt" aria-pressed={lang === i} onClick={() => setLang(i)}>{l}</button>
              ))}
            </div>
            <span className="advisor__prefer"><Tick label={t.woman} checked={woman} onChange={setWoman} /></span>
          </div>
          <p className="match__ask">{t.result}</p>
          <ul className="match__summary">
            {qs.map(([q, opts], i) => (
              <li key={q}><span>{q}</span><b>{answers[i] !== null ? opts[answers[i] as number] : "—"}</b></li>
            ))}
            <li><span>{t.langQ}</span><b>{ADVISOR_LANGS[lang]}{woman ? ` · ${t.woman}` : ""}</b></li>
          </ul>
          <div className="actions">
            <button type="button" className="btn" onClick={() => openSheet({ name: "ask", tab: "call", kind: "advisor" })} data-event="match-pick-time">{t.pick}</button>
            <button type="button" className="btn btn--quiet" onClick={() => setStep(0)}>{t.again}</button>
          </div>
        </div>
      )}
    </section>
  );
}

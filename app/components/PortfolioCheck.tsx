"use client";

import { useId, useState } from "react";
import { fmt, type Copy, type Lang } from "@/app/lib/copy";
import type { Report } from "@/app/lib/sample";
import { openSheet } from "@/app/lib/events";
import { Tick } from "@/app/components/ui";
import OtpInput from "@/app/components/OtpInput";

type Step =
  | { name: "preview" }
  | { name: "form" }
  | { name: "otp"; token: string; masked: string; demoOtp: string }
  | { name: "report"; pan: string; report: Report }
  | { name: "open"; pan: string; report: Report };

type Field = "pan" | "mobile" | "consent" | "otp" | "form";

const PAN_RE = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const MOBILE_RE = /^[6-9][0-9]{9}$/;
const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

/**
 * The S2 check. It opens on a sample report (value before the ask, PRD principle 3);
 * the form is one tap later. `start="form"` skips the preview where she has already chosen to check.
 */
export default function PortfolioCheck({
  t,
  lang,
  shareUrl,
  sample,
  start = "preview",
}: {
  t: Copy["check"];
  lang: Lang;
  shareUrl: string;
  sample: Report;
  start?: "preview" | "form";
}) {
  const w = t.widget;
  const id = useId();
  const [step, setStep] = useState<Step>(start === "form" ? { name: "form" } : { name: "preview" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<{ field: Field; text: string } | null>(null);
  const [otp, setOtp] = useState("");

  async function post(url: string, payload: unknown) {
    const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    return { ok: res.ok, data: await res.json().catch(() => ({})) };
  }

  function fail(field: Field, text: string) {
    setError({ field, text });
    requestAnimationFrame(() => {
      const el = document.getElementById(`${id}-${field}`);
      const target = field === "consent" ? el?.querySelector("button") : el;
      if (target instanceof HTMLElement) target.focus();
    });
  }

  async function onStart(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const pan = String(f.get("pan") ?? "").trim().toUpperCase();
    const mobile = String(f.get("mobile") ?? "").replace(/\D/g, "");
    const goal = String(f.get("goal") ?? "");
    const consent = f.get("consent") === "on";
    if (!PAN_RE.test(pan)) return fail("pan", w.panError);
    if (!MOBILE_RE.test(mobile)) return fail("mobile", w.mobileError);
    if (!consent) return fail("consent", w.consentError);
    setBusy(true);
    setError(null);
    try {
      const { ok, data } = await post("/api/check/start", { pan, mobile, goal, consent });
      if (!ok) return fail(data.error === "mobile" ? "mobile" : "pan", data.error === "mobile" ? w.mobileError : data.error === "pan" ? w.panError : w.network);
      setOtp("");
      setStep({ name: "otp", token: data.token, masked: data.masked, demoOtp: data.demoOtp });
    } catch {
      fail("form", w.network);
    } finally {
      setBusy(false);
    }
  }

  // Runs from the button, or by itself once the sixth digit is in (typed, pasted or autofilled from the SMS).
  async function verify(otp: string) {
    if (step.name !== "otp" || busy) return;
    setBusy(true);
    setError(null);
    try {
      const { ok, data } = await post("/api/check/verify", { token: step.token, otp, lang });
      if (!ok) return fail("otp", data.error === "expired" ? w.otpExpired : data.error === "otp" ? w.otpError : w.network);
      setStep({ name: "report", pan: data.pan, report: data.report });
    } catch {
      fail("otp", w.network);
    } finally {
      setBusy(false);
    }
  }

  function onVerify(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    verify(otp);
  }

  function toForm() {
    setError(null);
    setStep({ name: "form" });
    requestAnimationFrame(() => document.getElementById(`${id}-pan`)?.focus());
  }

  const invalid = (f: Field) => (error?.field === f ? true : undefined);
  const describedBy = (f: Field) => (error?.field === f ? `${id}-error` : undefined);

  return (
    <div className="check" aria-live="polite" data-event="check-widget">
      {step.name === "preview" && (
        <div className="preview">
          <p className="preview__label">{t.preview}</p>
          <dl className="report__facts">
            <div><dt>{t.report.funds}</dt><dd className="num">{sample.funds}</dd></div>
            <div><dt>{t.report.places}</dt><dd>{sample.places}</dd></div>
            <div><dt>{t.report.value}</dt><dd className="num">{inr.format(sample.value)}</dd></div>
          </dl>
          <h3 className="report__lead">{sample.lead.title}</h3>
          {sample.overlap && <Overlap rows={sample.overlap} caption={sample.lead.title} />}
          <div className="locked">
            <p className="locked__head">{fmt(t.report.locked, String(sample.others.length))}</p>
            <ul className="locked__list">
              {sample.others.map((o) => (
                <li key={o.title}>
                  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
                  <span>{o.title}</span>
                </li>
              ))}
            </ul>
          </div>
          <button className="btn" type="button" onClick={toForm} data-event="check-open-form">{t.cta}</button>
        </div>
      )}

      {step.name === "form" && (
        <form className="check__form" onSubmit={onStart} noValidate>
          <h3>{w.title}</h3>
          <div className="field">
            <label htmlFor={`${id}-pan`}>{w.pan}</label>
            <input
              id={`${id}-pan`}
              name="pan"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={10}
              placeholder="ABCDE1234F"
              aria-invalid={invalid("pan")}
              aria-describedby={describedBy("pan") ?? `${id}-pan-hint`}
              className="input input--caps"
            />
            <small id={`${id}-pan-hint`}>{w.panHint}</small>
          </div>
          <div className="field">
            <label htmlFor={`${id}-mobile`}>{w.mobile}</label>
            <input
              id={`${id}-mobile`}
              name="mobile"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              aria-invalid={invalid("mobile")}
              aria-describedby={describedBy("mobile")}
              className="input"
            />
          </div>
          <div className="field">
            <label htmlFor={`${id}-goal`}>{w.goal}</label>
            <select id={`${id}-goal`} name="goal" className="input" defaultValue="">
              {w.goals.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
            </select>
          </div>
          <Tick id={`${id}-consent`} name="consent" label={w.consent} />
          <p className="check__error" id={`${id}-error`}>{error?.text}</p>
          <button className="btn" type="submit" aria-busy={busy || undefined} disabled={busy} data-event="otp-request">
            {busy ? w.sending : w.send}
          </button>
          <p className="check__demo">{w.demo}</p>
        </form>
      )}

      {step.name === "otp" && (
        <form className="check__form" onSubmit={onVerify} noValidate>
          <h3>{w.title}</h3>
          <div className="field">
            <label htmlFor={`${id}-otp`}>{fmt(w.otpLabel, step.masked)}</label>
            <OtpInput
              id={`${id}-otp`}
              value={otp}
              onValueChange={(v) => {
                setOtp(v);
                if (error?.field === "otp") setError(null);
              }}
              onComplete={verify}
              disabled={busy}
              status={error?.field === "otp" ? "error" : "idle"}
              message={error?.field === "otp" ? error.text : busy ? w.verifying : ""}
              aria-describedby={`${id}-otp-demo`}
            />
            <small id={`${id}-otp-demo`}>{fmt(w.otpDemo, step.demoOtp)}</small>
          </div>
          <div className="check__row">
            <button className="btn" type="submit" aria-busy={busy || undefined} disabled={busy || otp.length < 6} data-event="otp-consent">
              {busy ? w.verifying : w.verify}
            </button>
            <button className="btn btn--quiet" type="button" onClick={toForm}>{w.change}</button>
          </div>
        </form>
      )}

      {(step.name === "report" || step.name === "open") && (
        <ReportView
          t={t.report}
          pan={step.pan}
          report={step.report}
          opened={step.name === "open"}
          onOpen={() => setStep({ name: "open", pan: step.pan, report: step.report })}
          onReset={toForm}
          shareUrl={shareUrl}
        />
      )}
    </div>
  );
}

function Overlap({ rows, caption }: { rows: { fund: string; shared: number }[]; caption: string }) {
  return (
    <table className="overlap">
      <caption className="visually-hidden">{caption}</caption>
      <tbody>
        {rows.map((o) => (
          <tr key={o.fund}>
            <th scope="row">{o.fund}</th>
            <td><span className="overlap__bar" style={{ "--v": o.shared / 100 } as React.CSSProperties} aria-hidden="true" /></td>
            <td className="num">{o.shared}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ReportView({
  t,
  pan,
  report,
  opened,
  onOpen,
  onReset,
  shareUrl,
}: {
  t: Copy["check"]["report"];
  pan: string;
  report: Report;
  opened: boolean;
  onOpen: () => void;
  onReset: () => void;
  shareUrl: string;
}) {
  const summary = [report.lead.title + ".", ...report.others.map((o) => `${o.title}: ${o.body}`)].join("\n");
  const wa = `https://wa.me/?text=${encodeURIComponent(summary + "\n\n" + shareUrl)}`;
  const referral = `https://wa.me/?text=${encodeURIComponent(shareUrl + (shareUrl.includes("?") ? "&" : "?") + "from=friend")}`;

  return (
    <article className="report" aria-labelledby={`report-head-${pan}`}>
      <h3 className="report__head" id={`report-head-${pan}`}>{t.head}</h3>
      <p className="report__sample">{t.sample} ({pan})</p>
      <dl className="report__facts">
        <div><dt>{t.funds}</dt><dd className="num">{report.funds}</dd></div>
        <div><dt>{t.places}</dt><dd>{report.places}</dd></div>
        <div><dt>{t.value}</dt><dd className="num">{inr.format(report.value)}</dd></div>
      </dl>

      <h4 className="report__lead">{report.lead.title}</h4>
      <p>{report.lead.body}</p>
      {report.overlap && <Overlap rows={report.overlap} caption={report.lead.title} />}

      {report.questions && (
        <>
          <p className="report__label">{t.questions}</p>
          <ul className="report__questions">
            {report.questions.map((q) => <li key={q}>{q}</li>)}
          </ul>
        </>
      )}

      <p className="report__label">{t.foundAlso}</p>
      <ul className="report__others">
        {report.others.map((o) => (
          <li key={o.title}><b>{o.title}:</b> {o.body}</li>
        ))}
      </ul>
      {report.kind === "attention" && <p className="report__note">{t.foundNote}</p>}

      <div className="report__cost">
        <p>{fmt(t.cost, inr.format(report.value), inr.format(Math.round(report.value * 0.01)))}</p>
      </div>

      {opened ? (
        <div className="report__open" role="status">
          <p><b>{t.openHead}</b> {t.openBody}</p>
          <p className="report__note">{t.openNote}</p>
        </div>
      ) : report.kind === "attention" ? (
        <div className="check__row">
          <button className="btn" type="button" onClick={onOpen} data-event="account-open">{t.open}</button>
          <button className="btn btn--quiet" type="button" onClick={() => openSheet({ name: "ask", tab: "call", kind: "advisor" })} data-event="advisor-from-report">{t.advisor}</button>
        </div>
      ) : (
        <div className="report__open">
          <p>{t.healthyAsk}</p>
          <a className="btn btn--quiet" href={referral} target="_blank" rel="noopener" data-event="refer-s1">{t.healthyShare}</a>
        </div>
      )}

      <div className="report__links">
        <a href={wa} target="_blank" rel="noopener" data-event="share-summary">{t.share}</a>
        <button type="button" className="linkish" onClick={onReset}>{t.again}</button>
      </div>
    </article>
  );
}

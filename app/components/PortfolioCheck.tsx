"use client";

import { useId, useRef, useState } from "react";
import { fmt, type Copy, type Lang } from "@/app/lib/copy";
import type { Report } from "@/app/lib/sample";

type Step =
  | { name: "form" }
  | { name: "otp"; token: string; masked: string; demoOtp: string }
  | { name: "report"; pan: string; report: Report }
  | { name: "open"; pan: string; report: Report };

const PAN_RE = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const MOBILE_RE = /^[6-9][0-9]{9}$/;
const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export default function PortfolioCheck({ t, lang, shareUrl }: { t: Copy["check"]; lang: Lang; shareUrl: string }) {
  const w = t.widget;
  const r = t.report;
  const id = useId();
  const [step, setStep] = useState<Step>({ name: "form" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<{ field: "pan" | "mobile" | "consent" | "otp" | "form"; text: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  async function post(url: string, payload: unknown) {
    const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    return { ok: res.ok, data: await res.json().catch(() => ({})) };
  }

  async function onStart(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const pan = String(f.get("pan") ?? "").trim().toUpperCase();
    const mobile = String(f.get("mobile") ?? "").replace(/\D/g, "");
    const consent = f.get("consent") === "on";
    if (!PAN_RE.test(pan)) return fail("pan", w.panError);
    if (!MOBILE_RE.test(mobile)) return fail("mobile", w.mobileError);
    if (!consent) return fail("consent", w.consentError);
    setBusy(true);
    setError(null);
    try {
      const { ok, data } = await post("/api/check/start", { pan, mobile, consent });
      if (!ok) return fail(data.error ?? "form", data.error === "pan" ? w.panError : data.error === "mobile" ? w.mobileError : w.network);
      setStep({ name: "otp", token: data.token, masked: data.masked, demoOtp: data.demoOtp });
    } catch {
      fail("form", w.network);
    } finally {
      setBusy(false);
    }
  }

  async function onVerify(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step.name !== "otp") return;
    const otp = String(new FormData(e.currentTarget).get("otp") ?? "").replace(/\D/g, "");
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

  function fail(field: "pan" | "mobile" | "consent" | "otp" | "form", text: string) {
    setError({ field, text });
    requestAnimationFrame(() => {
      const el = document.getElementById(`${id}-${field}`);
      if (el instanceof HTMLElement) el.focus();
    });
  }

  const invalid = (f: string) => (error?.field === f ? true : undefined);
  const describedBy = (f: string) => (error?.field === f ? `${id}-error` : undefined);

  return (
    <div className="check" aria-live="polite" data-event="check-widget">
      {step.name === "form" && (
        <form ref={formRef} className="check__form" onSubmit={onStart} noValidate>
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
          <label className="tick">
            <input id={`${id}-consent`} name="consent" type="checkbox" aria-invalid={invalid("consent")} aria-describedby={describedBy("consent")} />
            <span>{w.consent}</span>
          </label>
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
            <input
              id={`${id}-otp`}
              name="otp"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              aria-invalid={invalid("otp")}
              aria-describedby={describedBy("otp") ?? `${id}-otp-demo`}
              className="input input--otp"
            />
            <small id={`${id}-otp-demo`}>{fmt(w.otpDemo, step.demoOtp)}</small>
          </div>
          <p className="check__error" id={`${id}-error`}>{error?.text}</p>
          <div className="check__row">
            <button className="btn" type="submit" aria-busy={busy || undefined} disabled={busy} data-event="otp-consent">
              {busy ? w.verifying : w.verify}
            </button>
            <button className="btn btn--quiet" type="button" onClick={() => { setError(null); setStep({ name: "form" }); }}>
              {w.change}
            </button>
          </div>
        </form>
      )}

      {(step.name === "report" || step.name === "open") && (
        <ReportView
          t={r}
          pan={step.pan}
          report={step.report}
          opened={step.name === "open"}
          onOpen={() => setStep({ name: "open", pan: step.pan, report: step.report })}
          onReset={() => setStep({ name: "form" })}
          shareUrl={shareUrl}
        />
      )}
    </div>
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
  const referral = `https://wa.me/?text=${encodeURIComponent(shareUrl + "?from=friend")}`;

  return (
    <article className="report" tabIndex={-1} aria-label={fmt(t.sample, pan)}>
      <p className="report__sample">{fmt(t.sample, pan)}</p>
      <dl className="report__facts">
        <div><dt>{t.funds}</dt><dd className="num">{report.funds}</dd></div>
        <div><dt>{t.places}</dt><dd>{report.places}</dd></div>
        <div><dt>{t.value}</dt><dd className="num">{inr.format(report.value)}</dd></div>
      </dl>

      <h3 className="report__lead">{report.lead.title}</h3>
      <p>{report.lead.body}</p>

      {report.overlap && (
        <table className="overlap">
          <caption className="visually-hidden">{report.lead.title}</caption>
          <tbody>
            {report.overlap.map((o) => (
              <tr key={o.fund}>
                <th scope="row">{o.fund}</th>
                <td>
                  <span className="overlap__bar" style={{ "--v": o.shared / 100 } as React.CSSProperties} aria-hidden="true" />
                </td>
                <td className="num">{o.shared}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {report.options && (
        <>
          <p className="report__label">{t.options}</p>
          <ul className="report__options">
            {report.options.map((o) => <li key={o}>{o}</li>)}
          </ul>
        </>
      )}

      <p className="report__label">{t.foundAlso}</p>
      <ul className="report__others">
        {report.others.map((o) => (
          <li key={o.title}><b>{o.title}</b> {o.body}</li>
        ))}
      </ul>
      {report.kind === "attention" && <p className="report__note">{t.foundNote}</p>}

      {opened ? (
        <div className="report__open" role="status">
          <p><b>{t.openHead}</b> {t.openBody}</p>
          <p className="report__note">{t.openNote}</p>
        </div>
      ) : report.kind === "attention" ? (
        <div className="check__row">
          <button className="btn" type="button" onClick={onOpen} data-event="account-open">{t.open}</button>
          <a className="btn btn--quiet" href="#help" data-event="advisor-from-report">{t.advisor}</a>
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

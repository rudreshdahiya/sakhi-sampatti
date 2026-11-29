"use client";

import { useState } from "react";
import type { Copy } from "@/app/lib/copy";
import { openSheet } from "@/app/lib/events";
import { Tick } from "@/app/components/ui";

/** S1: Start my KYC (not built here, said plainly) or Remind me (the Ask sheet's call tab). */
export function KycActions({ t }: { t: Copy["s1"] }) {
  const [note, setNote] = useState(false);
  return (
    <div className="actions" id="watch-actions">
      <button className="btn" type="button" onClick={() => setNote(true)} data-event="kyc-start">{t.kyc}</button>
      <button className="btn btn--quiet" type="button" onClick={() => openSheet({ name: "ask", tab: "call", kind: "remind" })} data-event="remind-me">{t.remind}</button>
      <p className="actions__note" role="status">{note ? t.kycNote : ""}</p>
    </div>
  );
}

/** S3: a sample advisor card. The woman-advisor preference is recorded, never promised. */
export function AdvisorCard({ t, book }: { t: Copy["s3"]["advisor"]; book: string }) {
  const [prefer, setPrefer] = useState(false);
  return (
    <div className="advisor">
      <p className="advisor__label">{t.label}</p>
      <div className="advisor__row">
        <div className="advisor__photo" data-slot="advisor" data-alt={t.photo} role="img" aria-label={t.photo}>
          {/* Stand-in until a real photo goes in this slot (an <img> here hides it) */}
          <svg className="advisor__glyph" viewBox="0 0 72 72" aria-hidden="true">
            <circle cx="36" cy="28" r="12" />
            <path d="M14 64c3-12 12-18 22-18s19 6 22 18" />
          </svg>
        </div>
        <div className="advisor__text">
          <p className="advisor__role">{t.role}</p>
          <p className="advisor__langs">{t.langs}</p>
        </div>
      </div>
      <span className="advisor__prefer" data-event="prefer-woman-advisor">
        <Tick label={t.woman} checked={prefer} onChange={setPrefer} />
      </span>
      {prefer && <p className="actions__note">{t.womanNote}</p>}
      <button className="btn" type="button" onClick={() => openSheet({ name: "ask", tab: "call", kind: "advisor" })} data-event="advisor-book">{book}</button>
    </div>
  );
}

/** S4: one quiet action; the private request opens in the sheet instead of a form on the page. */
export function PrivateAction({ label }: { label: string }) {
  return (
    <div className="actions">
      <button className="btn" type="button" onClick={() => openSheet({ name: "ask", tab: "call", kind: "private" })} data-event="private-request">{label}</button>
    </div>
  );
}

/** Opens a sheet from anywhere that renders on the server (nav buttons). */
export function SheetButton({ name, className, children }: { name: "ask" | "share" | "community"; className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => openSheet({ name })} data-event={`nav-${name}`}>
      {children}
    </button>
  );
}

"use client";

import { useState } from "react";

/** Native share sheet where the phone has one; WhatsApp link otherwise; copy as the last resort. */
export default function ShareButton({ label, text, url, copied }: { label: string; text: string; url: string; copied: string }) {
  const [note, setNote] = useState("");
  const wa = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;

  async function onClick(e: React.MouseEvent<HTMLAnchorElement>) {
    const nav: Navigator = navigator;
    if (typeof nav.share === "function") {
      e.preventDefault();
      try {
        await nav.share({ text, url });
      } catch {
        /* she closed the sheet */
      }
      return;
    }
    if (nav.clipboard && !/Android|iPhone/i.test(nav.userAgent)) {
      e.preventDefault();
      await nav.clipboard.writeText(`${text} ${url}`).catch(() => {});
      setNote(copied);
    }
  }

  return (
    <div className="share">
      <a className="btn btn--quiet" href={wa} target="_blank" rel="noopener" onClick={onClick} data-event="share-approver">
        {label}
      </a>
      <p className="share__note" aria-live="polite">{note}</p>
    </div>
  );
}

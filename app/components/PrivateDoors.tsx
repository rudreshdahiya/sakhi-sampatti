"use client";

import { useState } from "react";
import type { Copy } from "@/app/lib/copy";
import { openSheet } from "@/app/lib/events";
import { Tick } from "@/app/components/ui";

/**
 * Path 4: two doors. Existing clients sign in (PL's own client login; a placeholder here).
 * New: a light eligibility choice that never blocks ("Not sure" still gets a conversation),
 * and her privacy settings, set before anything is sent.
 */
export default function PrivateDoors({ t }: { t: Copy["v3"]["s4"] }) {
  const [elig, setElig] = useState<number | null>(null);
  const [ownNumber, setOwnNumber] = useState(true);
  const [noJoint, setNoJoint] = useState(true);
  return (
    <div className="doors">
      <section className="door" aria-labelledby="door-in">
        <h3 id="door-in" className="door__title">{t.inTitle}</h3>
        <p className="door__body">{t.inBody}</p>
        <a className="btn btn--quiet" href="#signin" data-event="private-signin">{t.inCta}</a>
        <p className="door__note">{t.signinNote}</p>
      </section>
      <section className="door door--new" aria-labelledby="door-new">
        <h3 id="door-new" className="door__title">{t.newTitle}</h3>
        <p className="door__body">{t.newBody}</p>
        <fieldset className="door__group">
          <legend className="match__ask">{t.eligQ}</legend>
          <div className="match__opts">
            {t.elig.map((o, i) => (
              <button key={o} type="button" className="match__opt" aria-pressed={elig === i} onClick={() => setElig(i)}>{o}</button>
            ))}
          </div>
          {elig === t.elig.length - 1 && <p className="door__note">{t.notSure}</p>}
        </fieldset>
        <fieldset className="door__group">
          <legend className="match__ask">{t.privacyQ}</legend>
          <Tick label={t.privacy[0]} checked={ownNumber} onChange={setOwnNumber} />
          <Tick label={t.privacy[1]} checked={noJoint} onChange={setNoJoint} />
        </fieldset>
        <button type="button" className="btn" onClick={() => openSheet({ name: "ask", tab: "call", kind: "private" })} data-event="private-request">{t.cta}</button>
      </section>
    </div>
  );
}

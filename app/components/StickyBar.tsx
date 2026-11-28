"use client";

import { useEffect, useRef, useState } from "react";
import type { Copy } from "@/app/lib/copy";

/**
 * Phones only (hidden from 60rem up), in the thumb zone. It appears once she has scrolled past
 * the hero's own buttons, so it never covers the hero chat. The main action follows the section
 * she is in; "My situation" opens the four doors as a bottom sheet; "Talk" opens the help sheet.
 * It steps aside while she is in a form, so it never sits over a form's own button.
 */
export default function StickyBar({
  t,
  sheet,
  doors,
  shareUrl,
  shareText,
}: {
  t: Copy["bar"];
  sheet: Copy["sheet"];
  doors: string[];
  shareUrl: string;
  shareText: string;
}) {
  const [past, setPast] = useState(false);
  const [inTrust, setInTrust] = useState(false);
  const [typing, setTyping] = useState(false);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLAnchorElement>(null);
  const firstDoor = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const actions = document.querySelector(".hero__actions");
    const trust = document.getElementById("trust");
    const io1 = actions && new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 0));
    const io2 = trust && new IntersectionObserver(([e]) => setInTrust(e.isIntersecting), { rootMargin: "-30% 0px -30% 0px" });
    if (actions && io1) io1.observe(actions);
    if (trust && io2) io2.observe(trust);
    const inForm = (el: EventTarget | null) => el instanceof HTMLElement && el.closest("form") !== null;
    const on = (e: FocusEvent) => setTyping(inForm(e.target));
    const off = (e: FocusEvent) => { if (!inForm(e.relatedTarget)) setTyping(false); };
    document.addEventListener("focusin", on);
    document.addEventListener("focusout", off);
    return () => {
      io1?.disconnect();
      io2?.disconnect();
      document.removeEventListener("focusin", on);
      document.removeEventListener("focusout", off);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    firstDoor.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  function pick(i: number) {
    setOpen(false);
    window.dispatchEvent(new CustomEvent("sakhi:door", { detail: i }));
    document.getElementById("doors")?.scrollIntoView({ block: "start" });
  }

  const wa = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;

  return (
    <>
      <nav className={past || open ? "bar is-past" : "bar"} aria-label="Quick actions" hidden={(typing && !open) || undefined}>
        {inTrust ? (
          <a className="btn bar__main" href={wa} target="_blank" rel="noopener" data-event="bar-share">{t.share}</a>
        ) : (
          <a className="btn bar__main" href="#check" data-event="bar-check">{t.check}</a>
        )}
        <a
          ref={trigger}
          className="btn btn--quiet"
          href="#doors"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={(e) => { e.preventDefault(); setOpen((o) => !o); }}
          data-event="bar-situation"
        >
          {t.situation}
        </a>
        <a className="btn btn--quiet" href="#help" data-event="bar-talk">{t.talk}</a>
      </nav>

      {open && (
        <>
          <button type="button" className="sheet__scrim" aria-label={sheet.close} onClick={close} />
          <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="door-sheet-title">
            <p className="sheet__title" id="door-sheet-title">{sheet.title}</p>
            <div className="sheet__doors">
              {doors.map((d, i) => (
                <button key={d} ref={i === 0 ? firstDoor : undefined} type="button" className="sheet__door" onClick={() => pick(i)} data-event={`sheet-door-${i + 1}`}>
                  {d}
                </button>
              ))}
            </div>
            <button type="button" className="linkish sheet__close" onClick={close}>{sheet.close}</button>
          </div>
        </>
      )}
    </>
  );
}

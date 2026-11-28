"use client";

import { useEffect, useRef } from "react";

/** A bottom sheet on phones, a centred panel on desktop. Focus moves in, Escape closes, focus returns. */
export default function Sheet({
  title,
  closeLabel,
  onClose,
  children,
}: {
  title: string;
  closeLabel: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    // A field marked data-autofocus wins (the Ask box, so the phone keyboard opens); else the first control.
    const first =
      panel.current?.querySelector<HTMLElement>("[data-autofocus]") ??
      panel.current?.querySelector<HTMLElement>("button, a[href], input, textarea, select, summary");
    first?.focus({ preventScroll: true });
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", esc);
    document.documentElement.classList.add("sheet-open");
    return () => {
      document.removeEventListener("keydown", esc);
      document.documentElement.classList.remove("sheet-open");
      back?.focus();
    };
  }, [onClose]);

  return (
    <>
      <button type="button" className="sheet__scrim" aria-label={closeLabel} onClick={onClose} tabIndex={-1} />
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title" ref={panel}>
        <div className="sheet__head">
          <h2 className="sheet__title" id="sheet-title">{title}</h2>
          <button type="button" className="sheet__close" onClick={onClose}>{closeLabel}</button>
        </div>
        <div className="sheet__body">{children}</div>
      </div>
    </>
  );
}

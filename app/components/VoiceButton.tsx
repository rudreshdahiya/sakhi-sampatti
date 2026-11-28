"use client";

import { openSheet } from "@/app/lib/events";

/** "Bas boliye": the fastest way in. Opens Ask in voice mode, where what she says takes her to her path. */
export default function VoiceButton({ label, sub }: { label: string; sub: string }) {
  return (
    <button type="button" className="voicebtn" onClick={() => openSheet({ name: "ask", tab: "voice" })} data-event="voice-home">
      <span className="voicebtn__mic" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
      </span>
      <span className="voicebtn__text">
        <span className="voicebtn__label">{label}</span>
        <span className="voicebtn__sub">{sub}</span>
      </span>
    </button>
  );
}

"use client";

// Sakhi's one set of controls, built on four React Bits micro components (MIT + Commons Clause,
// © David Haz, reactbits.dev; source in ./bits). Every colour comes from our tokens, so they
// follow light and dark, and each respects reduced motion on its own.

import { useEffect, useState } from "react";
import FuseButton from "./bits/FuseButton";
import RubberSegment from "./bits/RubberSegment";
import SpringCheck from "./bits/SpringCheck";
import VoicePill, { type VoicePillProps } from "./bits/VoicePill";
import { subscribeTheme } from "@/app/lib/events";

/** Resolves a colour token to a real colour, for canvas drawing (the voice waveform). Updates with the theme. */
function useTokenColor(name: string, fallback: string) {
  const [color, setColor] = useState(fallback);
  useEffect(() => {
    const read = () => setColor(getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback);
    read();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", read);
    const off = subscribeTheme(() => requestAnimationFrame(read));
    return () => {
      mq.removeEventListener("change", read);
      off();
    };
  }, [name, fallback]);
  return color;
}

/**
 * A checkbox with a small spring when ticked. Inside a form it posts `name=on`, like a native checkbox.
 * The wrapper carries the id, so a form can move focus to it when the tick is missing.
 */
export function Tick({
  id,
  name,
  label,
  checked,
  onChange,
}: {
  id?: string;
  name?: string;
  label: React.ReactNode;
  checked?: boolean;
  onChange?: (on: boolean) => void;
}) {
  const [inner, setInner] = useState(false);
  const on = checked ?? inner;
  return (
    <span className="tickx" id={id}>
      <SpringCheck
        label={label}
        checked={on}
        onChange={(v) => {
          if (checked === undefined) setInner(v);
          onChange?.(v);
        }}
        strike="none"
        doneOpacity={1}
        color="var(--color-ink)"
        fillColor="var(--color-ink)"
        checkColor="var(--color-paper)"
        boxSize={22}
        boxRadius={6}
        fontSize={15}
      />
      {name && on && <input type="hidden" name={name} value="on" />}
    </span>
  );
}

/** The one segmented control: Ask tabs, the display switch. */
export function Segment<T extends string>({
  items,
  value,
  onChange,
  label,
}: {
  items: [T, string][];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <RubberSegment
      className="segx"
      aria-label={label}
      items={items.map(([v, l]) => ({ value: v, label: l }))}
      value={value}
      onChange={(v) => onChange(v as T)}
      trackColor="var(--color-paper-2)"
      thumbColor="var(--color-ink)"
      textColor="var(--color-ink)"
      activeTextColor="var(--color-paper)"
      size="lg"
      radius={22}
      inset={3}
    />
  );
}

/**
 * A send button with a few seconds to change her mind: "Requested · Undo", then it is sent.
 * `check` runs first; if it returns false, nothing starts (the form shows its error instead).
 */
export function SendWithUndo({
  label,
  doneLabel,
  undoLabel,
  check,
  onCommit,
  disabled,
}: {
  label: string;
  doneLabel: string;
  undoLabel: string;
  check: () => boolean;
  onCommit: () => void;
  disabled?: boolean;
}) {
  return (
    <span
      className="fusex"
      onClickCapture={(e) => {
        const face = (e.target as Element).closest(".fuse-button__idle");
        if (face && !check()) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
    >
      <FuseButton
        label={label}
        doneLabel={doneLabel}
        undoLabel={undoLabel}
        icon={
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
          </svg>
        }
        color="var(--color-paper)"
        background="var(--color-ink)"
        fuseColor="var(--color-accent)"
        size="lg"
        radius={26}
        undoWindow={5000}
        fuse="bottom"
        commitOn="fuseEnd"
        settle="stay"
        disabled={disabled}
        onCommit={onCommit}
      />
    </span>
  );
}

/** The mic in the chat composer: tap to start and stop, or hold and slide left to cancel, like WhatsApp. */
export function MicPill(props: Omit<VoicePillProps, "accentColor" | "iconColor" | "background">) {
  const ink = useTokenColor("--color-ink", "#2b1a2c");
  return (
    <VoicePill
      {...props}
      accentColor={ink}
      iconColor="var(--color-ink)"
      background="var(--color-paper-2)"
      size={44}
      shape="pill"
      reactive="mic"
      mode="auto"
    />
  );
}

"use client";

// Ported from "OTP Input" by osagi on 21st.dev (21st.dev/r/osagi/otp-input): Tailwind classes moved to
// page.css (.otp*), lucide icons replaced with inline SVG. Behaviour unchanged: cells drawn over one
// real field, so SMS autofill (autocomplete="one-time-code"), paste, the number keyboard and screen
// readers all work as on a normal input.

import { AnimatePresence, motion, useAnimate } from "motion/react";
import {
  type ChangeEvent,
  type ClipboardEvent,
  type MouseEvent,
  type SyntheticEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const reducesMotion = () => !!window.matchMedia?.(REDUCED_MOTION).matches;
function watchMotion(change: () => void) {
  const query = window.matchMedia?.(REDUCED_MOTION);
  query?.addEventListener("change", change);
  return () => query?.removeEventListener("change", change);
}

export type OtpStatus = "idle" | "error" | "success";

export type OtpInputProps = {
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** The whole code, each time a change leaves every cell filled. */
  onComplete?: (code: string) => void;
  /** `error` shakes the row once; `success` locks the code and lights it up. */
  status?: OtpStatus;
  /** Shown under the cells and read out. */
  message?: string;
  mask?: boolean;
  disabled?: boolean;
  id?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
  className?: string;
};

const NON_DIGITS = /\D/g;
const INSTANT = { duration: 0 } as const;
const SWAP = { duration: 0.18, ease: [0.22, 1, 0.36, 1] } as const;
const BLINK = { duration: 1.1, repeat: Number.POSITIVE_INFINITY };
const SHAKE = { x: [0, -8, 8, -5, 5, 0] };

export const cleanCode = (value: string, length: number): string => value.replace(NON_DIGITS, "").slice(0, length);

const selectionOf = (field: HTMLInputElement) => ({
  end: field.selectionEnd ?? field.value.length,
  start: field.selectionStart ?? field.value.length,
});

function cellAt(row: Element | null, x: number) {
  const cells = row?.querySelectorAll('[data-slot="otp-cell"]') ?? [];
  const away = [...cells].map((cell) => {
    const box = cell.getBoundingClientRect();
    return Math.max(box.left - x, 0, x - box.right);
  });
  return Math.max(away.indexOf(Math.min(...away)), 0);
}

export default function OtpInput({
  length = 6,
  value,
  defaultValue = "",
  onValueChange,
  onComplete,
  status = "idle",
  message,
  mask = false,
  disabled = false,
  id,
  "aria-label": ariaLabel,
  "aria-describedby": describedBy,
  className,
}: OtpInputProps) {
  const size = Math.min(Math.max(Math.round(length), 1), 12) || 6;
  const reduced = useSyncExternalStore(watchMotion, reducesMotion, () => false);
  const ownId = useId();
  const [own, setOwn] = useState(() => cleanCode(defaultValue, size));
  const code = cleanCode(value ?? own, size);
  const [isFocused, setFocused] = useState(false);
  const [selection, setSelection] = useState({ end: 0, start: 0 });
  const [row, animate] = useAnimate();
  const pressedAt = useRef(null as number | null);
  const isError = status === "error";
  const isLocked = status === "success";

  const shownStatus = useRef(status);
  useEffect(() => {
    const before = shownStatus.current;
    shownStatus.current = status;
    if (!isError || before === "error" || reduced || !row.current) return;
    const shake = animate(row.current, SHAKE, { duration: 0.4 });
    return () => shake.complete();
  }, [animate, isError, reduced, row, status]);

  const onInput = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const field = event.currentTarget;
      const { selectionEnd, selectionStart, value: raw } = field;
      const caret = selectionStart ?? raw.length;
      const before = raw.slice(0, caret).replace(NON_DIGITS, "");
      let after = raw.slice(caret).replace(NON_DIGITS, "");
      const over = before.length + after.length - size;
      if (over > 0 && selectionStart === selectionEnd) after = after.slice(over);
      const next = cleanCode(before + after, size);
      if (next !== raw) {
        const at = Math.min(before.length, next.length);
        field.value = next;
        field.setSelectionRange(at, at);
      }
      const edited = selectionOf(field);
      setSelection(edited);
      if (next === code) return;
      if (value === undefined) setOwn(next);
      onValueChange?.(next);
      if (next.length === size) onComplete?.(next);
      const fit = (at: number) => Math.min(at, field.value.length);
      queueMicrotask(() => {
        if (field.value !== next && document.activeElement === field) {
          const back = field.value === code ? selection : edited;
          field.setSelectionRange(fit(back.start), fit(back.end));
          setSelection(selectionOf(field));
        }
      });
    },
    [code, onComplete, onValueChange, selection, size, value],
  );

  const onPaste = useCallback(
    (event: ClipboardEvent<HTMLInputElement>) => {
      const { clipboardData, currentTarget: field } = event;
      if (cleanCode(clipboardData.getData("text"), size).length === size) field.setSelectionRange(0, field.value.length);
    },
    [size],
  );
  const follow = useCallback((event: SyntheticEvent<HTMLInputElement>) => {
    setFocused(event.type !== "blur");
    setSelection(selectionOf(event.currentTarget));
  }, []);
  const press = useCallback(
    (event: MouseEvent<HTMLInputElement>) => {
      pressedAt.current = cellAt(row.current, event.clientX);
    },
    [row],
  );
  const onClick = useCallback(
    (event: MouseEvent<HTMLInputElement>) => {
      const from = pressedAt.current;
      pressedAt.current = null;
      if (from === null || event.detail !== 1) return;
      const field = event.currentTarget;
      const to = cellAt(row.current, event.clientX);
      const typed = field.value.length;
      const first = Math.min(from, to, typed);
      const last = Math.min(Math.max(from, to) + 1, typed);
      field.setSelectionRange(first < last ? first : typed, last);
      setSelection(selectionOf(field));
    },
    [row],
  );

  const start = Math.min(selection.start, code.length);
  const end = Math.min(selection.end, code.length);
  const isRange = isFocused && end > start;
  const caret = Math.min(start, size - 1);
  const middle = size >= 6 && size % 2 === 0 ? size / 2 : -1;
  const messageId = `${ownId}-message`;

  const cells = Array.from({ length: size }, (_, cell) => {
    const digit = code[cell] ?? "";
    const isActive = isFocused && !isRange && cell === caret;
    const isSelected = isRange && cell >= start && cell < end;
    return (
      <motion.span
        animate={{ scale: isLocked ? [1, 1.08, 1] : 1 }}
        className={cx("otp__cell", cell === middle && "otp__cell--gap", digit && "otp__cell--filled", isSelected && "otp__cell--selected")}
        data-slot="otp-cell"
        initial={false}
        key={`${cell}-${reduced}`}
        transition={reduced ? INSTANT : { delay: cell * 0.05, duration: 0.4 }}
      >
        {isActive ? <motion.span className="otp__ring" layoutId={`${ownId}-ring`} transition={reduced ? INSTANT : SWAP} /> : null}
        <AnimatePresence initial={false} mode="popLayout">
          {digit ? (
            <motion.span
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5 }}
              initial={reduced ? false : { opacity: 0, scale: 0.5, y: 6 }}
              key={mask ? "dot" : digit}
              transition={reduced ? INSTANT : SWAP}
            >
              {mask ? "•" : digit}
            </motion.span>
          ) : null}
        </AnimatePresence>
        {isActive && !digit ? (
          <motion.span animate={{ opacity: reduced ? 1 : [1, 1, 0, 0] }} className="otp__caret" transition={reduced ? INSTANT : BLINK} />
        ) : null}
      </motion.span>
    );
  });

  return (
    <div className={cx("otp", className)} data-status={status}>
      <div className="otp__box">
        <div aria-hidden="true" className="otp__cells" ref={row}>
          {cells}
        </div>
        <input
          aria-describedby={[messageId, describedBy].filter(Boolean).join(" ")}
          aria-invalid={isError || undefined}
          aria-label={ariaLabel}
          autoComplete="one-time-code"
          autoCorrect="off"
          className="otp__field"
          disabled={disabled}
          id={id}
          inputMode="numeric"
          onBlur={follow}
          onChange={onInput}
          onClick={onClick}
          onFocus={follow}
          onMouseDown={press}
          onPaste={onPaste}
          onSelect={follow}
          readOnly={isLocked}
          spellCheck={false}
          type={mask ? "password" : "text"}
          value={code}
        />
      </div>
      <p aria-live="polite" className="otp__message" id={messageId}>
        {message && status !== "idle" ? (
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            {isError ? <path d="M12 8v4M12 16h.01" /> : <path d="m9 12 2 2 4-4" />}
          </svg>
        ) : null}
        {message}
      </p>
    </div>
  );
}

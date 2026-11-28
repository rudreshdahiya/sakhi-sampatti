"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { LANG_PROMPT, type Copy, type Lang } from "@/app/lib/copy";
import { applyTheme, hasLangCookie, readTheme, setLangCookie, subscribeLang, subscribeTheme, type Theme } from "@/app/lib/events";

/**
 * Remembers an explicit language choice (?lang=) in a cookie the server reads. On a first visit with
 * no saved choice, an English page on an English device offers Hindi once: "हिंदी में पढ़ना पसंद करेंगी?"
 */
export function LangPrompt({ lang, explicit }: { lang: Lang; explicit: boolean }) {
  useEffect(() => {
    if (explicit) setLangCookie(lang);
  }, [lang, explicit]);

  const show = useSyncExternalStore(
    subscribeLang,
    () => !explicit && lang === "en" && (navigator.language || "en").toLowerCase().startsWith("en") && !hasLangCookie(),
    () => false,
  );

  if (!show) return null;
  return (
    <div className="langprompt" lang="hi" role="region" aria-label={LANG_PROMPT.q}>
      <p>{LANG_PROMPT.q}</p>
      <Link className="btn btn--quiet btn--small" href="/?lang=hi" onClick={() => setLangCookie("hi")} data-event="lang-prompt-hi">{LANG_PROMPT.yes}</Link>
      <button type="button" className="langprompt__x" aria-label={LANG_PROMPT.dismiss} onClick={() => setLangCookie("en")} data-event="lang-prompt-dismiss">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
    </div>
  );
}

/** Light / Dark / Auto. Applied before paint by the boot script in the document head, so there is no flash. */
export function ThemeSwitch({ t }: { t: Copy["nav"] }) {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "auto" as Theme);
  const opts: [Theme, string][] = [["light", t.light], ["dark", t.dark], ["auto", t.auto]];
  return (
    <fieldset className="settings__group">
      <legend>{t.theme}</legend>
      <div className="seg">
        {opts.map(([v, label]) => (
          <span key={v}>
            <input type="radio" name="theme" id={`theme-${v}`} checked={theme === v} onChange={() => applyTheme(v)} />
            <label htmlFor={`theme-${v}`}>{label}</label>
          </span>
        ))}
      </div>
    </fieldset>
  );
}

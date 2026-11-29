// Small client-side event bus between the islands on the page (sheets, bar, quick reply).
import type { Section } from "./copy";

export type SheetName = "ask" | "share" | "paths" | "community";
export type AskTab = "type" | "voice" | "call";
export type SheetDetail = { name: SheetName; tab?: AskTab; kind?: "call" | "remind" | "advisor" | "private" };

export function openSheet(detail: SheetDetail) {
  window.dispatchEvent(new CustomEvent<SheetDetail>("sakhi:sheet", { detail }));
}

const KEY = "sakhi-section";

/** Remembers her quick-reply choice. Storage can be blocked (private mode, in-app browsers): never throw. */
let memory: Section | null = null;

function apply(s: Section | null) {
  if (s) document.documentElement.dataset.section = s;
  else delete document.documentElement.dataset.section;
  try {
    if (s) localStorage.setItem(KEY, s);
    else localStorage.removeItem(KEY);
  } catch {}
  window.dispatchEvent(new CustomEvent<Section | null>("sakhi:section", { detail: s }));
}

/**
 * Her path. Choosing one folds the story and picker away and her section fills the screen;
 * `null` brings them back. The swap is a short cross-fade where the browser supports view transitions.
 */
export function saveSection(s: Section | null, scroll: "top" | "where" | "none" = "none") {
  memory = s;
  const after = () => {
    if (scroll === "top") window.scrollTo({ top: 0 });
    if (scroll === "where") document.getElementById("where")?.scrollIntoView({ block: "start" });
  };
  const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (doc.startViewTransition && !still && (document.documentElement.dataset.section ?? null) !== s) {
    doc.startViewTransition(() => {
      apply(s);
      after();
    });
  } else {
    apply(s);
    after();
  }
}

export function readSection(): Section | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "watch" || v === "check" || v === "talk" || v === "private" ? v : memory;
  } catch {
    return memory;
  }
}

/** Any link into a section (story cards, hero, bottom bar) also chooses that section. */
const HASH_TO_SECTION: Record<string, Section> = { "#watch": "watch", "#watch-actions": "watch", "#check": "check", "#talk": "talk", "#private": "private" };
export function sectionForHref(href: string | null): Section | null {
  return href ? HASH_TO_SECTION[href] ?? null : null;
}

/** Subscribe to quick-reply changes (for useSyncExternalStore). */
export function subscribeSection(cb: () => void) {
  window.addEventListener("sakhi:section", cb);
  return () => window.removeEventListener("sakhi:section", cb);
}

// ---------- Theme ----------
export type Theme = "light" | "dark" | "auto";
const THEME_KEY = "sakhi-theme";

export function readTheme(): Theme {
  const v = document.documentElement.dataset.theme;
  return v === "dark" || v === "auto" ? v : "light";
}
export function applyTheme(v: Theme) {
  document.documentElement.setAttribute("data-theme", v);
  try {
    localStorage.setItem(THEME_KEY, v);
  } catch {}
  window.dispatchEvent(new Event("sakhi:theme"));
}
export function subscribeTheme(cb: () => void) {
  window.addEventListener("sakhi:theme", cb);
  return () => window.removeEventListener("sakhi:theme", cb);
}

// ---------- Language prompt ----------
const LANG_COOKIE = "sakhi-lang";
export function setLangCookie(l: string) {
  document.cookie = `${LANG_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
  window.dispatchEvent(new Event("sakhi:lang"));
}
export function hasLangCookie() {
  return document.cookie.split("; ").some((c) => c.startsWith(`${LANG_COOKIE}=`));
}
export function subscribeLang(cb: () => void) {
  window.addEventListener("sakhi:lang", cb);
  return () => window.removeEventListener("sakhi:lang", cb);
}

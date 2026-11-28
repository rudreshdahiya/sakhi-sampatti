// Small client-side event bus between the islands on the page (sheets, bar, quick reply).
import type { Section } from "./copy";

export type SheetName = "ask" | "share";
export type AskTab = "type" | "voice" | "call";
export type SheetDetail = { name: SheetName; tab?: AskTab; kind?: "call" | "remind" | "advisor" };

export function openSheet(detail: SheetDetail) {
  window.dispatchEvent(new CustomEvent<SheetDetail>("sakhi:sheet", { detail }));
}

const KEY = "sakhi-section";

/** Remembers her quick-reply choice. Storage can be blocked (private mode, in-app browsers): never throw. */
export function saveSection(s: Section) {
  try {
    localStorage.setItem(KEY, s);
  } catch {}
  window.dispatchEvent(new CustomEvent<Section>("sakhi:section", { detail: s }));
}

export function readSection(): Section | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "watch" || v === "check" || v === "talk" || v === "private" ? v : null;
  } catch {
    return null;
  }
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
  return v === "light" || v === "dark" ? v : "auto";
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

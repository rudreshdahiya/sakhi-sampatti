// Runs in <head> before paint: applies the saved theme (no flash) and marks that scripting is on.
// Also restores the section she chose last time, so only that one shows.
// Light unless she chose Dark or Auto: a phone in dark mode should not silently get the darker page.
// Kept tiny and dependency-free. The key matches ThemeSwitch in components/Prefs.tsx.
export const bootScript = `try{var t=localStorage.getItem("sakhi-theme");document.documentElement.dataset.theme=(t==="dark"||t==="auto")?t:"light"}catch(e){document.documentElement.dataset.theme="light"}try{var s=localStorage.getItem("sakhi-section");if(s==="watch"||s==="check"||s==="talk"||s==="private")document.documentElement.dataset.section=s}catch(e){}document.documentElement.classList.add("js")`;

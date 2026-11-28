// Runs in <head> before paint: applies the saved theme (no flash) and marks that scripting is on.
// Kept tiny and dependency-free. The key matches ThemeSwitch in components/Prefs.tsx.
export const bootScript = `try{var t=localStorage.getItem("sakhi-theme");document.documentElement.dataset.theme=(t==="light"||t==="dark")?t:"auto"}catch(e){document.documentElement.dataset.theme="auto"}document.documentElement.classList.add("js")`;

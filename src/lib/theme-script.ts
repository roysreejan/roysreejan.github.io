// Server-safe theme constants (imported by the root layout). Client hooks live in ./theme.ts.

export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "theme";

/**
 * Inline script for <head>: applies the saved theme (or the OS preference) to <html data-theme>
 * before first paint, so there is no flash of the wrong theme. Keep it tiny and dependency-free.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){}})()`;

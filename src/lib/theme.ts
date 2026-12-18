export const THEME_STORAGE_KEY = "theme";

/**
 * Runs synchronously in <head> before first paint, so the correct theme is applied without a flash.
 * First visit follows the system preference; the choice is persisted by the toggle.
 */
export const themeInitScript = `(function(){try{var k="${THEME_STORAGE_KEY}",s=localStorage.getItem(k),t=s==="light"||s==="dark"?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"),r=document.documentElement;r.setAttribute("data-theme",t);r.style.colorScheme=t}catch(e){}})();`;

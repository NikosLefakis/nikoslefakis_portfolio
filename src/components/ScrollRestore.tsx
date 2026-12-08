"use client";
import { useEffect } from "react";

const STORAGE_KEY = "scrollY";
const MAX_RESTORE_MS = 2500;

/* On a reload (or back/forward) the page returns to where it was. The browser's own
   restoration runs before images, fonts and the language switch have settled the layout, so
   it often lands short. This one keeps correcting until the page is tall enough. */
export default function ScrollRestore() {
  useEffect(() => {
    history.scrollRestoration = "manual";

    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const target = Number(sessionStorage.getItem(STORAGE_KEY)) || 0;
    const shouldRestore = !!nav && nav.type !== "navigate" && target > 0;

    let restoring = shouldRestore;
    let frame = 0;
    const stopRestoring = () => { restoring = false; };

    if (shouldRestore) {
      const start = performance.now();
      const step = () => {
        if (!restoring) return;
        window.scrollTo({ top: target, behavior: "instant" });
        if (Math.abs(window.scrollY - target) <= 2 || performance.now() - start > MAX_RESTORE_MS) {
          restoring = false;
          return;
        }
        frame = requestAnimationFrame(step);
      };
      step();
      // Any input from the visitor wins over the restore.
      window.addEventListener("wheel", stopRestoring, { passive: true, once: true });
      window.addEventListener("touchstart", stopRestoring, { passive: true, once: true });
      window.addEventListener("keydown", stopRestoring, { once: true });
    }

    // A timer, not requestAnimationFrame: frames do not run in a hidden tab, which would
    // silently stop the position from being saved.
    let saveTimer: ReturnType<typeof setTimeout> | undefined;
    const saveNow = () => {
      if (!restoring) sessionStorage.setItem(STORAGE_KEY, String(Math.round(window.scrollY)));
    };
    const save = () => {
      if (restoring || saveTimer) return;
      saveTimer = setTimeout(() => { saveTimer = undefined; saveNow(); }, 100);
    };
    window.addEventListener("scroll", save, { passive: true });
    window.addEventListener("pagehide", saveNow);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(saveTimer);
      window.removeEventListener("scroll", save);
      window.removeEventListener("pagehide", saveNow);
      window.removeEventListener("wheel", stopRestoring);
      window.removeEventListener("touchstart", stopRestoring);
      window.removeEventListener("keydown", stopRestoring);
    };
  }, []);

  return null;
}

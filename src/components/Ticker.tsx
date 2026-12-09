"use client";
import { useEffect, useRef } from "react";
import { tickerTech } from "@/data/skills";

const COPIES = 3;
const SPEED_PX_PER_SECOND = 45;
const RESUME_AFTER_TOUCH_MS = 1800;

export default function Ticker() {
  const ref = useRef<HTMLDivElement>(null);
  // Three copies: the visitor can swipe either way and we jump by one copy width to loop without a visible seam.
  const items = Array.from({ length: COPIES }, () => tickerTech).flat();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const copyWidth = () => el.scrollWidth / COPIES;
    let position = copyWidth();
    el.scrollLeft = position;
    let last = performance.now();
    let pausedUntil = 0;
    let raf = 0;

    const wrap = () => {
      const w = copyWidth();
      if (el.scrollLeft >= 2 * w) el.scrollLeft -= w;
      else if (el.scrollLeft <= 0) el.scrollLeft += w;
    };
    const pause = (ms = RESUME_AFTER_TOUCH_MS) => { pausedUntil = performance.now() + ms; };
    const onScroll = () => { wrap(); position = el.scrollLeft; };
    const tick = (now: number) => {
      const dt = Math.min(now - last, 100) / 1000;
      last = now;
      // Reduced-motion visitors get no automatic movement, but can still swipe the strip.
      if (!reduced.matches && now >= pausedUntil) {
        position += SPEED_PX_PER_SECOND * dt;
        el.scrollLeft = position;
        wrap();
        position = el.scrollLeft;
      }
      raf = requestAnimationFrame(tick);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointerdown", () => pause(), { passive: true });
    el.addEventListener("touchmove", () => pause(), { passive: true });
    el.addEventListener("wheel", () => pause(), { passive: true });
    el.addEventListener("mouseenter", () => pause(60_000));
    el.addEventListener("mouseleave", () => pause(0));
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="ticker" ref={ref} aria-hidden="true">
      <div className="ticker__track">
        {items.map(({ name, path }, i) => (
          <span key={i} className="ticker__item">
            <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d={path} /></svg>
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

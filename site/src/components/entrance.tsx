"use client";

import { useEffect } from "react";

// Marks each `.appear` element as settled when its own animation ends, and
// settles everything at once if animations are not running (old browsers,
// reduced motion), so nothing can stay hidden.
export function Entrance() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>(".appear"));
    const settle = (el: HTMLElement) => el.classList.add("is-in");
    const handlers = items.map((el) => {
      const onEnd = () => settle(el);
      el.addEventListener("animationend", onEnd, { once: true });
      return [el, onEnd] as const;
    });
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        const running = items.some((el) =>
          el.getAnimations().some((a) => a.playState === "running" || a.playState === "finished"),
        );
        if (!running) items.forEach(settle);
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      handlers.forEach(([el, onEnd]) => el.removeEventListener("animationend", onEnd));
    };
  }, []);
  return null;
}

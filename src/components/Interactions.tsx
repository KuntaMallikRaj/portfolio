"use client";

import { useEffect } from "react";

// Pointer-driven details, attached once for the whole site:
//  - .panel cards get --mx/--my so a soft spotlight follows the cursor (CSS in globals.css)
//  - [data-tilt] elements lean a few degrees toward the cursor
// Only on devices with a precise pointer, and never when reduced motion is requested.
const MAX_TILT = 3.5; // degrees

export default function Interactions() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let frame = 0;
    let last: PointerEvent | null = null;
    let tilted: HTMLElement | null = null;

    const update = () => {
      frame = 0;
      const e = last;
      if (!e || !(e.target instanceof Element)) return;

      const panel = e.target.closest<HTMLElement>(".panel");
      if (panel) {
        const r = panel.getBoundingClientRect();
        panel.style.setProperty("--mx", `${e.clientX - r.left}px`);
        panel.style.setProperty("--my", `${e.clientY - r.top}px`);
      }

      const tilt = e.target.closest<HTMLElement>("[data-tilt]");
      if (tilted && tilted !== tilt) {
        tilted.style.removeProperty("--rx");
        tilted.style.removeProperty("--ry");
      }
      tilted = tilt;
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.setProperty("--ry", `${(x * MAX_TILT * 2).toFixed(2)}deg`);
        tilt.style.setProperty("--rx", `${(-y * MAX_TILT * 2).toFixed(2)}deg`);
      }
    };

    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onLeave = () => {
      if (tilted) {
        tilted.style.removeProperty("--rx");
        tilted.style.removeProperty("--ry");
        tilted = null;
      }
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}

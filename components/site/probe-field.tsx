"use client";

import { useEffect, useRef } from "react";

const LENS = 360; // px, must match .probe-lens in globals.css

// The hero's dot grid, plus a probe: a small lens of amber dots that follows the
// pointer and lines up exactly with the grid underneath, so the board "lights up"
// where you point. One element moved with transform, one passive listener throttled
// to a frame, no state. Fine pointers only, and off for reduced motion.
export function ProbeField() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const lens = lensRef.current;
    const host = root?.parentElement;
    if (!root || !lens || !host) return;

    const query = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let x = 0;
    let y = 0;

    const draw = () => {
      frame = 0;
      const left = x - LENS / 2;
      const top = y - LENS / 2;
      lens.style.transform = `translate3d(${left}px, ${top}px, 0)`;
      // Shift the lens's own dots back so they sit on the same 24px grid as the field.
      lens.style.backgroundPosition = `${-left}px ${-top}px`;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = host.getBoundingClientRect();
      x = e.clientX - box.left;
      y = e.clientY - box.top;
      lens.dataset.on = "true";
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onLeave = () => {
      lens.dataset.on = "false";
    };

    const attach = () => {
      host.addEventListener("pointermove", onMove, { passive: true });
      host.addEventListener("pointerleave", onLeave);
    };
    const detach = () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      onLeave();
    };
    const sync = () => (query.matches ? attach() : detach());

    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      detach();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="trace-field absolute inset-0" />
      <div ref={lensRef} data-on="false" className="probe-lens" />
    </div>
  );
}

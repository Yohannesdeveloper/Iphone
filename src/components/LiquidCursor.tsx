"use client";

import React, { useEffect, useRef, useState } from "react";

export default function LiquidCursor() {
  const lensRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  const [enabled, setEnabled] = useState(false);

  const targetRef = useRef({ x: -100, y: -100 });
  const posRef = useRef({ x: -100, y: -100 });
  const velRef = useRef({ x: 0, y: 0 });
  const interactiveRef = useRef(false);
  const pressedRef = useRef(false);
  const visibleRef = useRef(false);
  const scaleRef = useRef(1);

  useEffect(() => {
    // Only enable on fine-pointer (mouse/trackpad) devices
    if (
      typeof window === "undefined" ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    setEnabled(true);

    const handleMouseMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      if (!visibleRef.current) {
        posRef.current = { x: e.clientX, y: e.clientY };
        visibleRef.current = true;
      }

      const target = e.target as HTMLElement | null;
      interactiveRef.current = Boolean(
        target?.closest(
          'a, button, [role="button"], input, select, textarea, .group'
        )
      );
    };

    const handleMouseDown = () => {
      pressedRef.current = true;
    };

    const handleMouseUp = () => {
      pressedRef.current = false;
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    let rafId: number;

    const tick = () => {
      const prevX = posRef.current.x;
      const prevY = posRef.current.y;

      // Smooth liquid follow
      const nextX = prevX + (targetRef.current.x - prevX) * 0.16;
      const nextY = prevY + (targetRef.current.y - prevY) * 0.16;

      velRef.current = { x: nextX - prevX, y: nextY - prevY };
      posRef.current = { x: nextX, y: nextY };

      const speed = Math.min(
        24,
        Math.hypot(velRef.current.x, velRef.current.y)
      );
      const angle =
        Math.atan2(velRef.current.y, velRef.current.x) * (180 / Math.PI);

      // Zoom-in scale on interactive hover or press
      const desiredScale = pressedRef.current
        ? 1.45
        : interactiveRef.current
          ? 1.85
          : 1;
      scaleRef.current += (desiredScale - scaleRef.current) * 0.16;

      // Subtle watery stretch along movement vector
      const stretchX = 1 + speed * 0.016;
      const stretchY = 1 - speed * 0.008;

      if (lensRef.current) {
        const opacity = visibleRef.current ? 1 : 0;
        lensRef.current.style.opacity = String(opacity);
        lensRef.current.style.transform = `translate3d(${nextX}px, ${nextY}px, 0) translate(-50%, -50%) rotate(${angle}deg) scale(${scaleRef.current * stretchX}, ${scaleRef.current * stretchY})`;
      }

      if (dotRef.current) {
        const opacity = visibleRef.current ? 1 : 0;
        dotRef.current.style.opacity = String(opacity);
        dotRef.current.style.transform = `translate3d(${targetRef.current.x}px, ${targetRef.current.y}px, 0) translate(-50%, -50%) scale(${pressedRef.current ? 0.75 : 1})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Colorless Watery Crystal Zoom Lens */}
      <div
        ref={lensRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-11 w-11 rounded-full border border-white/45 bg-white/[0.03] opacity-0 backdrop-blur-[1.5px] backdrop-brightness-125 backdrop-contrast-110 backdrop-saturate-150 will-change-transform"
        style={{
          boxShadow:
            "inset 0 2px 4px rgba(255, 255, 255, 0.65), inset 0 -2px 5px rgba(255, 255, 255, 0.2), 0 8px 28px rgba(0, 0, 0, 0.22)",
        }}
      >
        {/* Top-left water droplet specular glint */}
        <span
          aria-hidden="true"
          className="absolute top-1.5 left-2 h-2.5 w-4 -rotate-25 rounded-full bg-white/45 blur-[1px]"
        />
      </div>

      {/* Precision Racing Red Micro-Tip */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[10000] h-1.5 w-1.5 rounded-full bg-[#e10600] opacity-0 shadow-[0_0_8px_#e10600] will-change-transform"
      />
    </>
  );
}

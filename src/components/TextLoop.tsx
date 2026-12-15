"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";

export interface TextLoopProps {
  text: string;
  shape?: "wave" | "line";
  speed?: number;
  direction?: "forward" | "backward";
  separator?: string;
  curviness?: number;
  tilt?: number;
  fontSize?: number;
  fontWeight?: number;
  letterSpacing?: number;
  uppercase?: boolean;
  ribbon?: boolean;
  ribbonColor?: string;
  ribbonWidth?: number;
  edgeFade?: number;
  cross?: boolean;
  crossAngle?: number;
  draggable?: boolean;
  scrollBoost?: number;
  outline?: boolean;
  pauseOnHover?: boolean;
  className?: string;
}

export default function TextLoop({
  text,
  shape = "wave",
  speed = 90,
  direction = "forward",
  separator = "✦",
  curviness = 90,
  tilt = 0,
  fontSize = 46,
  fontWeight = 800,
  letterSpacing = 2,
  uppercase = false,
  ribbon = true,
  ribbonColor = "#e10600",
  ribbonWidth = 86,
  edgeFade = 0,
  cross = false,
  crossAngle = 16,
  outline = false,
  pauseOnHover = true,
  className = "",
}: TextLoopProps) {
  const pathId = useId().replace(/:/g, "");
  const textPathRef = useRef<SVGTextPathElement>(null);
  const offsetRef = useRef(0);
  const [hovered, setHovered] = useState(false);

  // Build a wide SVG wave path across 2400px so it spans any screen cleanly
  const svgWidth = 2400;
  const amp = shape === "wave" ? Math.min(110, Math.max(10, curviness * 0.65)) : 0;
  const svgHeight = Math.max(ribbonWidth + amp * 2 + 40, 240);
  const midY = svgHeight / 2;

  const wavePath = useMemo(() => {
    if (shape === "line" || amp === 0) {
      return `M -200 ${midY} L ${svgWidth + 200} ${midY}`;
    }
    const waveLength = 600;
    const segments: string[] = [`M -${waveLength} ${midY}`];
    for (let x = -waveLength; x < svgWidth + waveLength; x += waveLength) {
      const x1 = x + waveLength * 0.25;
      const x2 = x + waveLength * 0.5;
      const x3 = x + waveLength * 0.75;
      const x4 = x + waveLength;
      segments.push(
        `Q ${x1} ${midY - amp}, ${x2} ${midY} Q ${x3} ${midY + amp}, ${x4} ${midY}`
      );
    }
    return segments.join(" ");
  }, [shape, amp, midY]);

  const formattedUnit = useMemo(() => {
    const base = uppercase ? text.toUpperCase() : text;
    return `${base}  ${separator}  `;
  }, [text, separator, uppercase]);

  const repeatedText = useMemo(() => {
    return Array.from({ length: 14 }, () => formattedUnit).join("");
  }, [formattedUnit]);

  useEffect(() => {
    let rafId: number;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (!(pauseOnHover && hovered)) {
        const dir = direction === "forward" ? -1 : 1;
        // Smooth continuous percentage loop over a repeating wave period
        offsetRef.current = (offsetRef.current + dir * (speed * 0.015) * dt) % 25;
        if (offsetRef.current > 0) offsetRef.current -= 25;
        if (textPathRef.current) {
          textPathRef.current.setAttribute(
            "startOffset",
            `${offsetRef.current}%`
          );
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(rafId);
  }, [speed, direction, pauseOnHover, hovered]);

  const maskStyle: React.CSSProperties =
    edgeFade > 0
      ? {
          maskImage: `linear-gradient(to right, transparent, black ${edgeFade}%, black ${100 - edgeFade}%, transparent)`,
          WebkitMaskImage: `linear-gradient(to right, transparent, black ${edgeFade}%, black ${100 - edgeFade}%, transparent)`,
        }
      : {};

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative w-full overflow-hidden py-8 select-none ${className}`}
      style={{
        transform: `rotate(${tilt}deg)`,
        ...maskStyle,
      }}
    >
      {/* Optional crossed secondary ribbon */}
      {cross && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{ transform: `rotate(${crossAngle}deg)` }}
        />
      )}

      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        preserveAspectRatio="xMidYMid slice"
        className="block h-auto w-full min-w-[900px] overflow-visible"
        aria-label={text}
      >
        <defs>
          <path id={pathId} d={wavePath} />
          <filter id={`${pathId}-glow`} x="-10%" y="-40%" width="120%" height="180%">
            <feDropShadow
              dx="0"
              dy="8"
              stdDeviation="16"
              floodColor={ribbonColor}
              floodOpacity="0.45"
            />
          </filter>
        </defs>

        {ribbon && (
          <use
            href={`#${pathId}`}
            fill="none"
            stroke={ribbonColor}
            strokeWidth={ribbonWidth}
            strokeLinecap="round"
            filter={`url(#${pathId}-glow)`}
          />
        )}

        <text
          fill={outline ? "transparent" : "#f5f5f7"}
          stroke={outline ? "#f5f5f7" : "none"}
          strokeWidth={outline ? 1.5 : 0}
          fontSize={fontSize}
          fontWeight={fontWeight}
          letterSpacing={letterSpacing}
          dominantBaseline="central"
          style={{
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif',
          }}
        >
          <textPath
            ref={textPathRef}
            href={`#${pathId}`}
            startOffset="0%"
          >
            {repeatedText}
          </textPath>
        </text>
      </svg>
    </div>
  );
}

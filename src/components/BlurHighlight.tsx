"use client";

import React, { useEffect, useRef, useState } from "react";

interface BlurHighlightProps {
  /** Use [[phrase]] to mark key phrases with a Racing Red highlight sweep */
  text: string;
  className?: string;
  highlightColor?: string;
  staggerMs?: number;
}

interface ParsedSegment {
  text: string;
  highlight: boolean;
}

function parseSegments(input: string): ParsedSegment[] {
  const parts = input.split(/(\[\[.*?\]\])/g);
  return parts
    .filter((part) => part.length > 0)
    .map((part) => {
      if (part.startsWith("[[") && part.endsWith("]]")) {
        return { text: part.slice(2, -2), highlight: true };
      }
      return { text: part, highlight: false };
    });
}

export default function BlurHighlight({
  text,
  className = "",
  highlightColor = "#e10600",
  staggerMs = 55,
}: BlurHighlightProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const segments = parseSegments(text);
  let tokenIndex = 0;

  return (
    <p ref={containerRef} className={className}>
      {segments.map((segment, segIdx) => {
        if (segment.highlight) {
          const delay = tokenIndex * staggerMs;
          tokenIndex += 1;
          return (
            <span
              key={`hl-${segIdx}`}
              className="relative mx-0.5 inline-block px-1.5 py-0.5 font-semibold text-white transition-all duration-700 ease-out"
              style={{
                transitionDelay: `${delay}ms`,
                opacity: visible ? 1 : 0,
                filter: visible ? "blur(0px)" : "blur(10px)",
                transform: visible ? "translateY(0)" : "translateY(8px)",
              }}
            >
              {/* Animated Racing Red highlight mark */}
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 origin-left rounded-md transition-transform duration-700 ease-out"
                style={{
                  backgroundColor: highlightColor,
                  boxShadow: `0 0 18px ${highlightColor}66`,
                  transitionDelay: `${delay + 180}ms`,
                  transform: visible ? "scaleX(1)" : "scaleX(0)",
                }}
              />
              {segment.text}
            </span>
          );
        }

        const words = segment.text.split(/(\s+)/);
        return (
          <React.Fragment key={`seg-${segIdx}`}>
            {words.map((word, wIdx) => {
              if (/^\s+$/.test(word) || word === "") {
                return <React.Fragment key={`sp-${wIdx}`}>{word}</React.Fragment>;
              }
              const delay = tokenIndex * staggerMs;
              tokenIndex += 1;
              return (
                <span
                  key={`w-${wIdx}`}
                  className="inline-block transition-all duration-700 ease-out"
                  style={{
                    transitionDelay: `${delay}ms`,
                    opacity: visible ? 1 : 0,
                    filter: visible ? "blur(0px)" : "blur(10px)",
                    transform: visible ? "translateY(0)" : "translateY(8px)",
                  }}
                >
                  {word}
                </span>
              );
            })}
          </React.Fragment>
        );
      })}
    </p>
  );
}

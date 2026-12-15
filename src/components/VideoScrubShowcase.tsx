"use client";

import React, { useEffect, useRef, useState } from "react";

interface CalloutItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  /** Scroll range [start, peakStart, peakEnd, end] in 0..1 */
  range: [number, number, number, number];
  align: "left" | "right" | "center";
}

const CALLOUTS: CalloutItem[] = [
  {
    id: "titanium",
    eyebrow: "01 / Exoskeleton",
    title: "Aerospace-Grade Titanium Frame",
    description:
      "Precision-machined Grade 5 titanium band bonded to an internal recycled aluminum thermal substructure for unmatched strength-to-weight ratio.",
    range: [0.04, 0.08, 0.14, 0.18],
    align: "left",
  },
  {
    id: "thermal",
    eyebrow: "02 / Thermal Core",
    title: "Graphene Vapor-Chamber Cooling",
    description:
      "Laser-etched copper micro-channels and multi-layer graphite sheets dissipate heat 35% faster during sustained ProRAW and 4K120 workflows.",
    range: [0.20, 0.24, 0.30, 0.34],
    align: "right",
  },
  {
    id: "a20",
    eyebrow: "03 / Silicon",
    title: "Next-Gen A20 Pro Chip Architecture",
    description:
      "Built on second-generation 2nm architecture with a 6-core GPU, hardware-accelerated ray tracing, and a 32-core Neural Engine.",
    range: [0.36, 0.40, 0.46, 0.50],
    align: "left",
  },
  {
    id: "logic",
    eyebrow: "04 / Logic & Power",
    title: "Stacked Logic Board & Graphene Cell",
    description:
      "A dual-sided stacked motherboard shrinks internal footprint by 28%, unlocking room for a high-density battery with up to 35 hours of playback.",
    range: [0.52, 0.56, 0.62, 0.66],
    align: "right",
  },
  {
    id: "camera",
    eyebrow: "05 / Optics",
    title: "Pro Camera System & Internal Precision",
    description:
      "48MP Fusion Main sensor paired with a 5x Tetraprism Telephoto lens, 3D sensor-shift OIS, and zero-shutter-lag ProRAW capture.",
    range: [0.68, 0.72, 0.78, 0.82],
    align: "left",
  },
  {
    id: "engineered",
    eyebrow: "06 / Integration",
    title: "Reimagined From the Inside Out",
    description:
      "Every millimeter engineered in unison—from Dual-Ion Ceramic Shield to the custom linear Taptic Engine—for sustained Pro performance.",
    range: [0.84, 0.88, 0.94, 0.99],
    align: "center",
  },
];

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

function getCalloutTransform(
  progress: number,
  [start, peakStart, peakEnd, end]: [number, number, number, number]
): { opacity: number; translateY: number } {
  if (progress <= start || progress >= end) {
    return { opacity: 0, translateY: progress <= start ? 28 : -20 };
  }
  if (progress < peakStart) {
    const t = (progress - start) / (peakStart - start);
    return { opacity: t, translateY: (1 - t) * 28 };
  }
  if (progress > peakEnd) {
    const t = (progress - peakEnd) / (end - peakEnd);
    return { opacity: 1 - t, translateY: -t * 20 };
  }
  return { opacity: 1, translateY: 0 };
}

export default function VideoScrubShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const durationRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const lastAppliedTimeRef = useRef(-1);
  const safariUnlockedRef = useRef(false);

  const [uiProgress, setUiProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      if (video.duration && !Number.isNaN(video.duration)) {
        durationRef.current = video.duration;
        setIsReady(true);
      }
    };

    // If metadata was already cached before listener attached
    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }

    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("durationchange", handleLoadedMetadata);

    // Mobile / Safari scrub unlock: a silent play/pause on first touch/pointer
    // allows programmatic currentTime updates on iOS Safari.
    const unlockSafariVideo = () => {
      if (safariUnlockedRef.current || !video) return;
      safariUnlockedRef.current = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            video.pause();
          })
          .catch(() => {
            // Autoplay/unlock blocked; user scroll/interaction will still work on desktop
          });
      }
    };

    window.addEventListener("touchstart", unlockSafariVideo, {
      passive: true,
      once: true,
    });
    window.addEventListener("pointerdown", unlockSafariVideo, {
      passive: true,
      once: true,
    });

    const updateTargetProgress = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollableDistance = container.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const scrolled = -rect.top;
      targetProgressRef.current = clamp01(scrolled / scrollableDistance);
    };

    window.addEventListener("scroll", updateTargetProgress, { passive: true });
    window.addEventListener("resize", updateTargetProgress, { passive: true });
    updateTargetProgress();

    const tick = () => {
      const target = targetProgressRef.current;
      const prev = currentProgressRef.current;
      const next = lerp(prev, target, 0.12);

      // Snap when extremely close to avoid unnecessary repaints
      const settled = Math.abs(target - next) < 0.0003 ? target : next;
      currentProgressRef.current = settled;

      const duration = durationRef.current;
      if (
        video &&
        duration > 0 &&
        !Number.isNaN(duration) &&
        video.readyState >= 1
      ) {
        const targetTime = settled * duration;
        // Avoid thrashing the video decoder when idle or while seeking on Safari
        if (
          Math.abs(targetTime - lastAppliedTimeRef.current) > 0.004 &&
          !video.seeking
        ) {
          video.currentTime = targetTime;
          lastAppliedTimeRef.current = targetTime;
        }
      }

      // Throttle React UI state updates slightly to meaningful changes
      setUiProgress((prevUi) =>
        Math.abs(prevUi - settled) > 0.0015 ? settled : prevUi
      );

      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    rafIdRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
      window.removeEventListener("scroll", updateTargetProgress);
      window.removeEventListener("resize", updateTargetProgress);
      window.removeEventListener("touchstart", unlockSafariVideo);
      window.removeEventListener("pointerdown", unlockSafariVideo);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("durationchange", handleLoadedMetadata);
    };
  }, []);

  const progressPercent = Math.round(uiProgress * 100);

  return (
    <section
      id="explore"
      ref={containerRef}
      className="relative h-[420vh] w-full bg-transparent"
      aria-label="iPhone 18 Pro Max interactive hardware breakdown"
    >
      {/* Sticky 100vh viewport wrapper */}
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Subtle ice-grey & racing-red ambient spotlight behind the device */}
        <div
          className="pointer-events-none absolute inset-0 opacity-75"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(216,221,228,0.08) 0%, rgba(225,6,0,0.04) 35%, rgba(7,7,9,0) 68%)",
          }}
        />

        {/* Core scrubbed video element */}
        <video
          ref={videoRef}
          src="/output_smooth.mp4"
          muted
          playsInline
          preload="auto"
          className="h-auto w-auto max-h-[82vh] max-w-[90vw] overflow-hidden rounded-3xl border border-[#d8dde4]/15 bg-[#070709] object-cover shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
        />

        {/* Subtle loading indicator until metadata is ready */}
        {!isReady && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#070709]/80">
            <div className="flex flex-col items-center gap-3">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#d8dde4]/20 border-t-[#e10600]" />
              <span className="text-xs tracking-[0.2em] text-[#d8dde4]/70 uppercase">
                Preparing 3D Sequence
              </span>
            </div>
          </div>
        )}

        {/* Scroll-triggered glassmorphic callouts */}
        <div className="pointer-events-none absolute inset-0 mx-auto max-w-7xl px-6 md:px-12">
          {CALLOUTS.map((callout) => {
            const { opacity, translateY } = getCalloutTransform(
              uiProgress,
              callout.range
            );

            const alignmentClasses =
              callout.align === "left"
                ? "left-6 md:left-12 bottom-20 md:bottom-auto md:top-1/2 md:-translate-y-1/2 items-start text-left"
                : callout.align === "right"
                  ? "right-6 md:right-12 bottom-20 md:bottom-auto md:top-1/2 md:-translate-y-1/2 items-start md:items-end text-left md:text-right"
                  : "left-1/2 -translate-x-1/2 bottom-20 items-center text-center";

            return (
              <div
                key={callout.id}
                style={{
                  opacity,
                  transform: `translateY(${translateY}px)`,
                }}
                className={`absolute flex max-w-sm flex-col rounded-2xl border border-[#d8dde4]/15 bg-[#070709]/70 p-6 shadow-[0_16px_48px_rgba(0,0,0,0.55)] backdrop-blur-2xl transition-none will-change-[opacity,transform] ${alignmentClasses}`}
              >
                <span className="mb-2 text-[11px] font-semibold tracking-[0.22em] text-[#ff4d47] uppercase">
                  {callout.eyebrow}
                </span>
                <h2 className="mb-2 text-xl font-semibold tracking-tight text-[#d8dde4] md:text-2xl">
                  {callout.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#9aa4b2]">
                  {callout.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Minimalist bottom progress bar with Racing Red indicator */}
        <div className="pointer-events-none absolute right-6 bottom-6 left-6 mx-auto flex max-w-md items-center gap-4">
          <span className="text-[11px] font-semibold tracking-[0.18em] text-[#d8dde4]/60 uppercase tabular-nums">
            {String(progressPercent).padStart(2, "0")}%
          </span>
          <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-[#d8dde4]/15">
            <div
              className="absolute top-0 bottom-0 left-0 rounded-full bg-gradient-to-r from-[#d8dde4] via-[#ff4d47] to-[#e10600] shadow-[0_0_12px_rgba(225,6,0,0.75)]"
              style={{ width: `${uiProgress * 100}%` }}
            />
          </div>
          <span className="text-[11px] font-medium tracking-[0.18em] text-[#d8dde4]/60 uppercase">
            Scrub
          </span>
        </div>
      </div>
    </section>
  );
}

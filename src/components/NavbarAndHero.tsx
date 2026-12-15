"use client";

import React, { useEffect, useState } from "react";
import MagneticButton from "@/components/MagneticButton";

export default function NavbarAndHero() {
  const [scrollY, setScrollY] = useState(0);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("theme");
    if (saved === "light") {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      setIsLight(true);
    } else {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    }

    const onScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    if (next) {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      window.localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
      window.localStorage.setItem("theme", "dark");
    }
  };

  // Fade out "Scroll to explore" quickly as soon as scrolling begins
  const scrollHintOpacity = Math.max(0, 1 - scrollY / 160);
  const headerScrolled = scrollY > 40;

  return (
    <>
      {/* Minimalist Liquid Crystal Glassmorphism Navbar */}
      <header className="fixed top-4 right-0 left-0 z-50 flex justify-center px-4 sm:px-6">
        <div
          className={`relative flex h-13 w-full max-w-5xl items-center justify-between overflow-hidden rounded-full border border-[var(--border-color)] px-5 transition-all duration-500 sm:px-7 ${
            headerScrolled
              ? "backdrop-blur-2xl backdrop-saturate-150"
              : "backdrop-blur-xl backdrop-saturate-150"
          }`}
          style={{
            backgroundColor: "var(--nav-bg)",
            boxShadow:
              "inset 0 1px 1px rgba(255, 255, 255, 0.35), inset 0 -1px 1px rgba(255, 255, 255, 0.08), 0 12px 40px rgba(0, 0, 0, 0.35)",
          }}
        >
          {/* Subtle top-edge liquid crystal light refraction */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
          />

          <a
            href="#top"
            className="relative z-10 flex items-center gap-2 text-sm font-semibold tracking-tight text-[var(--text-primary)] md:text-base"
          >
            <span className="h-2 w-2 rounded-full bg-[#e10600] shadow-[0_0_10px_#e10600]" />
            iPhone 18 Pro Max
          </a>

          <nav className="relative z-10 flex items-center gap-1 sm:gap-2">
            <a
              href="#explore"
              className="hidden rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-all hover:bg-white/[0.08] hover:text-[var(--text-primary)] sm:inline-block"
            >
              3D Scrub
            </a>
            <a
              href="#architecture"
              className="hidden rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-all hover:bg-white/[0.08] hover:text-[var(--text-primary)] sm:inline-block"
            >
              Architecture
            </a>
            <a
              href="#shop"
              className="hidden rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-all hover:bg-white/[0.08] hover:text-[var(--text-primary)] sm:inline-block"
            >
              Shop
            </a>
            <a
              href="#specs"
              className="hidden rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-all hover:bg-white/[0.08] hover:text-[var(--text-primary)] sm:inline-block"
            >
              Tech Specs
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLight ? "Switch to Dark mode" : "Switch to Light mode"}
              title={isLight ? "Switch to Obsidian Dark" : "Switch to Ice Grey Light"}
              className="ml-1 flex h-8 items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-white/[0.06] px-3 text-[11px] font-medium text-[var(--text-primary)] transition-all hover:border-[#e10600]/60"
            >
              <span>{isLight ? "☾" : "☀"}</span>
              <span className="hidden md:inline">{isLight ? "Dark" : "Light"}</span>
            </button>
            <MagneticButton
              href="#preorder"
              variant="racing"
              strength={0.25}
              className="ml-1 px-4 py-1.5 text-xs"
            >
              Pre-order
            </MagneticButton>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="top"
        className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden px-6 text-center"
      >
        {/* Ambient Hero Video */}
        <div className="pointer-events-none absolute inset-3 overflow-hidden rounded-3xl border border-[#d8dde4]/15 bg-[#070709] sm:inset-6">
          <video
            src="/herobg.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="h-full w-full rounded-3xl object-cover opacity-50"
          />

          {/* Obsidian & Racing Red diagonal vignette scrim */}
          <div
            className="absolute inset-0 rounded-3xl"
            style={{
              background:
                "linear-gradient(135deg, rgba(5,5,7,0.78) 0%, rgba(12,12,16,0.35) 55%, rgba(225,6,0,0.32) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 flex max-w-3xl flex-col items-center">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e10600]/35 bg-[#e10600]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.26em] text-[#ff4d47] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e10600]" />
            Pro. Beyond.
          </p>
          <h1 className="bg-gradient-to-b from-white via-[#d8dde4] to-[#8a94a3] bg-clip-text text-5xl font-semibold tracking-tight text-transparent sm:text-7xl md:text-8xl">
            iPhone 18 Pro Max
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#d8dde4]/75 sm:text-lg">
            Forged in obsidian titanium and ice-grey precision. Powered by A20
            Pro with race-grade thermal engineering.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <MagneticButton
              href="#explore"
              variant="primary"
              className="px-6 py-2.5 text-xs"
            >
              Explore 3D Breakdown
            </MagneticButton>
            <MagneticButton
              href="#preorder"
              variant="ghost"
              className="px-6 py-2.5 text-xs"
            >
              Configure &amp; Pre-order
            </MagneticButton>
          </div>
        </div>

        {/* Scroll to explore indicator — fades out as scrolling begins */}
        <div
          style={{
            opacity: scrollHintOpacity,
            transform: `translateY(${(1 - scrollHintOpacity) * 12}px)`,
          }}
          className="pointer-events-none absolute bottom-10 z-10 flex flex-col items-center gap-2 transition-none"
        >
          <span className="text-[11px] font-medium tracking-[0.24em] text-white/70 uppercase">
            Scroll to explore
          </span>
          <div className="animate-scroll-pulse flex h-7 w-4 items-start justify-center rounded-full border border-white/30 p-1">
            <div className="h-1.5 w-0.5 rounded-full bg-white" />
          </div>
        </div>
      </section>
    </>
  );
}

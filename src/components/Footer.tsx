"use client";

import React from "react";
import MagneticButton from "@/components/MagneticButton";

const FOOTER_COLUMNS = [
  {
    title: "Showcase",
    links: [
      { label: "Hero Overview", href: "#top" },
      { label: "3D Hardware Scrub", href: "#explore" },
      { label: "Internal Architecture", href: "#architecture" },
      { label: "Technical Specs", href: "#specs" },
    ],
  },
  {
    title: "Architecture",
    links: [
      { label: "Grade 5 Titanium Frame", href: "#architecture" },
      { label: "A20 Pro 2nm Silicon", href: "#architecture" },
      { label: "Tetraprism 5x Optics", href: "#architecture" },
      { label: "Graphene Vapor Chamber", href: "#architecture" },
    ],
  },
  {
    title: "Finishes",
    links: [
      { label: "Burgundy", href: "#preorder" },
      { label: "White", href: "#preorder" },
      { label: "Black", href: "#preorder" },
      { label: "Glacier", href: "#preorder" },
    ],
  },
  {
    title: "Order & Support",
    links: [
      { label: "Express Checkout", href: "#preorder" },
      { label: "Launch-Day Delivery", href: "#preorder" },
      { label: "AppleCare+ Protection", href: "#preorder" },
      { label: "Trade-In Estimates", href: "#preorder" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      className="relative z-10 border-t border-[var(--border-color)] px-6 pt-16 pb-10 backdrop-blur-2xl md:px-12"
      style={{ backgroundColor: "var(--surface-glass)" }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Top Brand & Magnetic Action Strip */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-color)] pb-12 sm:flex-row sm:items-center">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[var(--text-primary)]"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#e10600] shadow-[0_0_12px_#e10600]" />
              iPhone 18 Pro Max
            </a>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[var(--text-muted)]">
              Engineered in obsidian titanium and ice-grey precision with
              race-grade thermal architecture.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton
              href="#top"
              variant="ghost"
              strength={0.25}
              className="px-5 py-2 text-xs"
            >
              Back to Top ↑
            </MagneticButton>
            <MagneticButton
              href="#preorder"
              variant="racing"
              strength={0.25}
              className="px-5 py-2 text-xs"
            >
              Pre-order Now
            </MagneticButton>
          </div>
        </div>

        {/* Multi-column Organized Links */}
        <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-[11px] font-semibold tracking-[0.22em] text-[#e10600] uppercase">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-block text-xs text-[var(--text-muted)] transition-all duration-200 hover:translate-x-1 hover:text-[var(--text-primary)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Telemetry Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--border-color)] pt-8 text-[11px] text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © 2026 iPhone 18 Pro Max Showcase. Obsidian, Ice Grey &amp; Racing
            Red Edition.
          </p>
          <div
            className="flex items-center gap-2 rounded-full border border-[var(--border-color)] px-3.5 py-1 text-[11px] text-[var(--text-primary)]"
            style={{ backgroundColor: "var(--surface-elevated)" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#e10600]" />
            <span>A20 Pro · 2nm Architecture</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import React, { useState } from "react";
import PreorderChecklist from "@/components/PreorderChecklist";
import MagneticButton from "@/components/MagneticButton";
import Footer from "@/components/Footer";
import TextLoop from "@/components/TextLoop";
import BlurHighlight from "@/components/BlurHighlight";

interface SpecItem {
  label: string;
  value: string;
  detail: string;
}

const SPECS: SpecItem[] = [
  {
    label: "Display",
    value: '6.9" Super Retina XDR',
    detail: "ProMotion 1–120Hz adaptive refresh, 3000 nits peak outdoor brightness.",
  },
  {
    label: "Silicon",
    value: "A20 Pro Chip",
    detail: "2nm architecture, 6-core CPU, 6-core GPU with hardware ray tracing.",
  },
  {
    label: "Camera System",
    value: "48MP Pro Fusion",
    detail: "48MP Main, 48MP Ultra Wide, and 5x Tetraprism Optical Telephoto.",
  },
  {
    label: "Enclosure",
    value: "Grade 5 Titanium",
    detail: "Aerospace-grade titanium band with Ceramic Shield front and back.",
  },
  {
    label: "Battery",
    value: "Up to 35 Hours",
    detail: "Video playback with 45W MagSafe fast wireless & USB-C charging.",
  },
  {
    label: "Connectivity",
    value: "5G & Wi-Fi 7",
    detail: "Ultra Wideband Gen 3, Thread networking, and USB 3 10Gb/s transfer.",
  },
];

const FINISHES = [
  {
    name: "Burgundy",
    swatch: "#631e2a",
    image: "/images/iphone-burgundy.jpg",
  },
  {
    name: "White",
    swatch: "#e8e6e1",
    image: "/images/iphone-silver.jpg",
  },
  {
    name: "Black",
    swatch: "#1d1d1f",
    image: "/images/iphone-black.jpg",
  },
  {
    name: "Glacier",
    swatch: "#bfd0db",
    image: "/images/iphone-glacier.jpg",
  },
];

const STORAGES = [
  { size: "256GB", price: "$1,199" },
  { size: "512GB", price: "$1,399" },
  { size: "1TB", price: "$1,599" },
  { size: "2TB", price: "$1,999" },
];

export default function SpecsAndCTA() {
  const [selectedFinish, setSelectedFinish] = useState(FINISHES[0]);
  const [selectedStorage, setSelectedStorage] = useState(STORAGES[0]);
  const [checklistOpen, setChecklistOpen] = useState(false);

  return (
    <div className="relative z-10 bg-transparent">
      {/* Product Specs Grid */}
      <section
        id="specs"
        className="mx-auto max-w-7xl border-t border-[#d8dde4]/10 px-6 py-24 md:px-12 md:py-32"
      >
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#ff4d47] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e10600]" />
            Technical Specifications
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Every detail, measured to the micron.
          </h2>
          <BlurHighlight
            text="Powered by [[A20 Pro 2nm silicon]], [[Grade 5 Titanium]], and [[5x Tetraprism optics]]."
            className="mt-4 text-base leading-relaxed text-[var(--text-muted)]"
          />
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--border-color)] sm:grid-cols-2 lg:grid-cols-3">
          {SPECS.map((spec) => (
            <div
              key={spec.label}
              className="group flex flex-col justify-between p-8 transition-colors"
              style={{ backgroundColor: "var(--surface-elevated)" }}
            >
              <div>
                <span className="text-xs font-medium tracking-[0.2em] text-[var(--text-muted)] uppercase transition-colors group-hover:text-[#e10600]">
                  {spec.label}
                </span>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {spec.value}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                {spec.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pre-order CTA Section */}
      <section
        id="preorder"
        className="mx-auto max-w-5xl px-6 pb-28 md:px-12 md:pb-36"
      >
        <div
          className="relative overflow-hidden rounded-3xl border border-[var(--border-color)] p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-14"
          style={{ backgroundColor: "var(--surface-glass)" }}
        >
          <p className="text-xs font-semibold tracking-[0.25em] text-[#e10600] uppercase">
            Available This Fall
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            iPhone 18 Pro Max
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-[var(--text-muted)] sm:text-base">
            From {selectedStorage.price} or $49.95/mo. for 24 mo. before
            trade-in.
          </p>

          {/* Interactive Color Finish Preview */}
          <div className="mx-auto mt-8 max-w-xl overflow-hidden rounded-3xl border border-[#d8dde4]/15 bg-[#070709]/85 p-4 shadow-2xl">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#070709]">
              {FINISHES.map((finish) => {
                const isActive = finish.name === selectedFinish.name;
                return (
                  <img
                    key={finish.name}
                    src={finish.image}
                    alt={`iPhone 18 Pro Max in ${finish.name}`}
                    className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Finish Selector */}
          <div className="mt-8 flex flex-col items-center gap-3">
            <span className="text-xs text-[#9aa4b2]">
              Finish:{" "}
              <strong className="text-[#d8dde4]">{selectedFinish.name}</strong>
            </span>
            <div className="flex items-center gap-3.5">
              {FINISHES.map((finish) => {
                const active = finish.name === selectedFinish.name;
                return (
                  <button
                    key={finish.name}
                    type="button"
                    onClick={() => {
                      setSelectedFinish(finish);
                    }}
                    aria-label={finish.name}
                    title={finish.name}
                    className={`h-8 w-8 rounded-full border transition-transform hover:scale-110 ${
                      active
                        ? "ring-2 ring-[#e10600] ring-offset-2 ring-offset-[#070709]"
                        : "border-[#d8dde4]/25"
                    }`}
                    style={{ backgroundColor: finish.swatch }}
                  />
                );
              })}
            </div>
          </div>

          {/* Storage Selector */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {STORAGES.map((item) => {
              const active = item.size === selectedStorage.size;
              return (
                <button
                  key={item.size}
                  type="button"
                  onClick={() => {
                    setSelectedStorage(item);
                  }}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "border-[#d8dde4] bg-[#d8dde4] text-[#070709]"
                      : "border-[#d8dde4]/20 bg-transparent text-[#9aa4b2] hover:border-[#e10600]/60 hover:text-white"
                  }`}
                >
                  {item.size}
                </button>
              );
            })}
          </div>

          {/* Magnetic Pre-order Now CTA */}
          <div className="mt-9 flex flex-col items-center gap-3">
            <MagneticButton
              type="button"
              variant="racing"
              onClick={() => setChecklistOpen(true)}
              className="px-9 py-3.5 text-sm"
            >
              Pre-order Now
            </MagneticButton>
            <span className="text-xs text-[#9aa4b2]">
              Express checkout with free launch-day shipping
            </span>
          </div>
        </div>
      </section>

      <PreorderChecklist
        isOpen={checklistOpen}
        onClose={() => setChecklistOpen(false)}
        finish={selectedFinish}
        storage={selectedStorage}
      />

      {/* Racing Red Wave TextLoop Ribbon above the background & below Pre-order */}
      <div className="relative z-10 pb-12">
        <TextLoop
          text="iPhone Pro Max 18"
          shape="wave"
          speed={90}
          direction="forward"
          separator="✦"
          curviness={90}
          tilt={0}
          fontSize={46}
          fontWeight={800}
          letterSpacing={2}
          uppercase
          ribbon
          ribbonColor="#e10600"
          ribbonWidth={86}
          edgeFade={0}
          cross={false}
          crossAngle={16}
          draggable={false}
          scrollBoost={0}
          outline={false}
          pauseOnHover
        />
      </div>

      <Footer />
    </div>
  );
}

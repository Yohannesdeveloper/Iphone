"use client";

import React, { useState } from "react";
import BlurHighlight from "@/components/BlurHighlight";

interface ArchitectureLayer {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: { label: string; value: string }[];
}

const LAYERS: ArchitectureLayer[] = [
  {
    id: "titanium",
    tag: "Layer 01",
    title: "Grade 5 Titanium Exoskeleton",
    subtitle: "Micro-blasted aerospace alloy.",
    description:
      "Solid-state diffusion bonding fuses the Grade 5 titanium band directly to an internal 100% recycled aluminum structural frame, reducing mass while increasing torsional rigidity by 22%.",
    metrics: [
      { label: "Alloy Grade", value: "Ti-6Al-4V" },
      { label: "Frame Weight", value: "-18g" },
      { label: "Rigidity Gain", value: "+22%" },
    ],
  },
  {
    id: "silicon",
    tag: "Layer 02",
    title: "A20 Pro 2nm Silicon & Thermal Core",
    subtitle: "Sustained console-class compute.",
    description:
      "The 2nm A20 Pro SoC sits atop a laser-etched copper-graphene vapor chamber that spreads heat across the entire chassis, keeping peak clock speeds locked during 4K120 ProRes capture and ray-traced gaming.",
    metrics: [
      { label: "Process Node", value: "2nm GAA" },
      { label: "Neural Engine", value: "32-Core" },
      { label: "Thermal Dissipation", value: "+35%" },
    ],
  },
  {
    id: "optics",
    tag: "Layer 03",
    title: "Tetraprism Periscope Optics",
    subtitle: "Four-reflection folded light path.",
    description:
      "A precision-molded glass tetraprism folds light four times inside a 6.4mm module, paired with a 3D sensor-shift optical image stabilization module that makes 10,000 micro-adjustments per second.",
    metrics: [
      { label: "Optical Zoom", value: "5x / 120mm" },
      { label: "Main Sensor", value: "48MP Fusion" },
      { label: "Stabilization", value: "10,000/s" },
    ],
  },
  {
    id: "power",
    tag: "Layer 04",
    title: "Stacked Logic & Graphene Power",
    subtitle: "Maximum density, minimal footprint.",
    description:
      "A dual-sided stacked logic board shrinks motherboard volume by 28%, freeing internal space for a steel-encased graphene-assisted battery with higher energy density and cooler fast charging.",
    metrics: [
      { label: "Video Playback", value: "35 hrs" },
      { label: "Board Footprint", value: "-28%" },
      { label: "MagSafe Charge", value: "45W Fast" },
    ],
  },
];

const BENTO_FEATURES = [
  {
    eyebrow: "Thermal Engineering",
    title: "Graphene Vapor Chamber",
    description:
      "Micro-capillary copper channels and multi-layer graphite sheets pull heat away from the A20 Pro die in milliseconds, preventing thermal throttling under sustained Pro workloads.",
    stat: "35% cooler peak load",
  },
  {
    eyebrow: "Display Protection",
    title: "Dual-Ion Ceramic Shield",
    description:
      "Nano-ceramic crystals grown inside the glass matrix deliver 2x the impact resistance of standard smartphone glass, seated flush with the titanium bezel.",
    stat: "3,000 nits peak HDR",
  },
  {
    eyebrow: "Acoustic Array",
    title: "Studio 4-Mic Beamforming",
    description:
      "Four low-noise MEMS microphones isolate voices from wind and ambient clutter, enabling spatial audio mixing directly in the Camera app.",
    stat: "Spatial Audio Capture",
  },
  {
    eyebrow: "Haptics & Precision",
    title: "Linear Taptic Engine",
    description:
      "Custom tungsten-alloy oscillator delivers crisp, sub-millisecond tactile response across every gesture, camera detent, and system interaction.",
    stat: "<1ms response latency",
  },
];

export default function ArchitectureFeatures() {
  const [activeLayerId, setActiveLayerId] = useState<string>(LAYERS[0].id);
  const activeLayer =
    LAYERS.find((layer) => layer.id === activeLayerId) ?? LAYERS[0];

  return (
    <section
      id="architecture"
      className="relative z-10 border-t border-[#d8dde4]/10 bg-transparent px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#ff4d47] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e10600]" />
            Internal Architecture
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Engineered from the inside out.
          </h2>
          <BlurHighlight
            text="Every subsystem inside [[iPhone 18 Pro Max]] is co-designed to share [[thermal headroom]], [[structural strength]], and [[power efficiency]]."
            className="mt-4 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg"
          />
        </div>

        {/* Interactive Layer Explorer */}
        <div
          className="mb-12 overflow-hidden rounded-3xl border border-[var(--border-color)] shadow-[0_24px_64px_rgba(0,0,0,0.35)] backdrop-blur-2xl"
          style={{ backgroundColor: "var(--surface-glass)" }}
        >
          {/* Layer Selector Tabs */}
          <div className="grid grid-cols-2 border-b border-[var(--border-color)] lg:grid-cols-4">
            {LAYERS.map((layer) => {
              const isActive = layer.id === activeLayer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayerId(layer.id)}
                  className={`relative flex flex-col items-start gap-1 border-r border-b border-[var(--border-color)] px-6 py-5 text-left transition-all last:border-r-0 lg:border-b-0 ${
                    isActive
                      ? "bg-[#e10600] text-white"
                      : "bg-transparent text-[var(--text-muted)] hover:bg-white/[0.06] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span
                    className={`text-[10px] font-semibold tracking-[0.2em] uppercase ${
                      isActive ? "text-white/80" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {layer.tag}
                  </span>
                  <span className="text-sm font-semibold tracking-tight">
                    {layer.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Layer Details */}
          <div className="grid gap-10 p-8 md:grid-cols-12 md:p-12">
            <div className="flex flex-col justify-between md:col-span-7">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#e10600] uppercase">
                  {activeLayer.subtitle}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                  {activeLayer.title}
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  {activeLayer.description}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 md:col-span-5 md:grid-cols-1">
              {activeLayer.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex flex-col justify-center rounded-2xl border border-[var(--border-color)] px-5 py-4 transition-colors hover:border-[#e10600]/45"
                  style={{ backgroundColor: "var(--surface-elevated)" }}
                >
                  <span className="text-[11px] font-medium tracking-[0.18em] text-[var(--text-muted)] uppercase">
                    {metric.label}
                  </span>
                  <span className="mt-1 text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bento Architecture Features Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {BENTO_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="group flex flex-col justify-between rounded-3xl border border-[var(--border-color)] p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#e10600]/45 hover:shadow-[0_20px_50px_rgba(225,6,0,0.12)]"
              style={{ backgroundColor: "var(--surface-glass)" }}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] font-medium tracking-[0.2em] text-[var(--text-muted)] uppercase">
                    {feature.eyebrow}
                  </span>
                  <span className="rounded-full border border-[#e10600]/35 bg-[#e10600]/10 px-3 py-1 text-[11px] font-semibold text-[#e10600]">
                    {feature.stat}
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

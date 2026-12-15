"use client";

import React, { useState } from "react";
import MagneticButton from "@/components/MagneticButton";
import PreorderChecklist from "@/components/PreorderChecklist";
import BlurHighlight from "@/components/BlurHighlight";

interface ShopModel {
  id: string;
  name: string;
  generation: string;
  category: "latest" | "titanium" | "classic";
  tagline: string;
  chip: string;
  price: string;
  monthly: string;
  badge?: string;
  image: string;
  swatch: string;
}

const MODELS: ShopModel[] = [
  {
    id: "18pro",
    name: "iPhone 18 Pro Max",
    generation: "18th Gen · 2026",
    category: "latest",
    tagline: "Grade 5 Titanium · A20 Pro 2nm · 5x Tetraprism",
    chip: "A20 Pro",
    price: "$1,199",
    monthly: "$49.95/mo.",
    badge: "Flagship",
    image: "/images/shop/iphone-18pro.png",
    swatch: "#631e2a",
  },
  {
    id: "18",
    name: "iPhone 18",
    generation: "18th Gen · 2026",
    category: "latest",
    tagline: "Ceramic Shield · A20 Chip · 48MP Dual Fusion",
    chip: "A20",
    price: "$799",
    monthly: "$33.29/mo.",
    badge: "New",
    image: "/images/shop/iphone-18.png",
    swatch: "#d8dde4",
  },
  {
    id: "17air",
    name: "iPhone 17 Air",
    generation: "17th Gen · 2025",
    category: "latest",
    tagline: "5.5mm Titanium Profile · A19 · 6.6\" ProMotion",
    chip: "A19",
    price: "$999",
    monthly: "$41.62/mo.",
    badge: "Ultra-Thin",
    image: "/images/shop/iphone-17air.webp",
    swatch: "#9aa4b2",
  },
  {
    id: "17",
    name: "iPhone 17",
    generation: "17th Gen · 2025",
    category: "latest",
    tagline: "120Hz OLED · A19 Silicon · 48MP Fusion Camera",
    chip: "A19",
    price: "$799",
    monthly: "$33.29/mo.",
    image: "/images/shop/iphone-17.webp",
    swatch: "#b8b0d8",
  },
  {
    id: "17e",
    name: "iPhone 17e",
    generation: "17th Gen · 2026",
    category: "latest",
    tagline: "6.1\" Super Retina XDR · A19 · All-Day Battery",
    chip: "A19",
    price: "$599",
    monthly: "$24.95/mo.",
    image: "/images/shop/iphone-17e.webp",
    swatch: "#1d1d1f",
  },
  {
    id: "16plus",
    name: "iPhone 16 Plus",
    generation: "16th Gen · 2024",
    category: "titanium",
    tagline: "6.7\" Display · A18 Chip · Camera Control",
    chip: "A18",
    price: "$699",
    monthly: "$29.12/mo.",
    image: "/images/shop/iphone-16plus.webp",
    swatch: "#3d5a80",
  },
  {
    id: "15pro",
    name: "iPhone 15 Pro Max",
    generation: "15th Gen · 2023",
    category: "titanium",
    tagline: "First Titanium Pro · A17 Pro · 5x Optical Telephoto",
    chip: "A17 Pro",
    price: "$799",
    monthly: "$33.29/mo.",
    image: "/images/shop/iphone-15pro.jpg",
    swatch: "#8f8a81",
  },
  {
    id: "14pro",
    name: "iPhone 14 Pro Max",
    generation: "14th Gen · 2022",
    category: "classic",
    tagline: "Dynamic Island Debut · A16 Bionic · 48MP Main",
    chip: "A16 Bionic",
    price: "$649",
    monthly: "$27.04/mo.",
    image: "/images/shop/iphone-14pro.jpg",
    swatch: "#4b3f54",
  },
  {
    id: "13pro",
    name: "iPhone 13 Pro Max",
    generation: "13th Gen · 2021",
    category: "classic",
    tagline: "ProMotion 120Hz Debut · A15 Bionic · Macro Optics",
    chip: "A15 Bionic",
    price: "$549",
    monthly: "$22.87/mo.",
    image: "/images/shop/iphone-13pro.jpg",
    swatch: "#6b8ba4",
  },
  {
    id: "12pro",
    name: "iPhone 12 Pro Max",
    generation: "12th Gen · 2020",
    category: "classic",
    tagline: "Flat-Edge 5G Era · A14 Bionic · LiDAR Scanner",
    chip: "A14 Bionic",
    price: "$449",
    monthly: "$18.70/mo.",
    image: "/images/shop/iphone-12pro.jpg",
    swatch: "#2c4658",
  },
  {
    id: "11pro",
    name: "iPhone 11 Pro Max",
    generation: "11th Gen · 2019",
    category: "classic",
    tagline: "Triple-Camera Pro Origin · A13 Bionic · Night Mode",
    chip: "A13 Bionic",
    price: "$349",
    monthly: "$14.54/mo.",
    badge: "Origin Pro",
    image: "/images/shop/iphone-11pro.jpg",
    swatch: "#4e5851",
  },
];

const FILTERS = [
  { id: "all", label: "All (11–18)" },
  { id: "latest", label: "18 & 17 Series" },
  { id: "titanium", label: "16 & 15 Series" },
  { id: "classic", label: "14 – 11 Classics" },
] as const;

export default function ShopSection() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [checkoutModel, setCheckoutModel] = useState<ShopModel | null>(null);

  const visibleModels =
    filter === "all" ? MODELS : MODELS.filter((m) => m.category === filter);

  return (
    <section
      id="shop"
      className="relative z-10 border-t border-[#d8dde4]/10 bg-transparent px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header + Filter Pills */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#ff4d47] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e10600]" />
              iPhone Lineup Shop
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Explore every generation.
            </h2>
            <BlurHighlight
              text="Every generation from [[iPhone 11 Pro Max]] to [[iPhone 18 Pro Max]]—with [[instant express checkout]]."
              className="mt-4 text-base leading-relaxed text-[var(--text-muted)]"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                    active
                      ? "border-[#e10600] bg-[#e10600] text-white shadow-[0_0_20px_rgba(225,6,0,0.4)]"
                      : "border-[var(--border-color)] text-[var(--text-muted)] hover:border-[#e10600]/50 hover:text-[var(--text-primary)]"
                  }`}
                  style={!active ? { backgroundColor: "var(--surface-glass)" } : undefined}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleModels.map((model) => (
            <div
              key={model.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border-color)] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#e10600]/50 hover:shadow-[0_24px_60px_rgba(225,6,0,0.16)]"
              style={{ backgroundColor: "var(--surface-glass)" }}
            >
              {/* Top Meta */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium tracking-[0.18em] text-[var(--text-muted)] uppercase">
                    {model.generation}
                  </span>
                  {model.badge && (
                    <span className="rounded-full border border-[#e10600]/40 bg-[#e10600]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#e10600] uppercase">
                      {model.badge}
                    </span>
                  )}
                </div>

                {/* Product Image Stage */}
                <div className="relative mt-5 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-color)] bg-gradient-to-br from-[#0d0e13] via-[#070709] to-[#260505] p-4">
                  <img
                    src={model.image}
                    alt={model.name}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Title & Specs */}
                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                      {model.name}
                    </h3>
                    <span className="rounded-full border border-[var(--border-color)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--text-primary)]">
                      {model.chip}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                    {model.tagline}
                  </p>
                </div>
              </div>

              {/* Price + Magnetic Buy Button */}
              <div className="mt-6 flex items-center justify-between border-t border-[var(--border-color)] pt-5">
                <div>
                  <p className="text-lg font-semibold text-[var(--text-primary)]">
                    {model.price}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    or {model.monthly}
                  </p>
                </div>

                <MagneticButton
                  type="button"
                  variant={model.id === "18pro" ? "racing" : "primary"}
                  strength={0.25}
                  onClick={() => setCheckoutModel(model)}
                  className="px-5 py-2 text-xs"
                >
                  Buy
                </MagneticButton>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Express Checkout for selected shop model */}
      <PreorderChecklist
        isOpen={checkoutModel !== null}
        onClose={() => setCheckoutModel(null)}
        finish={{
          name: checkoutModel ? checkoutModel.name : "iPhone 18 Pro Max",
          swatch: checkoutModel ? checkoutModel.swatch : "#631e2a",
          image: checkoutModel
            ? checkoutModel.image
            : "/images/shop/iphone-18pro.png",
        }}
        storage={{
          size: "256GB",
          price: checkoutModel ? checkoutModel.price : "$1,199",
        }}
      />
    </section>
  );
}

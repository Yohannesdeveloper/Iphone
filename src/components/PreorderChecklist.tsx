"use client";

import React, { useEffect, useState } from "react";
import MagneticButton from "@/components/MagneticButton";

export interface SelectedFinish {
  name: string;
  swatch: string;
  image: string;
}

export interface SelectedStorage {
  size: string;
  price: string;
}

interface PreorderChecklistProps {
  isOpen: boolean;
  onClose: () => void;
  finish: SelectedFinish;
  storage: SelectedStorage;
}

export default function PreorderChecklist({
  isOpen,
  onClose,
  finish,
  storage,
}: PreorderChecklistProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"applepay" | "card">(
    "applepay"
  );
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const canSubmit =
    fullName.trim().length > 1 &&
    email.trim().includes("@") &&
    address.trim().length > 4;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setConfirmed(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preorder-checkout-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0a0a0c] shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-white/50 uppercase">
              Express Checkout
            </p>
            <h3
              id="preorder-checkout-title"
              className="mt-1 text-xl font-semibold tracking-tight text-white"
            >
              Pre-order iPhone 18 Pro Max
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs text-white/75 transition-colors hover:bg-white/15 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Order Summary */}
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center gap-3.5">
              <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black">
                <img
                  src={finish.image}
                  alt={`iPhone 18 Pro Max in ${finish.name}`}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  iPhone 18 Pro Max
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/60">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full border border-white/30"
                    style={{ backgroundColor: finish.swatch }}
                  />
                  {finish.name} · {storage.size}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-white">
                {storage.price}
              </p>
              <p className="text-[11px] text-emerald-400">Free Shipping</p>
            </div>
          </div>

          {confirmed ? (
            <div className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-6 text-center">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-400/20 text-lg text-emerald-300">
                ✓
              </div>
              <h4 className="text-xl font-semibold text-white">
                Pre-order Confirmed
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-white/75">
                Thank you, <strong className="text-white">{fullName}</strong>.
                Your confirmation for{" "}
                <strong className="text-white">
                  iPhone 18 Pro Max ({storage.size}, {finish.name})
                </strong>{" "}
                has been sent to <strong className="text-white">{email}</strong>.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3.5 py-1 text-xs text-white/80">
                Order #APL-18PM-9482
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/70">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/70">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@icloud.com"
                  className="w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/70">
                  Shipping Address
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="One Apple Park Way, Cupertino, CA"
                  className="w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/70">
                  Payment Method
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("applepay")}
                    className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                      paymentMethod === "applepay"
                        ? "border-white bg-white text-black"
                        : "border-white/15 bg-black/40 text-white/75 hover:border-white/35 hover:text-white"
                    }`}
                  >
                     Pay
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                      paymentMethod === "card"
                        ? "border-white bg-white text-black"
                        : "border-white/15 bg-black/40 text-white/75 hover:border-white/35 hover:text-white"
                    }`}
                  >
                    Credit / Debit Card
                  </button>
                </div>
              </div>

              {/* Total & Submit */}
              <div className="border-t border-white/10 pt-4">
                <div className="mb-4 flex items-center justify-between text-sm">
                  <span className="text-white/65">Total Due Today</span>
                  <span className="text-lg font-semibold text-white">
                    {storage.price}
                  </span>
                </div>
                <MagneticButton
                  type="submit"
                  variant={canSubmit ? "racing" : "ghost"}
                  disabled={!canSubmit}
                  className={`w-full py-3 text-sm ${
                    !canSubmit ? "cursor-not-allowed opacity-40" : ""
                  }`}
                >
                  {paymentMethod === "applepay"
                    ? `Pay with  Pay · ${storage.price}`
                    : `Place Pre-order · ${storage.price}`}
                </MagneticButton>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

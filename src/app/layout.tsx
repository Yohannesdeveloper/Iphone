import type { Metadata } from "next";
import "./globals.css";
import LiquidCursor from "@/components/LiquidCursor";

export const metadata: Metadata = {
  title: "iPhone 18 Pro Max — Titanium. Precision. Beyond.",
  description:
    "Explore the iPhone 18 Pro Max in an interactive scroll-driven showcase featuring Aerospace-Grade Titanium, A20 Pro architecture, and the Pro Camera System.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen text-[var(--text-primary)] antialiased selection:bg-[#e10600]/35 selection:text-white">
        <LiquidCursor />
        {children}
      </body>
    </html>
  );
}

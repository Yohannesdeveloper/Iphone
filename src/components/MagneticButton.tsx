"use client";

import React, { useRef, useState } from "react";

interface MagneticButtonBaseProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  variant?: "primary" | "ghost" | "racing";
}

type MagneticAsButton = MagneticButtonBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type MagneticAsLink = MagneticButtonBaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type MagneticButtonProps = MagneticAsButton | MagneticAsLink;

export default function MagneticButton({
  children,
  className = "",
  strength = 0.3,
  variant = "primary",
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * strength, y: relY * strength });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setOffset({ x: 0, y: 0 });
  };

  const variantClasses =
    variant === "racing"
      ? "bg-[#e10600] text-white border border-[#ff4d47]/50 shadow-[0_0_24px_rgba(225,6,0,0.35)] hover:shadow-[0_0_36px_rgba(225,6,0,0.65)]"
      : variant === "ghost"
        ? "bg-[var(--surface-glass)] text-[var(--text-primary)] border border-[var(--border-color)] hover:border-[#e10600]/70 hover:text-[#e10600]"
        : "bg-[var(--text-primary)] text-[var(--surface-elevated)] border border-[var(--border-color)] shadow-[0_8px_30px_rgba(0,0,0,0.2)] hover:shadow-[0_0_32px_rgba(225,6,0,0.35)]";

  const sharedClasses = `relative inline-flex items-center justify-center overflow-hidden rounded-full font-semibold transition-[box-shadow,background-color,border-color,color] duration-300 select-none ${variantClasses} ${className}`;

  const motionStyle: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${hovered ? 1.03 : 1})`,
    transition: hovered
      ? "transform 0.12s cubic-bezier(0.22, 1, 0.36, 1)"
      : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
  };

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorProps } = props as MagneticAsLink;
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={motionStyle}
        className={sharedClasses}
        {...anchorProps}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </a>
    );
  }

  const buttonProps = props as MagneticAsButton;
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={motionStyle}
      className={sharedClasses}
      {...buttonProps}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
}

"use client";

import LiquidGlass from "liquid-glass-react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  cornerRadius?: number;
  overLight?: boolean;
  padding?: string;
  fullWidth?: boolean;
  onClick?: () => void;
};

/**
 * liquid-glass-react centers itself with translate(-50%, -50%).
 * An invisible in-flow copy sizes the wrapper; the glass sits on top of that box.
 */
export function SalonGlass({
  children,
  className,
  cornerRadius = 999,
  overLight = false,
  padding = "0",
  fullWidth = false,
  onClick,
}: Props) {
  const stretch = fullWidth ? "flex w-full" : "inline-flex whitespace-nowrap";

  return (
    <span className={`relative ${stretch} ${className ?? ""}`}>
      <span className={`invisible ${stretch}`} aria-hidden inert>
        {children}
      </span>
      <LiquidGlass
        className="salon-liquid-glass"
        cornerRadius={cornerRadius}
        overLight={overLight}
        padding={padding}
        displacementScale={48}
        blurAmount={0.08}
        saturation={130}
        aberrationIntensity={1.4}
        elasticity={0.22}
        onClick={onClick}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: fullWidth ? "100%" : undefined,
          height: fullWidth ? "100%" : undefined,
        }}
      >
        {children}
      </LiquidGlass>
    </span>
  );
}

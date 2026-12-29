"use client";

/**
 * Adapted from React Bits DotGrid (https://github.com/DavidHDev/react-bits).
 * Canvas dots sit behind the salon story copy and brighten near the pointer.
 */
import { useEffect, useRef } from "react";

type Props = {
  className?: string;
  gap?: number;
  dotSize?: number;
  baseColor?: string;
  activeColor?: string;
};

export function DotGrid({
  className = "",
  gap = 22,
  dotSize = 1.6,
  baseColor = "rgba(113, 113, 122, 0.28)",
  activeColor = "rgba(180, 83, 9, 0.55)",
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999, inside: false };
    let raf = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * gap;
          const y = row * gap;
          const dist = Math.hypot(x - pointer.x, y - pointer.y);
          const glow = pointer.inside && !reduced ? Math.max(0, 1 - dist / 140) : 0;
          ctx.beginPath();
          ctx.fillStyle = glow > 0.04 ? activeColor : baseColor;
          ctx.globalAlpha = 0.55 + glow * 0.45;
          ctx.arc(x, y, dotSize + glow * 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.inside =
        pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height;
    };

    const onLeave = () => {
      pointer.inside = false;
    };

    resize();
    draw();
    if (!reduced) {
      raf = requestAnimationFrame(loop);
    }

    const observer = new ResizeObserver(() => {
      resize();
      draw();
    });
    observer.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [activeColor, baseColor, dotSize, gap]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden
    />
  );
}

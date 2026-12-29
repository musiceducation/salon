"use client";

/**
 * Adapted from React Bits BlurText (https://github.com/DavidHDev/react-bits).
 * CJK titles have no spaces, so this copy splits by character when needed.
 */
import { motion, MotionConfig, type Transition } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { salonEaseOut } from "@/lib/salon-easing";

type Props = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "p" | "span";
  delay?: number;
};

function splitPieces(text: string) {
  if (/\s/.test(text) && !/[\u3400-\u9fff]/.test(text)) {
    return text.split(/(\s+)/).filter(Boolean);
  }
  return Array.from(text);
}

export function BlurText({ text, className = "", as = "p", delay = 28 }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const pieces = useMemo(() => splitPieces(text), [text]);
  const Tag = as;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const transitionFor = (index: number): Transition => ({
    duration: 0.55,
    delay: (index * delay) / 1000,
    ease: salonEaseOut,
  });

  return (
    <MotionConfig reducedMotion="user">
      <Tag ref={ref as never} className={className}>
        <span className="sr-only">{text}</span>
        <span aria-hidden className="inline">
          {pieces.map((piece, index) => (
            <motion.span
              key={`${piece}-${index}`}
              className="inline-block will-change-[transform,filter,opacity]"
              initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
              animate={
                visible
                  ? { opacity: 1, filter: "blur(0px)", y: 0 }
                  : { opacity: 0, filter: "blur(10px)", y: 10 }
              }
              transition={transitionFor(index)}
            >
              {piece === " " ? "\u00A0" : piece}
            </motion.span>
          ))}
        </span>
      </Tag>
    </MotionConfig>
  );
}

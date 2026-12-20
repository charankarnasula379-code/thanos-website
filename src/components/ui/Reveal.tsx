"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** stagger in ms */
  delay?: number;
}

/**
 * Subtle scroll reveal.
 * - Server HTML is fully visible (no JS => no hidden content).
 * - Only hides elements that are clearly below the viewport at mount.
 * - Reveals as soon as the element approaches or is above the viewport (handles anchor jumps & fast scroll).
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.98) return;

    el.classList.add("reveal-pending");
    const show = () => {
      el.classList.remove("reveal-pending");
      el.classList.add("reveal-in");
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          show();
          io.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} style={delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined}>
      {children}
    </div>
  );
}
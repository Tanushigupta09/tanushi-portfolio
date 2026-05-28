"use client";

import { motion } from "framer-motion";
import {
  ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

// SSR-safe layout effect
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
  as?: "div" | "span" | "li";
}

type Phase = "pinned" | "hidden" | "armed";

/**
 * SSR-safe scroll reveal that does not flash.
 *
 * - Elements above the fold at first paint stay visible ("pinned") — no animation, no flicker.
 * - Elements below the fold start hidden and animate in when they enter view.
 */
export function Reveal({
  children,
  delay = 0,
  y = 14,
  className,
  once = true,
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Default to "pinned" so SSR markup is visible. The layout effect demotes
  // below-the-fold elements to "hidden" before paint.
  const [phase, setPhase] = useState<Phase>("pinned");

  useIsoLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const vh = window.innerHeight;
    const aboveFold = rect.top < vh * 0.92;
    if (aboveFold) return; // stay pinned, no animation

    setPhase("hidden");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase("armed");
          if (once) io.disconnect();
        } else if (!once) {
          setPhase("hidden");
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [once]);

  const Tag = motion[as] as typeof motion.div;

  if (phase === "pinned") {
    return (
      <Tag ref={ref} className={className}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref}
      initial={false}
      animate={
        phase === "armed"
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y }
      }
      transition={{ duration: 0.65, ease: [0.2, 0.7, 0.2, 1], delay }}
      className={className}
    >
      {children}
    </Tag>
  );
}

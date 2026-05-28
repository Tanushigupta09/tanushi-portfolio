"use client";

import { motion } from "framer-motion";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface WordsRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

type Phase = "pinned" | "hidden" | "armed";

export function WordsReveal({
  text,
  className,
  delay = 0,
  stagger = 0.04,
}: WordsRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<Phase>("pinned");
  const words = text.split(" ");

  useIsoLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const aboveFold = rect.top < window.innerHeight * 0.92;
    if (aboveFold) return;

    setPhase("hidden");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase("armed");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // Pinned: render flat text — no masks, no transforms, no flicker
  if (phase === "pinned") {
    return (
      <span ref={ref} className={className}>
        {text}
      </span>
    );
  }

  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          className="reveal-mask"
          aria-hidden
          style={{ marginRight: "0.25em" }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            initial={false}
            animate={phase === "armed" ? { y: "0%" } : { y: "110%" }}
            transition={{
              duration: 0.85,
              ease: [0.2, 0.7, 0.2, 1],
              delay: delay + i * stagger,
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

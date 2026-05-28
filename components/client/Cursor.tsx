"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });

  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        "a, button, [data-cursor]"
      ) as HTMLElement | null;
      if (target) {
        setHover(true);
        const l = target.getAttribute("data-cursor-label");
        setLabel(l);
      } else {
        setHover(false);
        setLabel(null);
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  return (
    <>
      <motion.div
        aria-hidden
        className="cursor-dot fixed top-0 left-0 z-[100] pointer-events-none"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      >
        <div
          className="rounded-full bg-ink"
          style={{
            width: hover ? 4 : 6,
            height: hover ? 4 : 6,
            transition: "width 200ms, height 200ms",
          }}
        />
      </motion.div>
      <motion.div
        aria-hidden
        className="cursor-ring fixed top-0 left-0 z-[99] pointer-events-none"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
      >
        <div
          className="rounded-full border border-ink/40 flex items-center justify-center"
          style={{
            width: hover ? 72 : 28,
            height: hover ? 72 : 28,
            backgroundColor: hover ? "rgba(14,14,14,0.04)" : "transparent",
            transition:
              "width 320ms cubic-bezier(0.2,0.7,0.2,1), height 320ms cubic-bezier(0.2,0.7,0.2,1), background-color 320ms",
          }}
        >
          {label && (
            <span className="text-[10px] uppercase tracking-widest text-ink">
              {label}
            </span>
          )}
        </div>
      </motion.div>
    </>
  );
}

"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const TOTAL_MS = 1600;

type Phase = "init" | "counting" | "done";

export function PageIntro() {
  // Start in "init" so SSR and first client render both return null —
  // no hydration mismatch, no stuck "000" flash on refresh.
  const [phase, setPhase] = useState<Phase>("init");
  const [n, setN] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Repeat visit within the same session: skip entirely, don't even mount.
    if (sessionStorage.getItem("tg:intro:played")) {
      setPhase("done");
      return;
    }

    // First visit: lock scroll and run the counter.
    setPhase("counting");
    document.body.style.overflow = "hidden";

    const start = performance.now();
    let raf = 0;

    const tick = (t: number) => {
      const elapsed = t - start;
      const p = Math.min(elapsed / TOTAL_MS, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem("tg:intro:played", "1");
        setTimeout(() => {
          setPhase("done");
          document.body.style.overflow = "";
        }, 400);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {phase === "counting" && (
        <motion.div
          className="fixed inset-0 z-[200] bg-ink text-bone flex flex-col"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.95, ease: [0.7, 0, 0.2, 1] }}
        >
          {/* top bar */}
          <div className="flex justify-between items-center p-6 md:p-10 text-[11px] uppercase tracking-[0.25em]">
            <span>Tanushi&nbsp;/&nbsp;Gupta</span>
            <span className="tab-num">Index · 2024 — Present</span>
          </div>

          {/* center */}
          <div className="flex-1 flex items-end justify-between p-6 md:p-10">
            <div className="font-serif tab-num leading-none text-[28vw] md:text-[20vw]">
              {String(n).padStart(3, "0")}
            </div>
            <div className="hidden md:flex flex-col items-end gap-1 text-[11px] uppercase tracking-[0.25em] pb-6">
              <span>Loading</span>
              <span className="text-bone/50">Six platforms · Three disciplines</span>
            </div>
          </div>

          {/* bottom rail */}
          <div className="h-px bg-bone/20 relative">
            <motion.div
              className="absolute left-0 top-0 h-px bg-bone"
              initial={{ width: "0%" }}
              animate={{ width: `${n}%` }}
              transition={{ ease: "linear", duration: 0.05 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

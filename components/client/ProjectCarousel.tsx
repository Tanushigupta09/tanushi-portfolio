"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface Props {
  images: string[];
  alt: string;
  surface: "web" | "mobile";
  index: string;
  year: string;
  discipline: string;
  intervalMs?: number;
}

export function ProjectCarousel({
  images,
  alt,
  surface,
  index,
  year,
  discipline,
  intervalMs = 3800,
}: Props) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (images.length <= 1 || paused || reduced.current) return;
    const id = setInterval(() => {
      setI((prev) => (prev + 1) % images.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [images.length, paused, intervalMs]);

  return (
    <div
      className={`relative overflow-hidden ${
        surface === "mobile" ? "bg-ink" : "bg-ink/[0.04]"
      } aspect-[4/3]`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={`${i}-${images[i]}`}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.005 }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={images[i]}
            alt={`${alt} — ${i + 1} / ${images.length}`}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className={
              surface === "mobile"
                ? "object-contain p-4"
                : "object-cover object-top"
            }
            priority={i === 0 && index === "01"}
          />
        </motion.div>
      </AnimatePresence>

      {/* corner meta */}
      <div className="absolute inset-x-0 top-0 flex justify-between p-3 text-[10px] uppercase tracking-[0.18em] font-mono text-bone pointer-events-none">
        <span style={{ textShadow: "0 1px 6px rgba(0,0,0,0.45)" }}>
          {index} / {discipline}
        </span>
        <span
          className="tab-num"
          style={{ textShadow: "0 1px 6px rgba(0,0,0,0.45)" }}
        >
          {year}
        </span>
      </div>

      {/* dots */}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Show image ${idx + 1}`}
              onClick={() => setI(idx)}
              className="h-1 transition-all duration-500"
              style={{
                width: idx === i ? 18 : 6,
                backgroundColor: idx === i ? "#f1efe9" : "rgba(241,239,233,0.45)",
              }}
            />
          ))}
        </div>
      )}

      {/* counter */}
      {images.length > 1 && (
        <div
          className="absolute bottom-3 right-3 text-[10px] uppercase tracking-[0.2em] font-mono text-bone tab-num pointer-events-none"
          style={{ textShadow: "0 1px 6px rgba(0,0,0,0.45)" }}
        >
          {String(i + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </div>
      )}
    </div>
  );
}

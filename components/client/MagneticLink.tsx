"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { ReactNode, useRef } from "react";

interface MagneticLinkProps {
  children: ReactNode;
  href?: string;
  className?: string;
  strength?: number;
  cursorLabel?: string;
  target?: string;
  rel?: string;
}

export function MagneticLink({
  children,
  href,
  className,
  strength = 0.3,
  cursorLabel,
  target,
  rel,
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor
      data-cursor-label={cursorLabel}
      target={target}
      rel={rel}
      style={{ x: sx, y: sy, display: "inline-block" }}
    >
      {children}
    </motion.a>
  );
}

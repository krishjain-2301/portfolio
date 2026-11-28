"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const dx = useSpring(x, { stiffness: 800, damping: 36, mass: 0.3 });
  const dy = useSpring(y, { stiffness: 800, damping: 36, mass: 0.3 });
  const glowX = useSpring(x, { stiffness: 60, damping: 20 });
  const glowY = useSpring(y, { stiffness: 60, damping: 20 });

  const [hovering, setHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    setEnabled(true);
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement;
      setHovering(!!t.closest("a, button, .tag, [data-cursor]"));
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      {/* soft trailing glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[55] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          x: glowX,
          y: glowY,
          background:
            "radial-gradient(circle, rgba(255,255,255,0.06), transparent 62%)",
        }}
      />

      {/* crosshair reticle */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[61] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{ x: dx, y: dy }}
        animate={{ scale: hovering ? 1.4 : 1, rotate: hovering ? 45 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      >
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="white" strokeWidth="1.2">
          <line x1="15" y1="1.5" x2="15" y2="8" />
          <line x1="15" y1="22" x2="15" y2="28.5" />
          <line x1="1.5" y1="15" x2="8" y2="15" />
          <line x1="22" y1="15" x2="28.5" y2="15" />
          <circle cx="15" cy="15" r="5.5" strokeOpacity="0.9" />
          <circle cx="15" cy="15" r="1" fill="white" stroke="none" />
        </svg>
      </motion.div>
    </>
  );
}

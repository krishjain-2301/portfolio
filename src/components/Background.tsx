"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function Background() {
  const { scrollYProgress } = useScroll();
  // gentle parallax drift so the scene feels alive without moving much
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black"
    >
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 bg-cover bg-[center_bottom] bg-no-repeat"
      >
        <div
          className="absolute inset-0 bg-cover bg-[center_bottom] bg-no-repeat"
          style={{ backgroundImage: "url('/bg.png')" }}
        />
      </motion.div>

      {/* readability overlays */}
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.55)_0%,transparent_22%,transparent_60%,rgba(0,0,0,0.5)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_45%,transparent_45%,rgba(0,0,0,0.6)_100%)]" />

      {/* top highlight line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </div>
  );
}

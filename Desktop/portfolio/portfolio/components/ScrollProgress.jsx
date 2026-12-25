"use client";

import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";

// Reading-progress bar; MotionConfig also makes every animation respect reduced motion.
export default function MotionRoot({ children }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-signal-cyan via-signal-violet to-signal-amber"
      />
      {children}
    </MotionConfig>
  );
}

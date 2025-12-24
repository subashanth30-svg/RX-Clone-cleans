
// src/components/IdleFloat.jsx
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Infinite vertical float with per-instance tuning.
 * - speed: "normal" | "fast" | "faster" (mapped to durations)
 * - amplitude: px travel (up/down)
 * - phaseDelay: start offset to desynchronize multiple instances
 * - repeatDelay: small pause between loops (reduces “nervous” feel)
 * - ease: custom easing curve (default is a smooth cubic)
 */
const DURATIONS = {
  normal: 3.2,
  fast: 1.4,
  faster: 0.9,
};

const IdleFloat = ({
  children,
  speed = "normal",
  amplitude = 4,
  phaseDelay = 0,
  repeatDelay = 0,
  ease = [0.4, 0, 0.2, 1],
  className = "",
  style = {},
}) => {
  const prefersReducedMotion = useReducedMotion();
  const duration = DURATIONS[speed] ?? DURATIONS.normal;
  const shouldFloat = !prefersReducedMotion;

  return (
    <motion.div
      className={className}
      style={{ willChange: "transform", transform: "translateZ(0)", ...style }}
      initial={{ y: 0 }}
      animate={
        shouldFloat
          ? { y: [0, -amplitude, 0, amplitude, 0] } // symmetric infinite loop
          : { y: 0 }
      }
      transition={
        shouldFloat
          ? {
              duration,
              repeat: Infinity,
              repeatDelay,
              ease,
              delay: phaseDelay,
            }
          : { duration: 0 }
      }
    >
      {children}
    </motion.div>
  );
};

export default IdleFloat;

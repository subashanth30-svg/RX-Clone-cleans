import React from "react";
import { motion } from "framer-motion";

const Dot = ({
  size = 6,            // diameter in px
  color = "black",      // dot color
  delay = 0,            // animation delay
  className = "",       // optional additional Tailwind classes
}) => {
  return (
    <motion.span
      // Animation: start below, rise fast, settle
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: [50, -30, 0], opacity: [0, 1, 1] }}
      transition={{
        delay,
        duration: 1.6,
        times: [0, 0.35, 1],
        ease: [
          [0.16, 1, 0.3, 1],  // fast rise ease
          [0.22, 1, 0.36, 1], // smooth settle
        ],
      }}
      viewport={{ once: true, amount: 0.25 }}
      // Styles for the dot
      style={{
        display: "inline-block",
        width: size,
        height: size,
        backgroundColor: color,
        borderRadius: "50%",
        marginLeft: "2px",
        verticalAlign: "baseline",
        willChange: "transform, opacity",
        transform: "translateY(-2px)", // <-- automatic 2px upward nudge
      }}
      className={className}
    />
  );
};

export default Dot;

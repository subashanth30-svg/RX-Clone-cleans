
// src/components/AnimatedUnderline.jsx (or wherever it lives)
import React from "react";
import { motion } from "framer-motion";

/**
 * AnimatedUnderline
 * - Draws L→R twice (with invisible reset) when in view.
 * - 'offset' controls how close the underline sits under the text.
 */
const AnimatedUnderline = ({
  width = "100%",
  height = 2,
  color = "#fff",
  once = true,
  amount = 1,
  delay = 0,
  duration = 1,
  offset = "-0.1em", // ✅ reduce this magnitude to bring closer; e.g. "-0.1em" or "-2px"
}) => {
  return (
    <motion.div
      className="absolute left-0"
      style={{ width, height, backgroundColor: color, bottom: offset }}
      initial={{ scaleX: 0, originX: 0, opacity: 1 }}
      whileInView={{
        scaleX: [0, 1, 0, 1],
        opacity: [1, 1, 0, 1], // invisible reset between draws
        originX: 0,
      }}
      transition={{
        duration,
        ease: "easeInOut",
        times: [0, 0.49, 0.51, 1],
        delay,
      }}
      viewport={{ once, amount }}
    />
  );
};

export default AnimatedUnderline;


import React, { useState } from "react";
import { motion } from "framer-motion";

const Header2 = ({
  label = "text",
  highlight = "",
  labelSize = "text-xs",
  highlightSize = "text-4xl",
  color = "text-gray-800",
  align = "left",
  className = "",
}) => {
  const [underlineStart, setUnderlineStart] = useState(false);

  const alignmentClass =
    align === "center"
      ? "justify-center text-center"
      : align === "right"
      ? "justify-end text-right"
      : "justify-start text-left";

  // Single variant for both texts: left -> right
  const slideInLeft = {
    hidden: { opacity: 0, x: -240 },
    visible: { opacity: 1, x: 0 },
  };

  // Underline draw animation (width: 0% -> 100%)
  const underlineVariants = {
    hidden: { width: "0%" },
    visible: { width: "100%" },
  };

  return (
    <div className={`flex ${color} ${alignmentClass} ${className}`}>
      {/* Parent controls in-view so both children animate together */}
      <motion.div
        className="flex items-center gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Label wrapper (with single animated underline) */}
        <div className="flex items-center relative">
          {/* Small text (left -> right) */}
          <motion.span
            className={`${labelSize} font-[Nunito] mt-4`}
            variants={slideInLeft}
            transition={{ duration: 0.6, ease: "easeOut" }}
            onAnimationComplete={() => setUnderlineStart(true)} // ⬅️ start underline after text finishes
          >
            {label}
          </motion.span>

          {/* Animated underline overlay — single underline */}
          <motion.span
            className="absolute left-0"
            style={{
              bottom: "0.15rem",               // sits close to baseline
              height: "1px",
              backgroundColor: "currentColor", // matches text color
            }}
            variants={underlineVariants}
            initial="hidden"
            animate={underlineStart ? "visible" : "hidden"} // ⬅️ controlled by label completion
            transition={{ duration: 1.0, ease: "easeInOut" }}
          />
        </div>

        {/* Highlight wrapper */}
        <div className="flex items-center">
          {/* Big text (left -> right, same timing) */}
          <motion.span
            className={`${highlightSize} bodoni-moda`}
            variants={slideInLeft}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {highlight}
          </motion.span>
               </div>
      </motion.div>
    </div>
  );
};





export default Header2;

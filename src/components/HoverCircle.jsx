
// src/components/HoverCircle.jsx
import React, { useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import ThinArrow from "./ThinArrow";

const HoverCircle = ({
  size = 120,
  bgColor = "#000",
  iconColor = "#fff",
  opacity = 1,
  withShadow = true,
  zIndex = 30,
  // Motion tuning
  stiffness = 170,
  damping = 22,
}) => {
  const [hover, setHover] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth follow
  const springX = useSpring(mouseX, { stiffness, damping });
  const springY = useSpring(mouseY, { stiffness, damping });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - size / 2);
    mouseY.set(e.clientY - rect.top - size / 2);
  };

  return (
    <div
      className="absolute top-0 left-0 w-full h-full"
      style={{ zIndex }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <AnimatePresence>
        {hover && (
          <motion.div
            className="absolute flex items-center justify-center"
            style={{ x: springX, y: springY }}
            initial={{ width: 0, height: 0, opacity: 0 }}
            animate={{ width: size, height: size, opacity }}
            exit={{ width: 0, height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {/* Single circle */}
            <motion.div
              className={`absolute rounded-full ${withShadow ? "shadow-lg" : ""}`}
              style={{ width: size, height: size, backgroundColor: bgColor }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            />

            {/* Center arrow (no rotation) */}
            <motion.div
              className="relative z-10 flex items-center justify-center"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <ThinArrow
                color={iconColor}
                strokeWidth={1}
                width={22}
                height={24}
                headSize={3.5}
                angle={-20}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HoverCircle;

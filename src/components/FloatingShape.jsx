// FloatingShape.jsx
import React from 'react';
import { motion } from 'framer-motion';

const FloatingShape = ({
  size = 120,        
  color = '#6366F1', 
  text = '',
  delay = 0,        // floating delay
}) => {
  return (
    <motion.div
      animate={{ y: [0, -15, 0] }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
      style={{
        width: size,
        height: size,
        backgroundColor: color,
      }}
      className=" playfair
        rounded-full
        flex
        items-center
        justify-start
        shadow-xs
        text-white
        
        select-none
        px-10
        relative
      "
    >
      {text && (
        <div className="relative">
          <span className="text-[6px]">{text}</span>

          {/* Tricky Animated Underline: draw → fast blink 3x → erase left to right */}
          <motion.span
            className="absolute left-0 bottom-0 h-[0.5px] bg-white"
            initial={{ width: 0, opacity: 1 }}
            animate={{
              width: [
                '0%',    // start drawing
                '100%',  // fully drawn
                '100%',  // blink1 off
                '100%',  // blink1 on
                '100%',  // blink2 off
                '100%',  // blink2 on
                '100%',  // blink3 off
                '100%',  // blink3 on
                '0%',    // erase left to right
                '0%',    // pause
              ],
              opacity: [
                1,   // drawing
                1,   // full
                0,   // blink1 off
                1,   // blink1 on
                0,   // blink2 off
                1,   // blink2 on
                0,   // blink3 off
                1,   // blink3 on
                1,   // erasing
                1,   // pause
              ],
            }}
            transition={{
              times: [0, 0.2, 0.23, 0.26, 0.29, 0.32, 0.35, 0.38, 0.65, 1],
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.5,
            }}
          />
        </div>
      )}
    </motion.div>
  );
};

export default FloatingShape;

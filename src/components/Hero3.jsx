// src/components/Hero3.jsx
import React from "react";
import { motion } from "framer-motion";

// Reusable motion span for staggered animations
const AnimatedSpan = ({ children, x = 0, delay = 0, className = "" }) => (
  <motion.span
    className={className}
    initial={{ x, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ delay, duration: 0.3 }}
  >
    {children}
  </motion.span>
);

const Hero3 = () => {
  const fastTransition = { duration: 0.4, ease: "easeOut" };

  return (
    <div
      className="w-full h-[87vh] grid grid-cols-18 bg-black relative font-cinzel text-white"
      style={{ gridTemplateRows: "22vh 15vh 15vh 18vh auto" }}
    >
      {/* Left dots */}
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute hidden sm:flex z-50"
        style={{ bottom: "35vh", left: "5vw", transform: "translateX(-50%)" }}
      >
        <div className="flex items-center">
          <span className="text-[2.1rem] leading-none text-white mr-[-0.1rem]">•</span>
          <span className="text-[2.1rem] leading-none text-white">•</span>
          <span className="text-[2.1rem] leading-none text-white/30 ml-[1px]">•</span>
        </div>
      </motion.div>

      {/* First heading (Left) */}
      <div className="col-start-4 col-span-5 row-start-1 row-span-2 flex items-center">
        <motion.h1
          initial={{ x: 1000, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={fastTransition}
          className="bodoni-moda text-7xl flex flex-row items-center whitespace-nowrap"
        >
          <AnimatedSpan className="mr-4" x={60} delay={0.15}>
            Faith
          </AnimatedSpan>
          <AnimatedSpan
            className="text-[0.8125rem] inline-block mt-5 whitespace-nowrap"
            x={60}
            delay={0.25}
          >
            in Jesus guides us with grace
            <motion.div
              className="h-[0.1rem] bg-white mt-0.5"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.5, duration: 0.3, ease: "easeOut" }}
            />
          </AnimatedSpan>
        </motion.h1>
      </div>

      {/* Center heading */}
      <div className="col-start-8 col-span-5 row-start-2 row-span-2 flex justify-center items-center">
        <motion.h1
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="bodoni-moda text-7xl text-center flex flex-row items-center whitespace-nowrap"
        >
          <AnimatedSpan className="mr-2" x={30} delay={0.2}>
            Christ
          </AnimatedSpan>
          <AnimatedSpan x={30} delay={0.35}>
            Lives
          </AnimatedSpan>
        </motion.h1>
      </div>

      {/* Third heading (Right) */}
      <div className="col-start-12 col-span-5 row-start-3 row-span-2 -mt-5 flex justify-end items-center">
        <motion.h1
          initial={{ x: -1000, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={fastTransition}
          className="bodoni-moda text-7xl text-right flex flex-row items-center whitespace-nowrap"
          style={{ textShadow: "0 0 8px rgba(255,255,255,0.5)" }}
        >
          <AnimatedSpan
            className="text-[0.825rem] inline-block mr-4 mt-5 whitespace-nowrap"
            x={-60}
            delay={0.15}
          >
            His love never fails and fade
            <motion.div
              className="h-[0.1rem] bg-white mt-0.5"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.55, duration: 0.15, ease: "easeOut" }}
            />
          </AnimatedSpan>
          <AnimatedSpan className="mt-1" x={-60} delay={0.25}>
            Hopes.
          </AnimatedSpan>
        </motion.h1>
      </div>

      {/* Signature */}
      <motion.h1 className="signature text-white absolute bottom-2 right-6 text-sm whitespace-nowrap">
        JesusSaves
      </motion.h1>
    </div>
  );
};

export default Hero3;

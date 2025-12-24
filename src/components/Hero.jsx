import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import FloatingShape from "./FloatingShape";
import Header1 from "./Header1";

/**
 * Hero Component
 * @param {Object} headerData - Header text object: { discoverText, paragraphTop, paragraphBottom, whoWeAreText }
 */
const Hero = ({ headerData }) => {
  const [showShapes, setShowShapes] = useState(false);
  const reduceMotion = useReducedMotion();
  const STAGGER = 0.35;

  // Show shapes after delay
  useEffect(() => {
    const t = setTimeout(() => setShowShapes(true), 1600);
    return () => clearTimeout(t);
  }, []);

  // Animation variant for FloatingShapes
  const slideUpFade = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : "85vh", filter: "blur(2px)" },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: reduceMotion
        ? { duration: 0.25 }
        : {
            y: { type: "tween", duration: i === 0 ? 0.95 : 1.15, ease: [0.22, 1, 0.36, 1], delay: i * STAGGER },
            opacity: { duration: 0.6, delay: i * STAGGER, ease: "easeOut" },
            filter: { duration: 0.5, delay: i * STAGGER, ease: "easeOut" },
          },
    }),
  };

  return (
    <div className="relative w-full bg-white mt-5 h-[80vh] md:h-[140vh]">

      {/* ---------------------- Desktop / Tablet Shapes ---------------------- */}
      <div className="absolute inset-0 z-0 hidden md:block pointer-events-none">
        {showShapes && (
          <>
            {/* RIGHT BLACK HALF */}
            <motion.div
              className="absolute"
              style={{ top: "calc(50% - 30vh)", right: 0, width: "100px", height: "200px" }}
              variants={slideUpFade}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              <FloatingShape
                size={195}
                color="#000000"
                text="DRAG ME"
                style={{
                  clipPath: "inset(0 50% 0 0)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-start",
                  paddingLeft: "5px",
                }}
                enableFloat={!reduceMotion}
                floatAmplitude={6}
                floatDuration={0.9}
                phaseDelay={0}
                ease="linear"
                underline
                underlineAnimated
                underlinePhaseDelay={0.18}
              />
            </motion.div>

            {/* MIDDLE */}
            <motion.div
              className="absolute"
              style={{ top: "calc(50% - 30vh)", left: "54.5vw" }}
              variants={slideUpFade}
              initial="hidden"
              animate="visible"
              custom={1}
            >
              <FloatingShape size={195} color="rgba(0,0,0,0.1)" enableFloat={!reduceMotion} floatAmplitude={4} floatDuration={1.8} phaseDelay={0.35} ease={[0.4, 0, 0.2, 1]} />
            </motion.div>

            {/* LEFT */}
            <motion.div
              className="absolute"
              style={{ top: "calc(50% - 30vh)", left: "32.5vw" }}
              variants={slideUpFade}
              initial="hidden"
              animate="visible"
              custom={2}
            >
              <FloatingShape size={195} color="rgba(0,0,0,0.1)" enableFloat={!reduceMotion} floatAmplitude={5} floatDuration={1.1} phaseDelay={0.7} ease={[0.4, 0, 0.2, 1]} />
            </motion.div>
          </>
        )}
      </div>

      {/* ---------------------- Mobile Shapes ---------------------- */}
      <div className="absolute inset-0 z-0 block md:hidden pointer-events-none">
        {showShapes && (
          <>
            {/* TOP RIGHT BLACK */}
            <motion.div
              className="absolute"
              style={{ top: "20px", right: 0, width: "90px", height: "180px" }}
              variants={slideUpFade}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              <FloatingShape
                size={160}
                color="#000000"
                text="DRAG ME"
                style={{ clipPath: "inset(0 50% 0 0)", display: "flex", alignItems: "center", paddingLeft: "6px" }}
                enableFloat={!reduceMotion}
                floatAmplitude={6}
                floatDuration={1.0}
                phaseDelay={0}
                ease="linear"
                underline
                underlineAnimated
                underlinePhaseDelay={0.18}
              />
            </motion.div>

            {/* BOTTOM LEFT */}
            <motion.div
              className="absolute"
              style={{ bottom: "18px", left: "12px", width: "160px", height: "160px" }}
              variants={slideUpFade}
              initial="hidden"
              animate="visible"
              custom={1}
            >
              <FloatingShape size={160} color="rgba(0,0,0,0.12)" enableFloat={!reduceMotion} floatAmplitude={4} floatDuration={1.8} phaseDelay={0.5} style={{ display: "block" }} />
            </motion.div>
          </>
        )}
      </div>

      {/* ---------------------- HERO CONTENT ---------------------- */}
      <div className="relative z-10 w-full">
        <div className="absolute sm:top-[24.5vh] md:top-[34.5vh] left-1/2 -translate-x-1/2 w-full">
          <Header1 data={headerData} />
        </div>
      </div>

      {/* ---------------------- Mobile Order Button ---------------------- */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-[10vh] z-20 block md:hidden">
        <button type="button" className="px-7 py-3 bg-black text-white text-xs tracking-wide shadow-md active:scale-[0.98]">
          Order
        </button>
      </div>
    </div>
  );
};

export default Hero;

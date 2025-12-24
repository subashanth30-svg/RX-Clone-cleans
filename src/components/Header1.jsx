import React from "react";
import PropTypes from "prop-types";
import { motion, MotionConfig } from "framer-motion";

const Header1 = ({ data }) => {
  const { discoverText, paragraphTop, paragraphBottom, whoWeAreText } = data;

  return (
    <MotionConfig transition={{ type: "spring", stiffness: 180, damping: 26, mass: 0.9 }}>
      <div className="w-full px-6">

        {/* -------- Row 1 -------- */}
        <div className="flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-[auto_auto] items-stretch md:gap-15 gap-6">
            <div className="flex items-center">
              <motion.p
                className="bodoni-moda text-[2.4rem] md:text-[7rem] leading-tight transform-gpu will-change-transform"
                initial={{ x: 880, opacity: 0, skewX: -6 }}
                animate={{ x: 0, opacity: 1, skewX: 0 }}
                transition={{
                  x: { type: "spring", stiffness: 180, damping: 26, mass: 0.9 },
                  opacity: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] },
                  skewX: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                }}
              >
                {discoverText}
              </motion.p>
            </div>

            <div className="flex items-center mt-6 md:mt-8">
              <motion.p
                className="font-[nunito] text-gray-800 text-[12px] md:text-[11px] w-full md:w-[350px] tracking-wider"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
              >
                {paragraphTop}
              </motion.p>
            </div>
          </div>
        </div>

        {/* -------- Row 2 -------- */}
        <div className="flex justify-center mt-[-20px] md:mt-[-30px]">
          <div className="grid grid-cols-1 md:grid-cols-[auto_auto] items-stretch md:gap-10 gap-6">
            <div className="hidden md:flex items-center">
              <motion.p
                className="font-[nunito] text-[12px] md:text-[11px] text-gray-800 w-full md:w-[335px] tracking-wider mt-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
              >
                {paragraphBottom}
              </motion.p>
            </div>

            <div className="hidden md:flex items-center">
              <motion.p
                className="bodoni-moda text-[2.2rem] md:text-[7rem] leading-tight tracking-tighter transform-gpu will-change-transform"
                initial={{ x: -880, opacity: 0, skewX: -10 }}
                animate={{ x: 0, opacity: 1, skewX: 0 }}
                transition={{
                  x: { type: "spring", stiffness: 180, damping: 26, mass: 0.9 },
                  opacity: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
                  skewX: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                }}
              >
                {whoWeAreText}
              </motion.p>
            </div>
          </div>
        </div>

      </div>
    </MotionConfig>
  );
};

Header1.propTypes = {
  data: PropTypes.shape({
    discoverText: PropTypes.string,
    paragraphTop: PropTypes.string,
    paragraphBottom: PropTypes.string,
    whoWeAreText: PropTypes.string,
  }).isRequired,
};

export default Header1;

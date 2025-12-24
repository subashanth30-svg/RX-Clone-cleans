// FooterEnd2.jsx
import React, { useState } from 'react';
import { Images } from '../assets/assets.js';
import LetterBox from './LetterBox';
import { motion } from 'framer-motion';

const FooterEnd2 = () => {
  const [showNextAnimation, setShowNextAnimation] = useState(false);

  return (
    <div className="relative h-[140vh] bg-black px-[12vh] py-[20vh] box-border overflow-visible">
      {/* Background image section */}
      <img
        src={Images.Footer1}
        alt="Footer"
        className="h-[100vh] w-full object-cover z-0"
      />

      {/* LetterBox: centered horizontally; 75% above into FooterEnd1 */}
      <div
        className="absolute top-0 left-0 right-0 z-30 -translate-y-[67%]"
      >
        <div className="mx-auto w-[89vw]">
          <LetterBox
            onAnimationComplete={() => {
              // Trigger the next animation once LetterBox finishes
              setShowNextAnimation(true);
            }}
          />
        </div>
      </div>

      {/* NEXT ANIMATION */}
      {showNextAnimation && (
        <motion.div
          className="absolute top-[50%] left-0 right-0 mx-auto w-[80%] h-24 bg-white rounded-lg"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          {/* You can replace this with your actual animation component */}
          <p className="text-center text-black font-bold text-lg">Next Animation!</p>
        </motion.div>
      )}
    </div>
  );
};

export default FooterEnd2;

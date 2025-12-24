
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import LetterEmail from './LetterEmail';
import ThinArrow from '../components/ThinArrow';

const LetterBox = () => {
  const TARGET_PX = 354;
  const [heightVh, setHeightVh] = useState(0);
  const [circleDone, setCircleDone] = useState(false);

  useEffect(() => {
    const updateHeight = () => {
      const vh = (TARGET_PX / window.innerHeight) * 100;
      setHeightVh(vh);
    };
    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  // Animation variants
  const parentVariants = {
    hidden: {},
    visible: {
      transition: {
        // optional sequencing across children (we’ll still gate the arrow with circleDone)
        staggerChildren: 0.18,
      },
    },
  };

  const circleVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 },
  };

  const arrowVariants = {
    hidden: { opacity: 0, x: -12 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <motion.div
      className="bg-white relative overflow-visible"
      style={{ height: `${heightVh}vh`, width: '89vw' }}
      variants={parentVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      {/* Gray circle — slides in L→R, and when it finishes, trigger the arrow */}
      <motion.div
        className="absolute w-[130px] h-[130px] bg-gray-100 rounded-full bottom-[35px] right-[107px] z-0"
        variants={circleVariants}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        onAnimationComplete={() => setCircleDone(true)}
      />

      {/* H1 text */}
      <h1 className="absolute top-[80px] left-[167px] text-gray-700 text-3xl font-semibold nunito z-10">
        <span>Give an email,</span>
        <br />
        <span>get the newsletter</span>
      </h1>

      {/* Bottom 3-dot indicator */}
      <div className="absolute flex bottom-[74px] left-[167px] z-10">
        <div className="w-[0.5rem] h-[0.5rem] bg-black rounded-full mr-[2px]" />
        <div className="w-[0.5rem] h-[0.5rem] bg-black rounded-full mr-[5px]" />
        <div className="w-[0.5rem] h-[0.5rem] bg-gray-400 rounded-full" />
      </div>

      {/* LetterEmail positioned bottom-right */}
      <div className="absolute bottom-[75px] right-[145px] z-10">
        <LetterEmail />
      </div>

      {/* ThinArrow — waits for circleDone before animating */}
      <motion.div
        className="absolute bottom-[85px] right-[155px] z-10"
        variants={arrowVariants}
        initial="hidden"
        animate={circleDone ? 'visible' : 'hidden'}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <ThinArrow
          color="currentColor"
          strokeWidth={1}
          width={22}
          height={24}
          headSize={3.5}
          angle={-15}
        />
      </motion.div>
    </motion.div>
  );
};

export default LetterBox;

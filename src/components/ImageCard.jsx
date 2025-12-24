import React from "react";
import { motion } from "framer-motion";
import HoverCircle from "./HoverCircle";

const ImageCard = ({
  img,
  title,
  subtitle,
  overlay = [],
  titleColor = "text-black",
  subtitleColor = "text-gray-700",
  overlayColors = [],
}) => {
  // Text slide-in variants
  const textVariants = {
    hidden: { x: -100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 1, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      className="flex flex-col space-y-3"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* IMAGE */}
      <motion.div
        className="relative w-[38vw] h-[24vw]  overflow-hidden"
        initial={{ scale: 1, opacity: 1 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <img className="w-full h-full object-cover" src={img} alt="Card Image" />
        <div className="absolute top-0 left-0 w-full h-full">
          <HoverCircle
            size={120}
            bgColor="#fff"
            iconColor="#000"
            zIndex={30}
          />
        </div>
      </motion.div>

      {/* TEXT CONTENT */}
      <motion.div
        className="flex justify-between text-xs px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ delay: 0.5 }}
      >
        {/* Left Text */}
        <motion.div
          className="flex flex-col text-left leading-tight gap-1"
          variants={textVariants}
        >
          <p className={`mt-2 text-sm nunito ${titleColor}`}>{title}</p>
          <p className={`text-[0.625rem] ${subtitleColor}`}>{subtitle}</p>
        </motion.div>

        {/* Right Overlay */}
        <div className="flex flex-col text-left pt-1 text-wider text-[0.625rem] font-[650] mt-1.5 nunito">
          {overlay.map((line, i) => (
            <p
              key={i}
              className={`leading-[1] ${overlayColors[i] ? overlayColors[i] : "text-black"}`}
            >
              {line}
            </p>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ImageCard;

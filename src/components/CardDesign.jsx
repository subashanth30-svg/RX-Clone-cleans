
// src/components/CardDesign.jsx
import React from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import HoverCircle from "./HoverCircle";

const CardDesign = ({
  className = "",
  // Mobile ~90% of desktop in real pixels (no transform scaling)
  cardWidth = "w-[216px] md:w-[240px]",   // 240 -> 216 on mobile
  cardHeight = "h-[290px] md:h-[322px]",  // 322 -> 290 on mobile
  bg = "bg-white",
  imgSrc = "",
  imgAlt = "Card image",
  text = "Your text here",
  // Slightly wider on mobile to avoid too-tight wrapping, then match desktop
  textClassName = "text-gray-900 text-[10px] nunito",
  // Smaller image on mobile, original size on desktop
  imgClassName = "w-[80px] h-[80px] md:w-[90px] md:h-[90px] object-cover",
  slot = null,
  delay = 0,
  duration = 0.6,
  threshold = 0.25,
  once = true,
  showHoverCircle = true,
  hoverCircleSize = 140,
}) => {
  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ duration, delay, ease: "easeOut" }}
      viewport={{ amount: threshold, once }}
      className={`relative overflow-hidden ${cardWidth} ${cardHeight} ${bg} ${className} mx-auto md:mx-0`}
      style={{ willChange: "transform, opacity" }}
    >
      {/* Hover circle: desktop only */}
      {showHoverCircle && (
        <div className="hidden md:block">
          <HoverCircle
            size={hoverCircleSize}
            bgColor="#000"
            iconColor="#fff"
            zIndex={30}
          />
        </div>
      )}

      {/* Image: centered on mobile, original offsets on desktop */}
      {imgSrc && (
        <motion.img
          src={imgSrc}
          alt={imgAlt}
          className={`
            absolute
            top-8 left-1/2 -translate-x-1/2
            md:top-[36px] md:left-[55px] md:translate-x-0
            ${imgClassName}
          `}
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{
            duration: Math.max(0.4, duration - 0.2),
            delay: delay + 0.05,
            ease: "easeOut",
          }}
          viewport={{ amount: threshold, once }}
          style={{ willChange: "transform, opacity" }}
        />
      )}

      {/* Bottom text: centered on mobile, original offsets on desktop */}
      <motion.div
        className={`
          absolute
          bottom-4 left-1/2 -translate-x-1/2 text-center
          md:bottom-[26px] md:left-[35px] md:translate-x-0 md:text-left
          w-[120px] md:w-[112px]
          ${textClassName}
        `}
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{
          duration: Math.max(0.4, duration - 0.1),
          delay: delay + 0.1,
          ease: "easeOut",
        }}
        viewport={{ amount: threshold, once }}
        style={{ willChange: "transform, opacity" }}
      >
        {text}
      </motion.div>

      {/* Optional slot (e.g., arrow): mobile practical position, desktop original */}
      {slot && (
        <motion.div
          className="
            absolute
            bottom-4 right-4
            md:bottom-[36px] md:right-[25px]
          "
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{
            duration: Math.max(0.4, duration - 0.1),
            delay: delay + 0.15,
            ease: "easeOut",
          }}
          viewport={{ amount: threshold, once }}
          style={{ willChange: "transform, opacity" }}
        >
          {slot}
        </motion.div>
      )}
    </motion.div>
  );
};

CardDesign.propTypes = {
  className: PropTypes.string,
  cardWidth: PropTypes.string,
  cardHeight: PropTypes.string,
  bg: PropTypes.string,
  imgSrc: PropTypes.string,
  imgAlt: PropTypes.string,
  text: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  textClassName: PropTypes.string,
  imgClassName: PropTypes.string,
  slot: PropTypes.node,
  delay: PropTypes.number,
  duration: PropTypes.number,
  threshold: PropTypes.number,
  once: PropTypes.bool,
  showHoverCircle: PropTypes.bool,
  hoverCircleSize: PropTypes.number,
};

export default CardDesign;

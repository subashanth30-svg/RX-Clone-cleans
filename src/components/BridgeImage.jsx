
// BridgeImage.jsx
import React from "react";
import { motion } from "framer-motion";
import HoverCircle from "./HoverCircle";
import WatermarkImage from "./WatermarkImage";

const BridgeImage = ({
  src,
  alt = "Decorative image",
  // Layout controls
  widthClass = "w-[80%]",          // Tailwind class for width
  aspectClass = "aspect-[16/9]",   // Aspect ratio; adjust to your asset
  top,
  left,
  right,
  bottom,
  marginTop,
  zIndex = 10,
  // Optional overlay content
  title,
  subtitle,
  overlay = [],
}) => {
  return (
    <motion.div
      className={`absolute ${widthClass} ${aspectClass} cursor-pointer`}
      style={{
        top,
        left,
        right,
        bottom,
        marginTop,
        transformOrigin: "center center",
        zIndex,
      }}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      {/* Image fills the wrapper via absolute + object-cover */}
      <div className="relative w-full h-full overflow-hidden rounded-none">
        <WatermarkImage
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Optional overlay text (if you pass title/subtitle/overlay) */}
        {(title || subtitle || overlay?.length) && (
          <div className="absolute left-4 bottom-4 text-white drop-shadow-md">
            {title && <p className="text-base font-semibold">{title}</p>}
            {subtitle && <p className="text-xs opacity-90">{subtitle}</p>}
            {overlay?.length > 0 && (
              <div className="mt-2 space-y-0.5 text-[0.7rem] leading-tight">
                {overlay.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            )}
          </div>
        )}

         <div className="absolute inset-0 z-30">
    <HoverCircle
            size={120}
            bgColor="#ffffff"
            iconColor="#000"
            zIndex={30}
          />
  </div>

      </div>
    </motion.div>
  );
};

export default BridgeImage;

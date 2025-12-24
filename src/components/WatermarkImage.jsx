// src/components/WatermarkImage.jsx
import React, { useRef, useEffect, useState } from "react";

const WatermarkImage = ({
  src,
  alt = "",
  className = "",
  logoText = "JesusSaves",
}) => {
  const containerRef = useRef(null);
  const [bigImage, setBigImage] = useState(false);

  useEffect(() => {
    const checkSize = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        const vw50 = window.innerWidth * 0.5; // 50vw
        setBigImage(width > vw50);
      }
    };

    checkSize();
    window.addEventListener("resize", checkSize);

    return () => window.removeEventListener("resize", checkSize);
  }, []);

  return (
    <div ref={containerRef} className={`relative w-fit h-fit ${className}`}>
      {/* Image */}
      <img src={src} alt={alt} className="w-full h-full object-cover block" />

      {/* Watermark Text */}
      <span
        className={`
          absolute bottom-1 right-2 
          text-white 
          opacity-70 
          font-semibold 
          signature 
          pointer-events-none
          ${bigImage ? "text-lg" : "text-sm"}
        `}
      >
        {logoText}
      </span>
    </div>
  );
};

export default WatermarkImage;

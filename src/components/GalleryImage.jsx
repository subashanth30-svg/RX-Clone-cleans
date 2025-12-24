
// src/components/GalleryImage.jsx
import React, { useRef, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Images } from "../assets/assets";

function GalleryItem({
  src,
  alt,
  index,
  containerRef,
  className,
  duration = 0.6,
  baseDelay = 0,
  amount = 0.3,
  once = true,
  isMobile = false,           // ✅ new: mobile flag
}) {
  // ✅ On mobile: render a raw <img> (no motion, no observer)
  if (isMobile) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        draggable={false}
        loading="lazy"
        decoding="async"
        style={{ objectFit: "cover" }}
      />
    );
  }

  // 🔵 Desktop behavior untouched below
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const hasAnimated = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const rootEl = containerRef?.current;
    const targetEl = ref.current;
    if (!rootEl || !targetEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const isIn = entry.isIntersecting && entry.intersectionRatio >= amount;
        if (isIn) {
          setVisible(true);
          if (once && !hasAnimated.current) {
            hasAnimated.current = true;
            observer.unobserve(targetEl);
          }
        } else if (!once) {
          setVisible(false);
        }
      },
      { root: rootEl, threshold: [amount], rootMargin: "0px" }
    );

    observer.observe(targetEl);
    return () => observer.disconnect();
  }, [containerRef, amount, once]);

  const initialX = prefersReducedMotion ? 0 : -80;
  const hidden = prefersReducedMotion ? { opacity: 0 } : { x: initialX, opacity: 0 };
  const shown = prefersReducedMotion ? { opacity: 1 } : { x: 0, opacity: 1 };

  return (
    <motion.img
      ref={ref}
      src={src}
      alt={alt}
      className={className}
      draggable={false}
      initial={hidden}
      animate={visible ? shown : hidden}
      transition={{
        x: { type: "spring", stiffness: 180, damping: 26 },
        opacity: { duration: duration, ease: [0.43, 0.13, 0.23, 0.96] },
      }}
      style={{ willChange: "transform, opacity", transform: "translate3d(0,0,0)" }}
    />
  );
}

const GalleryImage = ({
  containerRef,
  duration = 0.6,
  baseDelay = 0,
  amount = 0.3,
  once = true,
}) => {
  const galleryImages = [
    Images.Gallery1,
    Images.Gallery2,
    Images.Gallery3,
    Images.Gallery4,
    Images.Gallery5,
    Images.Gallery6,
  ];

  // ✅ Mobile detection (client-side only)
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const handle = () => setIsMobile(mq.matches);
    handle();
    mq.addEventListener?.("change", handle);
    return () => mq.removeEventListener?.("change", handle);
  }, []);

  // ✅ Size classes: mobile smaller, desktop unchanged
  const getImageClasses = (index) => {
    const isPatternB = index % 2 === 1;

    // Mobile: full-width, smaller height, vertical stacking
    const mobile = "w-full max-w-[420px] h-[240px] rounded-md";

    // Desktop: keep your original sizes
    const desktop = isPatternB
      ? "w-[444px] h-[316px] mt-[35px]"
      : "w-[256px] h-[383px] mt-0";

    return `
      object-cover
      flex-shrink-0
      ${isMobile ? mobile : desktop}
    `;
  };

  // ✅ Title visibility observer only for desktop
  const titleRef = useRef(null);
  const [titleVisible, setTitleVisible] = useState(false);
  useEffect(() => {
    if (isMobile) {
      // Mobile: title always visible (no animation)
      setTitleVisible(true);
      return;
    }
    const rootEl = containerRef?.current;
    const targetEl = titleRef.current;
    if (!rootEl || !targetEl) return;

    const observer = new IntersectionObserver(
      (entries) => setTitleVisible(entries[0].isIntersecting),
      { root: rootEl, threshold: [amount] }
    );

    observer.observe(targetEl);
    return () => observer.disconnect();
  }, [containerRef, amount, isMobile]);

  return (
    <div className="w-full overflow-visible select-none">
      {/* ✅ Layout: mobile vertical; desktop row unchanged */}
      <div
        className={
          isMobile
            ? "flex flex-col items-center gap-4 px-4"
            : "flex flex-row items-start gap-[66px] pl-10 pr-32 min-w-max"
        }
      >
        {/* Title: raw on mobile, animated on desktop */}
        {isMobile ? (
          <h1
            ref={titleRef}
            className="mt-4 text-sm playfair"
            style={{ letterSpacing: "0.08em" }}
          >
            GALLERY
          </h1>
        ) : (
          <motion.h1
            ref={titleRef}
            className="mt-[35px] text-xs playfair flex-shrink-0"
            initial={{ opacity: 0, x: -20 }}
            animate={titleVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{
              x: { type: "spring", stiffness: 180, damping: 26 },
              opacity: { duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] },
            }}
            style={{ willChange: "transform, opacity", transform: "translate3d(0,0,0)" }}
          >
            GALLERY
          </motion.h1>
        )}

        {galleryImages.map((src, index) => (
          <GalleryItem
            key={index}
            src={src}
            alt={`Gallery ${index + 1}`}
            index={index}
            containerRef={containerRef}
            className={getImageClasses(index)}
            duration={duration}
            baseDelay={baseDelay}
            amount={amount}
            once={once}
            isMobile={isMobile}            // ✅ pass flag to switch rendering
          />
        ))}
      </div>
    </div>
  );
};

export default GalleryImage;

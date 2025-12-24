
// src/pages/Gallery.jsx
import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import GalleryImage from "../components/GalleryImage";
import Dot from "../components/Dot";

const Gallery = () => {
  // Horizontal scroll container ref
  const hScrollRef = useRef(null);
  const stateRef = useRef({
    isDragging: false,
    startX: 0,
    startScrollLeft: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    rafId: null,
  });

  // Section intersection to mount gallery only when visible
  const sectionRef = useRef(null);
  const [showGallery, setShowGallery] = useState(false);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowGallery(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -10% 0px",
      }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  // Horizontal drag + momentum
  useEffect(() => {
    const el = hScrollRef.current;
    if (!el) return;

    el.style.cursor = "grab";
    el.style.touchAction = "pan-y";

    const down = (e) => {
      el.setPointerCapture?.(e.pointerId);
      const x = e.clientX ?? e.touches?.[0]?.clientX;
      const s = stateRef.current;
      s.isDragging = true;
      s.startX = x;
      s.startScrollLeft = el.scrollLeft;
      s.lastX = x;
      s.lastTime = performance.now();
      s.velocity = 0;
      el.style.cursor = "grabbing";
      el.style.userSelect = "none";
    };

    const move = (e) => {
      const s = stateRef.current;
      if (!s.isDragging) return;
      const x = e.clientX ?? e.touches?.[0]?.clientX;
      el.scrollLeft = s.startScrollLeft - (x - s.startX);

      const now = performance.now();
      const dt = now - s.lastTime;
      if (dt > 0) {
        const v = (x - s.lastX) / dt;
        s.velocity = 0.8 * s.velocity + 0.2 * v;
      }
      s.lastX = x;
      s.lastTime = now;
    };

    const stop = () => {
      const s = stateRef.current;
      if (!s.isDragging) return;
      s.isDragging = false;
      el.style.cursor = "grab";
      el.style.userSelect = "";

      const friction = 0.95;
      const minV = 0.02;

      const step = () => {
        if (Math.abs(s.velocity) < minV) return;
        el.scrollLeft -= s.velocity * 16;
        s.velocity *= friction;
        s.rafId = requestAnimationFrame(step);
      };

      s.rafId = requestAnimationFrame(step);
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", stop);
    el.addEventListener("pointerleave", stop);

    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", stop);
      el.removeEventListener("pointerleave", stop);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white w-full pb-20 md:pb-80">
      {/* 70% EMPTY SPACE - only visible on md+ */}
      <div className="hidden md:block h-[70vh]" />

      {/* CENTER CONTENT */}
      <section className="text-center px-3 sm:px-4 overflow-hidden mt-[15px] md:mt-0">
        {/* WORLD WIDE TITLE — smaller on mobile */}
        <motion.h1
          initial={{ x: "-5vh", opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-4xl md:text-7xl bodoni-moda font-semibold text-black mb-4 md:mb-8 inline-flex items-baseline"
        >
          world wide
          {/* Mobile: smaller dot */}
          <span className="inline-block md:hidden align-middle">
            <Dot size={6} color="black" delay={0.2} />
          </span>
          {/* Desktop: original size */}
          <span className="hidden md:inline-block align-middle">
            <Dot size={8} color="black" delay={0.2} />
          </span>
        </motion.h1>

        {/* DESCRIPTION — reduce font size on mobile */}
        <motion.p
          initial={{ x: "-5vh", opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          className="text-black nunito tracking-wide text-xs md:text-sm leading-relaxed mx-auto mb-[15px] md:mb-16 font-semibold w-full md:w-[471px] px-2 md:px-0"
        >
          We’re all about collaboration. We trust each other to make great things.
          And it’s our responsibility to create an environment that helps you do your
          own thing. Come by, you’ll see what we mean.
        </motion.p>

        {/* DIVIDER LINE — visible on mobile (no brighter change) */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="w-8 sm:w-10 h-[2px] bg-black mx-auto origin-left"
        />
      </section>

      {/* VISION TITLE — aligned left on mobile, padded on md+ */}
      {/* IMPORTANT: overflow-visible so Dot isn't clipped */}
      <section className="mt-16 md:mt-40 overflow-visible">
        <motion.h1
          initial={{ x: "5vh", opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="pl-5 md:pl-40 text-left md:text-left text-4xl md:text-7xl bodoni-moda inline-flex items-baseline font-semibold text-black"
        >
          Vision
          {/* Mobile: smaller dot */}
          <span className="inline-block md:hidden align-middle">
            <Dot size={6} color="black" delay={0.2} />
          </span>
          {/* Desktop: original size */}
          <span className="hidden md:inline-block align-middle">
            <Dot size={8} color="black" delay={0.2} />
          </span>
        </motion.h1>
      </section>

      {/* HORIZONTAL GALLERY */}
      <section ref={sectionRef} className="mt-16 md:mt-24">
        <div
          ref={hScrollRef}
          className="overflow-x-auto overflow-y-hidden scrollbar-hide cursor-grab active:cursor-grabbing"
        >
          {showGallery && <GalleryImage containerRef={hScrollRef} />}
        </div>
      </section>
    </div>
  );
};

export default Gallery;


import React, { useRef, useEffect } from "react";
import { Images } from "../assets/assets.js";
import CardDesign from "./CardDesign.jsx";
import ThinArrow from "./ThinArrow.jsx";
import Header2 from "./Header2.jsx";

const Card = () => {
  const cardTexts = [
    "Creating fresh experiences to promote video games.",
    "Designing immersive visuals for brand storytelling.",
    "Crafting clean UI for faster user journeys.",
    "Elevating campaigns with motion and micro-interactions.",
    "Building responsive layouts that feel natural.",
    "Turning product goals into delightful interfaces.",
    "Prototyping ideas that convert and engage.",
    "Delivering pixel-perfect assets for launch.",
    "Optimizing creative for performance marketing.",
    "Bringing bold concepts to life with clarity.",
  ];

  const cardImages = [
    Images.Card1, Images.Card2, Images.Card3, Images.Card4, Images.Card5,
    Images.Card6, Images.Card7, Images.Card8, Images.Card9, Images.Card2,
  ];

  // drag/throw logic (desktop only)
  const scrollRef = useRef(null);
  const stateRef = useRef({
    isDragging: false,
    startX: 0,
    startScrollLeft: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    rafId: null,
  });

  // Row refs for parallax
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    // Desktop-only pointer interactions
    const onPointerDown = (e) => {
      const isDesktop = window.matchMedia("(min-width: 768px)").matches;
      if (!isDesktop) return;

      el.setPointerCapture?.(e.pointerId);
      const x = e.clientX;
      stateRef.current.isDragging = true;
      stateRef.current.startX = x;
      stateRef.current.startScrollLeft = el.scrollLeft;
      stateRef.current.lastX = x;
      stateRef.current.lastTime = performance.now();
      stateRef.current.velocity = 0;
      el.style.cursor = "grabbing";
      el.style.userSelect = "none";
    };

    const onPointerMove = (e) => {
      if (!stateRef.current.isDragging) return;
      const x = e.clientX;
      const dx = x - stateRef.current.startX;
      el.scrollLeft = stateRef.current.startScrollLeft - dx;

      const now = performance.now();
      const dt = now - stateRef.current.lastTime;
      if (dt > 0) {
        const v = (x - stateRef.current.lastX) / dt; // px/ms
        stateRef.current.velocity = 0.8 * stateRef.current.velocity + 0.2 * v;
      }
      stateRef.current.lastX = x;
      stateRef.current.lastTime = now;
    };

    const stopDragging = () => {
      if (!stateRef.current.isDragging) return;
      stateRef.current.isDragging = false;
      el.style.cursor = "grab";
      el.style.userSelect = "";

      // momentum
      const friction = 0.95;
      const minVelocity = 0.02;
      const step = () => {
        const v = stateRef.current.velocity;
        if (Math.abs(v) < minVelocity) {
          stateRef.current.rafId && cancelAnimationFrame(stateRef.current.rafId);
          stateRef.current.rafId = null;
          return;
        }
        el.scrollLeft -= v * 16;
        stateRef.current.velocity *= friction;

        if (el.scrollLeft <= 0 || el.scrollLeft >= el.scrollWidth - el.clientWidth) {
          stateRef.current.rafId && cancelAnimationFrame(stateRef.current.rafId);
          stateRef.current.rafId = null;
          return;
        }
        stateRef.current.rafId = requestAnimationFrame(step);
      };
      stateRef.current.rafId = requestAnimationFrame(step);
    };

    const onPointerUp = () => stopDragging();
    const onPointerLeave = () => stopDragging();

    el.addEventListener("pointerdown", onPointerDown, { passive: true });
    el.addEventListener("pointermove", onPointerMove, { passive: true });
    el.addEventListener("pointerup", onPointerUp, { passive: true });
    el.addEventListener("pointerleave", onPointerLeave, { passive: true });

    // Desktop cursor
    el.style.cursor = "grab";

    // Parallax based on scrollLeft
    const PARALLAX_FACTOR_ROW1 = 0.10; // subtle
    const PARALLAX_FACTOR_ROW2 = 0.55; // faster

    let rafParallax = null;
    const applyParallax = () => {
      rafParallax = null;
      const sl = el.scrollLeft || 0;

      if (row1Ref.current) {
        row1Ref.current.style.transform = `translate3d(${-sl * PARALLAX_FACTOR_ROW1}px, 0, 0)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translate3d(${-sl * PARALLAX_FACTOR_ROW2}px, 0, 0)`;
      }
    };

    const onScroll = () => {
      if (rafParallax == null) {
        rafParallax = requestAnimationFrame(applyParallax);
      }
    };

    el.addEventListener("scroll", onScroll, { passive: true });

    // Initial apply
    applyParallax();

    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("pointerleave", onPointerLeave);
      el.removeEventListener("scroll", onScroll);
      if (stateRef.current.rafId) cancelAnimationFrame(stateRef.current.rafId);
      if (rafParallax) cancelAnimationFrame(rafParallax);
    };
  }, []);

  const hideArrowAt = new Set([2, 6]);

  return (
    <section
      className="
        min-h-screen w-full bg-[#f5f5f5]
        md:py-[45vh] py-8
        relative
      "
    >
      {/* Scroll container: no horizontal scroll on mobile, enabled on desktop */}
      <div
        ref={scrollRef}
        className="
          md:overflow-x-auto overflow-x-hidden
          overflow-y-hidden
          pr-4 scrollbar-hide
          md:cursor-grab md:active:cursor-grabbing
        "
      >
        {/* Outer group */}
        <div
          className="
            flex flex-col w-max
            md:gap-[100px] gap-6
            md:pl-[250px] pl-4
          "
        >
          {/* Row 1: column on mobile, row on desktop */}
          <div
            ref={row1Ref}
            className="flex flex-col md:flex-row gap-[50px] md:gap-[70px]"
            style={{ willChange: "transform" }}
          >
            {cardImages.slice(0, 5).map((src, idx) => (
              <div
                key={idx}
                className="w-[200px] sm:w-[220px] md:w-[240px]"
              >
                <CardDesign
                  imgSrc={src}
                  imgAlt={`Card ${idx + 1}`}
                  text={cardTexts[idx]}
                  className="shadow-md"
                  slot={
                    hideArrowAt.has(idx) ? null : (
                      <ThinArrow
                        color="currentColor"
                        strokeWidth={1}
                        width={22}
                        height={24}
                        headSize={3.5}
                        angle={-20}
                      />
                    )
                  }
                />
              </div>
            ))}
          </div>

          {/* Row 2: same-left start on mobile; extra left padding only on desktop */}
          <div
            ref={row2Ref}
            className="flex flex-col md:flex-row gap-[50px] md:gap-[70px] md:pl-[160px] pl-0"
            style={{ willChange: "transform" }}
          >
            {cardImages.slice(5, 10).map((src, i) => (
              <div
                key={i + 5}
                className="w-[200px] sm:w-[220px] md:w-[240px]"
              >
                <CardDesign
                  imgSrc={src}
                  imgAlt={`Card ${i + 6}`}
                  text={cardTexts[i + 5]}
                  className="shadow-md"
                  slot={
                    hideArrowAt.has(i + 5) ? null : (
                      <ThinArrow
                        color="currentColor"
                        strokeWidth={1}
                        width={22}
                        height={24}
                        headSize={3.5}
                        angle={-20}
                      />
                    )
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Header: hidden on mobile, visible on md+ */}
      <div
        className="
          absolute md:top-35 md:right-50
          md:block hidden
          md:left-auto md:right-12
        "
      >
        <Header2
          label="Proud to work with some incredible people"
          highlight="visions"
          labelSize="text-[10px]"
          highlightSize="text-6xl bodonimoda"
          color="text-black"
          className="items-center"
        />
      </div>
    </section>
  );
};

export default Card;


// src/components/Hero2.jsx
import React from "react";
import { Images } from "../assets/assets.js";
import { motion } from "framer-motion";

const Hero2 = () => (
  // Relative to anchor the decorative image
  <section className="relative min-h-screen w-full bg-black pt-28 pb-36 md:pt-40 md:pb-90">
    {/* Single column layout for hero image + heading */}
    <div className="grid grid-cols-1 w-full gap-8 md:gap-0">
      {/* LEFT: Image + overlay + heading */}
      <div className="relative flex flex-col overflow-visible px-6 md:px-0">
        {/* Image wrapper */}
        <div className="relative mb-8 md:mb-0">
          <img
            src={Images.Hero1}
            alt="Hero section"
            className="
              w-full
              max-w-[504px] h-[240px] md:h-[313px]
              object-cover
            "
          />

          {/* Overlay text: example animation if you add text here */}
          {/* (currently empty, but kept as a demo of left→right entrance) */}
          {/* <motion.div
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-y-1/2 text-white text-3xl md:text-5xl font-semibold whitespace-nowrap z-20"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ amount: 0.4, once: true }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          >
            Your Overlay Text
          </motion.div> */}
        </div>
      </div>
    </div>

    {/* ===== BIG CARDS SECTION ===== */}
    <div className="mt-16 md:mt-40 px-6 md:px-8">
      {/* Responsive grid: 1 column on mobile, 2 on md+, gap for breathing space */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          {
            key: "card-1",
            title: "Premium Architecture",
            desc: "Thoughtful planning and timeless aesthetics for modern spaces.",
            img: Images.Gallery2 ?? Images.Hero1, // fallback to Hero1 if Gallery2 missing
            cta: "Learn More",
          },
          {
            key: "card-2",
            title: "Sustainable Design",
            desc: "Materials and methods that minimize impact and maximize life.",
            img: Images.Gallery3 ?? Images.Hero1,
            cta: "Explore",
          },
          {
            key: "card-3",
            title: "Interior Craft",
            desc: "Human-centered interiors that feel crafted and personal.",
            img: Images.Gallery4 ?? Images.Hero1,
            cta: "View Work",
          },
          {
            key: "card-4",
            title: "Urban Spaces",
            desc: "Public realms designed for community, culture, and flow.",
            img: Images.Gallery5 ?? Images.Hero1,
            cta: "Discover",
          },
        ].map(({ key, title, desc, img, cta }) => (
          <div
            key={key}
            className="
              group relative overflow-hidden
              rounded-2xl border border-white/10 bg-white/5
              backdrop-blur-sm
              hover:bg-white/10 transition
            "
          >
            {/* Card image */}
            <div className="relative">
              <img
                src={img}
                alt={title}
                className="w-full h-[220px] md:h-[280px] object-cover"
              />
              {/* subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />
            </div>

            {/* Card body */}
            <div className="p-6 md:p-8 text-white">
              {/* 🟢 Animated title: move left → right on view */}
              <motion.h3
                className="text-2xl md:text-3xl font-bold mb-3 bodoni-moda"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ amount: 0.4, once: true }}
                transition={{ type: "spring", stiffness: 220, damping: 24 }}
              >
                {title}
              </motion.h3>

              <p className="text-sm md:text-base text-white/75 mb-6">
                {desc}
              </p>

              {/* CTA */}
              <button
                className="
                  inline-flex items-center gap-2
                  px-4 py-2 rounded-lg
                  bg-white/10 hover:bg-white/20
                  border border-white/20
                  text-white text-sm md:text-base
                  transition
                "
              >
                {cta}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="opacity-80 group-hover:opacity-100 transition"
                >
                  <path d="M7 17L17 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M9 7H17V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);




export default Hero2;   
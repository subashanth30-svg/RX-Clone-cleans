
// src/Hero1.jsx
import React from "react";
import { Images } from "../assets/assets.js";
import Dot from "./Dot.jsx";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";

/* ----------------------------------
   Gallery-style micro animations
----------------------------------- */
const fadeLeft = {
  hidden: { opacity: 0, x: "-2vh" },
  visible: { opacity: 1, x: 0 },
};

const fadeRight = {
  hidden: { opacity: 0, x: "2vh" },
  visible: { opacity: 1, x: 0 },
};

const staggerParent = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14 },
  },
};

const headingVariant = {
  hidden: { opacity: 0, x: "-2vh" },
  visible: { opacity: 1, x: 0 },
};

/* ----------------------------------
   Content
----------------------------------- */
const services = [
  {
    title: "Strategy & Discovery",
    desc: "Understanding your goals\nUser & market research\nClear success metrics",
  },
  {
    title: "Design & Prototyping",
    desc: [
      "Design systems & tokens",
      "High-fidelity prototypes",
      "Accessibility-first approach",
    ],
  },
  {
    title: "Development",
    desc: "Modern stacks\nPerformance & security\nCI/CD workflows",
  },
  {
    title: "Launch & Growth",
    desc: [
      "Analytics & insights",
      "A/B testing & iteration",
      "Lifecycle marketing",
    ],
  },
];

const Hero1 = () => {
  const reduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion={reduceMotion ? "always" : "never"}>
      <section className="relative min-h-screen w-full bg-black pt-28 pb-36 md:pt-40 md:pb-60">
        <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-8 md:gap-0">

          {/* LEFT COLUMN */}
          <div className="relative flex flex-col overflow-visible px-6 md:px-0">
            <div className="relative mb-8 md:mb-0">
              <img
                src={Images.Hero1}
                alt="Hero section"
                className="w-full max-w-[504px] h-[240px] md:h-[313px] object-cover"
              />
            </div>

            {/* Heading — Gallery style with drawing underline */}
            <motion.h1
              className="mt-14 md:mt-20 pl-4 md:pl-20 text-white text-4xl md:text-7xl font-bold bodoni-moda leading-tight tracking-tight transform-gpu"
              variants={headingVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              {/* Line 1 */}
              <span className="relative inline-block leading-none">
                {/* text */}
                <span>See All Our</span>

                {/* underline that draws once (hugging baseline) */}
                <motion.div
                  className="absolute left-0"
                  style={{
                    bottom: "-0.05em",   // ⬅️ closer; try "0px", "-1px", or "-0.1em"
                    width: "100%",
                    height: 2,
                    backgroundColor: "#fff",
                  }}
                  initial={{ scaleX: 0, originX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </span>

              <br />

              {/* Line 2 */}
              <span className="relative inline-flex items-baseline gap-2 leading-none">
                {/* text */}
                <span>Projects</span>
                {/* dot */}
                <Dot size={9} color="#ffffff" delay={0.2} />

                {/* underline that draws once (hugging baseline) */}
                <motion.div
                  className="absolute left-0"
                  style={{
                    bottom: "-0.05em",   // ⬅️ same closeness for consistency
                    width: "100%",
                    height: 2,
                    backgroundColor: "#fff",
                  }}
                  initial={{ scaleX: 0, originX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                />
              </span>
            </motion.h1>
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col text-white px-6 md:px-8">
            <motion.div
              variants={staggerParent}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {services.map((item, idx) => {
                  const variants = idx % 2 === 0 ? fadeLeft : fadeRight;

                  const renderDesc = (desc) => {
                    if (Array.isArray(desc)) {
                      return desc.map((line, i) => (
                        <span key={i} className={i > 0 ? "block mt-1" : "block"}>
                          {line}
                        </span>
                      ));
                    }
                    return String(desc)
                      .split("\n")
                      .map((line, i) => (
                        <span key={i} className={i > 0 ? "block mt-1" : "block"}>
                          {line}
                        </span>
                      ));
                  };

                  return (
                    <motion.div
                      key={item.title}
                      variants={variants}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      className="
                        rounded-xl
                        border border-white/10
                        bg-white/6
                        p-5 md:p-6
                        hover:bg-white/10
                        transition-colors duration-300
                        transform-gpu
                      "
                    >
                      <h3 className="text-lg md:text-xl font-bold mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs md:text-sm text-white/70 leading-relaxed">
                        {renderDesc(item.desc)}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Decorative image */}
        <img
          src={Images.Hero1}
          alt="Decorative"
          className="
            pointer-events-none
            absolute right-0 bottom-24 md:bottom-40
            w-[220px] h-[160px] md:w-[360px] md:h-[260px]
            opacity-90
            hidden sm:block
          "
        />
      </section>
    </MotionConfig>
  );
};

export default Hero1;

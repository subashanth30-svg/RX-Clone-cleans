
import React from "react";
import { motion } from "framer-motion";
import Dot from "./Dot"; // your fixed Dot component
import { Images } from "../assets/assets"; // make sure these paths are correct

const Sermon2 = () => {
  return (
    // Apply py-[20vh] to the entire component container
    <div className="bg-black w-full overflow-hidden py-[20vh]">
      {/* ───────── Images Row ───────── */}
      <div className="flex justify-center items-start w-full">
        {/* Left Image */}
        <div className="relative w-[calc(50%-40px)] h-screen">
          <img
            src={Images.Gallery1}
            alt="Left"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Middle Gap */}
        <div className="w-[80px]" />

        {/* Right Image */}
        <div className="relative w-[calc(50%-40px)] h-screen">
          <img
            src={Images.Gallery2}
            alt="Right"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* ───────── Caption Row (outside images, same positions) ───────── */}
      <div className="flex justify-center items-center w-full mt-2">
        {/* Paris: bottom-left of left image */}
        <div className="w-[calc(50%-40px)]">
          <div className="inline-block bg-black/60 backdrop-blur-sm rounded-md px-12 py-10">
            <span className="text-white text-sm font-semibold ">Paris Office</span>
          </div>
        </div>

        {/* Gap keeps alignment consistent */}
        <div className="w-[80px]" />

        {/* London: bottom-right of right image */}
        <div className="w-[calc(50%-40px)] text-right">
          <div className="inline-block bg-black/60 backdrop-blur-sm rounded-md px-12 py-10">
            <span className="text-white text-sm font-semibold">London Office</span>
          </div>
        </div>
      </div>

      {/* ───────── WORLD WIDE SECTION (white text) ───────── */}
      <section className="text-center px-3 sm:px-4 pt-20">
        {/* WORLD WIDE TITLE — smaller on mobile */}
        <motion.h1
          initial={{ x: "-5vh", opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-4xl md:text-7xl bodoni-moda font-semibold text-white mb-4 md:mb-8 inline-flex items-baseline justify-center"
        >
          world wide
          {/* Mobile: smaller dot */}
          <span className="inline-block md:hidden align-middle">
            <Dot size={6} color="white" delay={0.2} />
          </span>
          {/* Desktop: original size */}
          <span className="hidden md:inline-block align-middle">
            <Dot size={8} color="white" delay={0.2} />
          </span>
        </motion.h1>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ x: "-5vh", opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          className="text-white nunito tracking-wide text-xs md:text-sm leading-relaxed mx-auto mb-[15px] md:mb-16 font-semibold w-full md:w-[521px] px-2 md:px-0"
        >
          We are global in our vision and our ambition. Frankly, our favorite projects are the ones that create authentic connections across the world. This is about redefining the interactive space and creating new ways of communicating in a restless world. Headquartered in Paris, with offices in London and the US, we are available for worldwide collaboration.
        </motion.p>

        {/* DIVIDER LINE */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="w-8 sm:w-10 h-[2px] bg-white mx-auto origin-left"
        />
      </section>
    </div>
  );
};

export default Sermon2;

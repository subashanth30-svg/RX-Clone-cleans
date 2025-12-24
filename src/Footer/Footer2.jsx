import React from "react";
import { motion } from "framer-motion";
import { Images } from "../assets/assets.js";

const Footer2 = ({ variant = "light" }) => {
  const isDark = variant === "dark";

  return (
    <div
      className={`
        relative min-h-screen md:h-[140vh]
        grid grid-cols-1 md:grid-cols-12
        grid-rows-[auto] md:grid-rows-[150px_150px_150px]
        gap-6 md:gap-4
        pt-20 md:pt-0 pb-24 md:pb-12
        ${isDark ? "bg-black text-white" : "bg-white md:bg-[#f5f5f5] text-black"}
      `}
    >
      {/* Header text */}
      <div className="col-start-1 md:col-start-7 col-span-1 md:col-span-6 md:row-start-2 md:row-span-2 flex flex-col md:translate-x-5 md:translate-y-[100px] px-4 md:px-0">
        <p className="dm-serif text-[10px] md:text-[11px] tracking-wide uppercase">
          WE REALLY LIKE OUR MEMBERS
        </p>

        <p className="mt-6 md:mt-20 font-medium text-base md:text-2xl leading-relaxed md:leading-loose tracking-wide nunito md:mr-20 text-justify">
          A charismatic trilingual church filled with the gifts and fruits of the Holy Spirit,
          passionately guiding individuals toward spiritual growth, healing, and hope.
          A school for the confused. A hospital for the sick. A home for the lost.
        </p>
      </div>

      {/* Images (desktop only) */}
      <div className="hidden md:flex col-start-1 col-span-6 row-start-1">
        <img
          src={Images.s14}
          alt="Left"
          className="w-[574px] h-[426px] object-cover translate-y-[-75px]"
        />
      </div>

      <div className="hidden md:flex col-start-8 col-span-4 row-start-1">
        <img
          src={Images.s14}
          alt="Center"
          className="w-[395px] h-[285px] object-cover translate-y-[-204px]"
        />
      </div>

      {/* Animated titles */}
      <div className="col-start-1 md:col-start-2 col-span-1 md:col-span-4 md:row-start-3 md:translate-y-[75px] px-4 md:px-0">
        {["More on", "What we do"].map((text, i) => (
          <p
            key={text}
            className="text-3xl md:text-6xl bodoni-moda leading-none mt-2 w-max relative"
          >
            <span>{text}</span>
            <motion.span
              className="absolute left-0 origin-left block"
              style={{
                bottom: "-0.05em",
                width: "100%",
                height: "2px",
                backgroundColor: isDark ? "#fff" : "#000",
              }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: i * 0.1 }}
            />
          </p>
        ))}
      </div>
    </div>
  );
};

export default Footer2;

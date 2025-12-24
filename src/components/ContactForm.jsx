
import React from "react";
import Dot from "./Dot";
import { Images } from "../assets/assets"; // <-- ensure this path matches your project

const ContactForm = () => {
  return (
    <div className="relative w-full h-[230vh] bg-white overflow-hidden">

      {/* ---------------- GHOST TEXT ---------------- */}
      <p
        className="
          absolute
          top-[330px]
          left-[633px]
          text-7xl
          font-bold
          text-black/10
          z-0
          select-none
          bodoni-moda
        "
      >
        Join the team
      </p>

   

      {/* ---------------- WORK WITH US ---------------- */}
      <div
        className="
          absolute
          top-[242px]
          left-[633px]
          z-20
        "
      >
        <div className="relative inline-flex items-end gap-3">
          <p className="text-7xl font-semibold leading-none text-black bodoni-moda">
            work with us
          </p>

          {/* CallDot */}
          <Dot />

          {/* Underline under "work with us" */}
          <span
            className="
              absolute
              left-0
              -bottom-[6px]
              w-full
              h-[1.5px]
              bg-black
            "
          />
        </div>
      </div>

      {/* ---------------- SAY HI (FAINT, VISIBLE) ---------------- */}
      <p
        className="
          absolute
          top-[390px]
          left-[633px]
          text-7xl
          font-bold
          text-black/10
          z-0
          select-none
          bodoni-moda
        "
      >
        say hi
      </p>

      {/* ---------------- BOTTOM IMAGE ---------------- */}
      {/* Full-width image at the bottom: height 50vh, width 100vw */}
      <div className="absolute bottom-0 left-0 w-screen h-[100vh] z-0">
        <img
          src={Images.Home8}
          alt="Contact bottom"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default ContactForm;

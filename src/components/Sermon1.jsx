import React from "react";
import { Images } from "../assets/assets";
import Dot from "./Dot";

const Sermon1 = () => {
  return (
    <section className="relative w-full h-[140vh]  bg-white overflow-visible z-20">
      {/* Bridge Image */}
      <img
        src={Images.ser1}
        alt="Sermon"
        className="absolute left-[127px] -top-[76px] z-50"
        style={{
          width: "474px",
          height: "312px",
          objectFit: "cover",
        }}
      />

      {/* Content */}
      <div className="relative z-10 pt-[260px] px-12">
        
         <p
        className="
          absolute
          top-[380px]
          left-[733px]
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
          top-[292px]
          left-[733px]
          z-20
        "
      >
        <div className="relative inline-flex items-end ">
          <p className="text-7xl font-semibold leading-none text-black bodoni-moda">
            who we are
          </p>

          {/* CallDot */}
         <Dot size={7} className="-translate-y-[5px]" />


          {/* Underline under "work with us" */}
          <span
            className="
              absolute
              left-0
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
          top-[440px]
          left-[733px]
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
      </div>




      
    </section>
  );
};

export default Sermon1;

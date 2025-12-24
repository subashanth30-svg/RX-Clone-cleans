import React, { useRef, useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";

const LetterEmail = () => {
  const inputRef = useRef(null);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const reduceMotion = useReducedMotion();

  const isFloating = focused || value.trim().length > 0;

  return (
    <MotionConfig reducedMotion={reduceMotion ? "always" : "never"}>
      <div className="relative w-[320px] mr-5">
        {/* Floating placeholder / label (static, no motion) */}
        <span
          onClick={() => inputRef.current?.focus()}
          className={[
            "absolute left-0 pointer-events-auto cursor-text select-none transition-all duration-200",
            isFloating ? "-top-3 text-xs text-gray-700" : "top-2 text-sm text-gray-500",
          ].join(" ")}
        >
          Enter your email
        </span>

        {/* Underline-only input */}
        <input
          ref={inputRef}
          type="email"
          id="email"
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => setValue(e.target.value)}
          placeholder={isFloating ? "" : " "}
          autoComplete="email"
          className="
            w-full bg-transparent appearance-none
            py-2 text-gray-900 outline-none
            border-0
          "
        />

        {/* Animated underline */}
        <motion.span
          className="absolute left-0 bottom-0 block origin-left will-change-transform"
          style={{
            width: "100%",
            height: "1px",
            backgroundColor: "#000",
          }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          animate={focused ? { scaleX: 1 } : {}}
        />
      </div>
    </MotionConfig>
  );
};

export default LetterEmail;

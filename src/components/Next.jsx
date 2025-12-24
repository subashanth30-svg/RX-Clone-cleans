
import React from "react";
import { motion } from "framer-motion";
import { Images } from "../assets/assets.js";
import ImageCard from "./ImageCard";
import Dot from "./Dot";

const Next = () => {
  const headerText = "Jesus Saves".split("");
  const subHeader = "The House Of Wonders";

  const overlayText = [
    "AN ORIGINAL",
    "EXPERIENCE BY",
    "OUR JESUS SAVES",
    "GOD’S GRACE",
  ];

  // 🎨 Colors per card — now 6 entries to match the 6 cards
  const cardColors = [
    { titleColor: "text-black", subtitleColor: "text-red-500",  overlayColors: ["text-black", "text-black", "text-black"] },
    { titleColor: "text-black", subtitleColor: "text-red-800",  overlayColors: ["text-black", "text-black", "text-black"] },
    { titleColor: "text-black", subtitleColor: "text-blue-700", overlayColors: ["text-black", "text-black", "text-black"] },
    { titleColor: "text-black", subtitleColor: "text-green-700",overlayColors: ["text-black", "text-black", "text-black"] },
    { titleColor: "text-black", subtitleColor: "text-purple-700",overlayColors: ["text-black", "text-black", "text-black"] },
    { titleColor: "text-black", subtitleColor: "text-amber-700", overlayColors: ["text-black", "text-black", "text-black"] },
  ];

  const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: "easeOut", staggerChildren: 0.15 },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  // 🖼️ 6 cards using cr..cr5 (2 per row)
  const cardData = [
    {
      img: Images.cr,
      title: "Top Music Album",
      subtitle: "From Choir Ministry",
      overlay: ["AN ORIGINAL", "EXPERIENCE BY", "OUR JESUS SAVES"],
    },
    {
      img: Images.cr1,
      title: "Christmas Special",
      subtitle: "Enjoy the Season",
      overlay: ["CELEBRATE CHRISTMAS", "WITH FAMILY"],
    },
    {
      img: Images.cr2,
      title: "Sunday Highlights",
      subtitle: "Worship & Word",
      overlay: ["WEEKLY SERMONS", "LIVE PRAISE"],
    },
    {
      img: Images.cr3,
      title: "Youth Night",
      subtitle: "Strong in Spirit",
      overlay: ["YOUTH MINISTRY", "COMMUNITY NIGHT"],
    },
    {
      img: Images.cr4,
      title: "Community Outreach",
      subtitle: "Serve & Love",
      overlay: ["MISSIONS", "LOCAL IMPACT"],
    },
    {
      img: Images.cr5,
      title: "Prayer & Healing",
      subtitle: "Faith & Hope",
      overlay: ["PRAYER MEETING", "HEALING SERVICE"],
    },
  ];

  // Helper to split array into rows (2 per row)
  const chunk = (arr, size) =>
    Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
      arr.slice(i * size, i * size + size)
    );

  const rows = chunk(cardData, 2); // 👉 2 cards per row (3 rows total)

  return (
    <div className="w-[80vw] mx-auto py-4 text-black">
      {/* Header */}
      <div className="flex justify-between items-start pl-8 pr-2 mb-19">
        <motion.div
          className="flex flex-col"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={headerVariants}
        >
          <h1 className="text-4xl tracking-tight pt-3 sans text-black">
            {headerText.map((letter, i) => (
              <motion.span key={i} variants={letterVariants}>
                {letter}
              </motion.span>
            ))}
          </h1>
          <span className="text-xs pl-1 pt-1 tracking-widest text-gray-700">
            {subHeader}
          </span>
        </motion.div>

        {/* Overlay Text */}
        <div className="flex flex-col text-left leading-tight text-[0.625rem] font-bold pt-5">
          {overlayText.map((line, i) => (
            <p key={i} className="leading-[1] text-black">
              {line}
            </p>
          ))}
        </div>
      </div>

      {/* Image Card Rows */}
      <div className="flex flex-col gap-[5vh]">
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="flex gap-[4vw] justify-center flex-wrap"
          >
            {row.map((card, indexInRow) => {
              const absoluteIndex = rowIndex * 2 + indexInRow; // 0..5
              const colors = cardColors[absoluteIndex] || cardColors[0];

              return (
                <ImageCard
                  key={absoluteIndex}
                  img={card.img}
                  title={card.title}
                  subtitle={card.subtitle}
                  overlay={card.overlay}
                  titleColor={colors.titleColor}
                  subtitleColor={colors.subtitleColor}
                  overlayColors={colors.overlayColors}
                />
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer */}
      <motion.div className="flex items-center justify-center m-18 p-10">
        <div className="inline-flex items-baseline">
          {/* Text with underline */}
          <div className="relative inline-block">
            <h1 className="text-6xl font-inter text-black bodoni-moda">
              See all our visions
            </h1>
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut", delay: 0.3 }}
              viewport={{ once: true, amount: 0.2 }}
              className="absolute left-0 bottom-[-2] h-[2px] w-full bg-black origin-left"
            />
          </div>

          {/* Dot outside underline wrapper */}
          <Dot size={8} color="black" delay={1} />
        </div>
      </motion.div>
    </div>
  );
};

export default Next;

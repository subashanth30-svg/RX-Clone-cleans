import React from "react";

const Footer1 = ({ variant = "light" }) => {
  const isDark = variant === "dark";

  return (
    <footer
      className={`
        hidden md:block row-start-1 h-[110vh] font-nunito pt-36 pb-12
        ${isDark ? "bg-black text-white" : "bg-white text-black"}
      `}
    >
      <div className="w-full flex flex-wrap gap-5 px-16 max-w-screen-xl">

        {/* Box 1 */}
        <div className="w-1/2 mb-10 text-4xl space-y-2">
          <p>We build the Kingdom of God</p>
          <p>To lead the people</p>
          <p>With Faith</p>
        </div>

        {/* Box 2 */}
        <div className="w-60 ml-44 mb-5 text-xs pt-4 leading-relaxed">
          <p>
            Jesus Saves Church was established by its Founder and President
            Pastor Walter Rajamani with the inaugural service held on the
            25th of November 2001.
          </p>
        </div>

        {/* Box 3 */}
        <div className="w-1/2 mb-20">
          <p
            className={`
              text-6xl bodoni-moda leading-none border-b-2 w-max
              ${isDark ? "border-white" : "border-black"}
            `}
          >
            More on
          </p>
          <p
            className={`
              text-6xl bodoni-moda leading-none mt-2 border-b-2 w-max
              ${isDark ? "border-white" : "border-black"}
            `}
          >
            What we do
          </p>
        </div>

        {/* Divider */}
        <div className="w-60 ml-44 mb-4 text-xs pt-6">
          <div className={`w-10 h-px ${isDark ? "bg-white" : "bg-black"}`} />
        </div>

      </div>
    </footer>
  );
};

export default Footer1;

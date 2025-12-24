import React from "react";
import Footer1 from "./Footer1";
import Footer2 from "./Footer2";

const Footer = ({ variant = "light" }) => {
  return (
    <div className={`relative min-h-screen w-full ${variant === "dark" ? "bg-black" : "bg-white"}`}>
      <Footer1 variant={variant} />
      <Footer2 variant={variant} />
    </div>
  );
};

export default Footer;

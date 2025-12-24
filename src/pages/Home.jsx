import React from "react";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Footer from "../Footer/Footer";
import Hero1 from "../components/Hero1";
import Gallery from "../components/Gallery";
import Hero2 from "../components/Hero2";
import { headersData } from "../data/HeadersData";

const Home = () => {
  return (
    <div className="w-full relative bg-white">
      {/* Primary Hero Section */}
      <section id="hero" data-theme="light" className="relative w-full">
        <Hero headerData={headersData.home} />
      </section>

      {/* Secondary Hero Section (Hero1) */}
      <section id="hero1" data-theme="dark" className="relative w-full">
        <Hero1 />
      </section>

      {/* Card Section */}
      <section data-theme="light" className="relative w-full">
        <Card />
      </section>

      {/* Gallery Section */}
      <section data-theme="light" className="relative w-full">
        <Gallery />
      </section>

      {/* Hero2 Section */}
      <section data-theme="dark" className="relative w-full">
        <Hero2 />
      </section>

      {/* Footer Section */}
      <section data-theme="light" className="relative w-full">
        <Footer />
      </section>
    </div>
  );
};

export default Home;

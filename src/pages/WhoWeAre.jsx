
// WhoWeAre.jsx
import React from 'react';
import { headersData } from "../data/HeadersData";
import Hero from "../components/Hero";
import { Images } from '../assets/assets';
import BridgeImage from '../components/BridgeImage';
import Next from '../components/Next';
import Footer from '../Footer/Footer';
import ContactForm from '../components/ContactForm';
import ContactForm2 from '../components/Contactform2';


const WhoWeAre = () => {
  return (
    <div className="w-full relative bg-white ">
      {/* Primary Hero Section */}
      <section id="hero" data-theme="light" className="relative w-full">
        <Hero headerData={headersData.about} />
      </section>

      {/* Bridge Image Section */}
      <section
        id="sermons"
        data-theme="light"
        className="relative w-full bg-white"
        // You can keep a fixed height, but then don't set child to taller than this.
        style={{ height: "100vh" }}
      >
        <BridgeImage
          src={Images.Home6}
          // Use Tailwind classes for width/aspect instead of raw height
          widthClass="w-[80%]"
          aspectClass="aspect-[16/9]"           // pick a ratio matching your image
          top="0"
          left="10%"
          // Avoid marginTop negative unless you’re intentionally overlapping
          marginTop="2vh"
          title=""
          subtitle=""
          overlay={[
            
          ]}
        />
      </section>

      {/* Next Section */}
      <section
        id="next-section"
        data-theme="light"
        className="relative w-full min-h-screen bg-white"
      >
        <Next />
      </section>

      {/* Footer Section */}
<section data-theme="dark" className="relative w-full">
  <Footer variant="dark" />
</section>

     {/* Next Section */}
      <section
        id="next-section"
        data-theme="light"
        className="relative w-full min-h-screen bg-white"
      >
        <ContactForm />
      </section>

      
     {/* Next Section */}
      <section
        id="next-section"
        data-theme="light"
        className="relative w-full min-h-screen bg-white"
      >
        <ContactForm2 />
      </section>

    </div>
  );
};

export default WhoWeAre;

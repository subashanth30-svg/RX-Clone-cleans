import React from 'react'
import Hero3 from '../components/Hero3';
import Sermon1 from '../components/Sermon1';
import Sermon2 from '../components/Sermon2';
import Footer from '../Footer/Footer';
import Sermon3 from '../components/Sermon3';
import Faq from '../components/Faq';

const Sermons = () => {
  return (
    <div className="w-full relative bg-black">
      {/* Primary Hero Section */}
      <section id="hero" data-theme="dark" className="relative w-full">
        <Hero3 />
      </section>

       <section id="hero" data-theme="light" className="relative w-full">
        <Sermon1 />
      </section>

        <section id="hero" data-theme="dark" className="relative w-full">
        <Sermon2 />
      </section>

      
        <section id="hero" data-theme="light" className="relative w-full">
        <Sermon3 />
      </section>

       
        <section id="hero" data-theme="light" className="relative w-full">
        <Faq />
      </section>



            {/* Footer Section */}
<section data-theme="dark" className="relative w-full">
  <Footer variant="dark" />
</section>
</div>
  )
}

export default Sermons;
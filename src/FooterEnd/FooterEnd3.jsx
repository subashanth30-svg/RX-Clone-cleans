import React from "react";

const FooterEnd3 = () => {
  return (
    <footer className="bg-[#f5f5f5] ">
      <div className="max-w-[1200px] px-6 md:px-10 lg:px-20 pt-24">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-16 gap-y-10 pt-16">

          {/* Column 1: Offices */}
          <section aria-labelledby="offices" className="space-y-6">
            <h2
              id="offices"
              className="text-[11px] font-semibold poppins text-black pb-20"
            >
              OFFICES
            </h2>

            <address className="not-italic space-y-1">
              <p className="text-gray-600 nunito font-medium tracking-tight text-[18px] pb-2">Paris</p>
              <p className="text-[11px]">38 rue Legendre</p>
              <p className="text-[11px]">75017 Paris</p>
            </address>

            <address className="not-italic space-y-1">
              <p className="text-gray-600 nunito font-medium tracking-tight text-[18px] pb-2">London</p>
              <p className="text-[11px]">Becket House</p>
              <p className="text-[11px]">1 Lambeth Palace Road</p>
              <p className="text-[11px]">London</p>
              <p className="text-[11px]">SE1 7EU</p>
            </address>
          </section>

          {/* Column 2: Business */}
          <section aria-labelledby="business" className="space-y-6">
            <h2
              id="business"
              className="text-[11px] font-semibold poppins text-black pb-20"
            >
              BUSINESS
            </h2>

            <div>
              <p className="text-gray-600 nunito font-medium tracking-tight text-[18px] pb-2">France</p>
              <a
                href="mailto:sales@makemepulse.com"
                className="text-gray-600 text-[11px] underline underline-offset-4 decoration-black decoration-2"
              >
                sales@makemepulse.com
              </a>
            </div>

            <div>
              <p className="text-gray-600 nunito font-medium tracking-tight text-[18px] pb-2">
                United Kingdom
              </p>
              <a
                href="mailto:uk@makemepulse.com"
                className="text-gray-600 text-[11px] underline underline-offset-4 decoration-black decoration-2"
              >
                uk@makemepulse.com
              </a>
            </div>

            <div>
              <p className="text-gray-600 nunito font-medium tracking-tight text-[18px] pb-2">
                United States East Coast
              </p>
              <a
                href="mailto:eastcoast@makemepulse.com"
                className="text-gray-600 text-[11px] underline underline-offset-4 decoration-black decoration-2"
              >
                eastcoast@makemepulse.com
              </a>
            </div>

            <div>
              <p className="text-gray-600 nunito font-medium tracking-tight text-[18px] pb-2">
                United States Mid West
              </p>
              <a
                href="mailto:midwest@makemepulse.com"
                className="text-gray-600 text-[11px] underline underline-offset-4 decoration-black decoration-2"
              >
                midwest@makemepulse.com
              </a>
            </div>

            <div>
              <p className="text-gray-600 nunito font-medium tracking-tight text-[18px] pb-2">
                United States West Coast
              </p>
              <a
                href="mailto:westcoast@makemepulse.com"
                className="text-gray-600 text-[11px] underline underline-offset-4 decoration-black decoration-2"
              >
                westcoast@makemepulse.com
              </a>
            </div>
          </section>

          {/* Column 3: Say Hi */}
          <section aria-labelledby="sayhi" className="space-y-6">
            <h2
              id="sayhi"
              className="text-[11px] font-semibold poppins text-black pb-20"
            >
              SAY HI
            </h2>

            <div>
              <p className="text-gray-600 nunito font-medium tracking-tight text-[18px] pb-2">
                Contact
              </p>
              <a
                href="mailto:contact@makemepulse.com"
                className="text-gray-600 text-[11px] underline underline-offset-4 decoration-black decoration-2"
              >
                contact@makemepulse.com
              </a>
            </div>

            <div>
              <p className="text-gray-600 nunito font-medium tracking-tight text-[18px] pb-2">
                Apply now
              </p>
              <a
                href="mailto:jobs@makemepulse.com"
                className="text-gray-600 text-[11px] underline underline-offset-4 decoration-black decoration-2"
              >
                jobs@makemepulse.com
              </a>
            </div>
          </section>

          {/* Bottom Large Title */}
          <section
            aria-labelledby="contact-form-title"
            className="mt-16 md:mt-5 md:col-start-2 md:col-span-2"
          >
            <p className="font-medium tracking-tight mb-16 tracking-wide text-[10px]">
              CONTACT FORM
            </p>

            <h1
              id="contact-form-title"
              className="text-4xl md:text-[65px] font-bold bodoni-moda leading-tighter "
            >
              <span className="block">Reach out</span>
              <span className="block">using our cool</span>
              <span className="block underline underline-offset-4 decoration-black decoration-1">contact form.</span>
            </h1>
          </section>
        </div>

      {/* Follow Us */}
<div className="mt-26 flex flex-wrap text-black items-center gap-25 nunito text-sm pb-20">
  <span className="text-gray-500 text-xs">FOLLOW US</span>
  <div className="flex gap-15 nunito font-semibold text-[10px] font-bold">
    <a href="#" className="hover:underline uppercase">LinkedIn</a>
    <a href="#" className="hover:underline uppercase">Instagram</a>
        <a href="#" className="hover:underline">X</a>
    <a href="#" className="hover:underline uppercase">Instagram</a>

  </div>
</div>



      </div>
    </footer>
  );
};

export default FooterEnd3;

import React from 'react';
import FooterEnd5 from './FooterEnd5';

const FooterEnd4 = () => {
  return (
    <div className="bg-black relative">
      {/* Footer bar */}
      <div className="h-40 bg-black playfair text-white flex items-center justify-between px-20">
        <div className="flex flex-row items-center gap-4">
          <span className="text-[10px]">JESUSSAVES</span>

          {/* simple line */}
          <span className="w-18 h-[2px] bg-[#222222]"></span>

          <span className="text-[10px]">GLOBAL CREATIVE STUDIO</span>
        </div>

        <div></div>
      </div>

      {/* Floating FooterEnd5 */}
      <div className="absolute top-0 right-[128px] -translate-y-[67%] z-30">
        <FooterEnd5 />
      </div>
    </div>
  );
};

export default FooterEnd4;

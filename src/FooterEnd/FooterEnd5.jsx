import React from "react";
import ThinArrow from "../components/ThinArrow";

const FooterEnd5 = () => {
  return (
    <div className="w-[444px] h-[186px] relative bg-white flex items-center px-20">
      <div className="w-[241px] pt-5 ">
        <p className="text-black text-xs leading-tight pb-5 border-b border-black pl-5">
          Give an email get the newsletter.
        </p>
      </div>

       <div className="absolute bottom-[82px] right-[120px] z-10">
             <ThinArrow
                                     color="currentColor"
                                     strokeWidth={1}
                                     width={16}
                                     height={24}
                                     headSize={2.5}
                                     angle={-15}
                                   />
            </div>
    </div>
  );
};

export default FooterEnd5;

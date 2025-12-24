import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

const AppWrapper = ({ children }) => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.8,           // increase duration for slower deceleration
      easing: (t) => 1 - Math.pow(1 - t, 3), // cubic easing out, smooth stop
      smooth: true,             // enable smooth scrolling
      direction: "vertical",
      mouseMultiplier: 1,       // adjust for wheel sensitivity
      smoothTouch: true,        // smooth touch scrolling
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => lenis.destroy(); // cleanup
  }, []);

  return <>{children}</>;
};

export default AppWrapper;

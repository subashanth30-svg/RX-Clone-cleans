
// src/components/Navbar.jsx
import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi"; // ✅ React Icons

const SCROLL_THRESHOLD = 50;
const NAV_HEIGHT = 56;
const LOGO_TEXT = "Jesus saves.";
const MENU_ITEMS = [
  "home",
  "who we are",
  "sermons",
  "request",
  "online store",
  "contact us",
];

// Utility: throttle
const throttle = (fn, limit) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// Hook: detect scroll + background theme (used for desktop/tablet)
const useScrollTheme = (navRef) => {
  const [scrolled, setScrolled] = useState(false);
  const [isDarkBackground, setIsDarkBackground] = useState(false);

  useEffect(() => {
    const handleScroll = throttle(() => {
      setScrolled(window.scrollY > SCROLL_THRESHOLD);

      if (navRef.current) {
        const rect = navRef.current.getBoundingClientRect();
        const probeX = Math.round(rect.left + rect.width / 2);
        const probeY = Math.round(rect.bottom + 1);
        const el = document.elementFromPoint(probeX, probeY);
        const themedAncestor = el?.closest("[data-theme]");
        if (themedAncestor) {
          setIsDarkBackground(themedAncestor.getAttribute("data-theme") === "dark");
        }
      }
    }, 100);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [navRef]);

  return { scrolled, isDarkBackground };
};

// Variants (desktop/tablet only)
const navVariants = {
  expanded: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
  compact: { opacity: 0, transition: { duration: 0.6, ease: "easeIn" } },
};

const itemVariants = {
  expanded: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  compact: { opacity: 0, y: 0, transition: { duration: 0.5, ease: "easeIn" } },
};

const dotVariants = {
  expanded: { opacity: 0, x: -300 },
  compact: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      delay: 0.6 + i * 0.15,
      ease: "easeOut",
    },
  }),
};

const mobileMenuVariants = {
  initial: { opacity: 0, y: -12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.2, ease: "easeIn" } },
};

const Navbar = () => {
  const isOpen = useSelector((state) => state.menu?.isOpen);
  const desktopNavRef = useRef(null);
  const { scrolled, isDarkBackground } = useScrollTheme(desktopNavRef);

  const [hovered, setHovered] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const location = useLocation();
  const desktopNavState = hovered ? "expanded" : scrolled ? "compact" : "expanded";

  const styles = useMemo(() => {
    const navBg = isDarkBackground ? "bg-black" : "bg-white";
    const textColor = isDarkBackground ? "text-white" : "text-black";
    const lineColor = isDarkBackground ? "bg-white" : "bg-black";

    return {
      navBg,
      textColor,
      lineColor,
      dotColor: textColor,
      thirdDot: isDarkBackground ? "text-white/40" : "text-black/40",
      iconColorClass: isDarkBackground ? "text-white" : "text-black",
      overlayBg: isDarkBackground ? "bg-black" : "bg-white",
      overlayText: isDarkBackground ? "text-white" : "text-black",
    };
  }, [isDarkBackground]);

  const logoLetters = useMemo(() => LOGO_TEXT.split(""), []);
  const mobileLogoParts = useMemo(() => {
    const [first, ...rest] = LOGO_TEXT.split(" ");
    const second = rest.join(" ");
    return { first, second };
  }, []);

  useEffect(() => {
    if (mobileOpen) setMobileOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const renderHamburgerButton = useCallback(() => {
    const Icon = mobileOpen ? FiX : FiMenu;
    return (
      <button
        type="button"
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileOpen}
        aria-controls="mobile-menu"
        className="inline-flex items-center justify-center p-2 rounded focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        onClick={() => setMobileOpen((o) => !o)}
      >
        <Icon className={`${styles.iconColorClass}`} size={24} />
      </button>
    );
  }, [mobileOpen, styles.iconColorClass]);

  return (
    <>
      {/* ===== MOBILE BIG NAV ===== */}
      <nav
        className={`w-full fixed top-0 md:hidden transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${styles.navBg} ${styles.textColor} pt-2 sm:pt-3 z-[1000]`}
      >
        <div className="px-3 sm:px-6 py-2 sm:py-3 flex items-center gap-2">
          <div className="flex-1 min-w-0">
            <div className="text-lg sm:text-xl tracking-tight cursor-pointer select-none min-w-0 max-w-[65vw] truncate font-semibold">
              <span className={styles.textColor}>{mobileLogoParts.first}</span>
              <span className={styles.thirdDot}>
                {mobileLogoParts.second.replace(/\s+/g, "")}
              </span>
            </div>
          </div>
          <div className="flex-shrink-0">{renderHamburgerButton()}</div>
        </div>
      </nav>

      {/* ===== DESKTOP/TABLET NAV ===== */}
      <motion.nav
        ref={desktopNavRef}
        initial={false}
        variants={navVariants}
        animate={desktopNavState}
        className={`w-full fixed top-0 hidden md:block transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${styles.navBg} ${styles.textColor} ${scrolled ? "pt-6" : "pt-9"} z-[500]`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="px-16 py-3 flex justify-between items-center">
          {/* Logo */}
          <div className="text-xl tracking-tight cursor-pointer select-none flex">
            {logoLetters.map((letter, index) => {
              const isSpace = letter === " ";
              const isLastChar = index === logoLetters.length - 1;
              const faded = index >= 6 && !isLastChar;
              return (
                <motion.span
                  key={index}
                  variants={itemVariants}
                  animate={desktopNavState}
                  transition={{ delay: index * 0.05 }}
                  className={
                    isSpace
                      ? "mx-0.5"
                      : faded
                      ? isDarkBackground
                        ? "text-white/30"
                        : "text-black/40"
                      : styles.textColor
                  }
                >
                  {letter}
                </motion.span>
              );
            })}
          </div>

          {/* Desktop Menu */}
          <motion.ul className="flex space-x-10 text-[0.8125rem] tracking-wide">
            {MENU_ITEMS.map((item) => {
              let content;
              if (item.toLowerCase() === "home") {
                content = <Link to="/home">{item}</Link>;
              } else if (item.toLowerCase() === "who we are") {
                content = <Link to="/whoweare">{item}</Link>; // ✅ changed
              } else if (item.toLowerCase() === "sermons") {
                content = <Link to="/sermons">{item}</Link>;
              } else if (item.toLowerCase() === "request") {
                content = <Link to="/request">{item}</Link>;
              } else if (item.toLowerCase() === "online store") {
                content = <Link to="/store">{item}</Link>;
              } else if (item.toLowerCase() === "contact us") {
                content = <Link to="/contact">{item}</Link>;
              } else {
                content = item;
              }

              return (
                <motion.li
                  key={item}
                  variants={itemVariants}
                  animate={desktopNavState}
                  className={`cursor-pointer font-semibold transition-colors duration-200 hover:opacity-60 ${styles.textColor}`}
                >
                  {content}
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </motion.nav>

      {/* ===== Compact Dots + Lines (desktop/tablet only) ===== */}
      <div
        className="fixed top-0 left-0 w-full px-8 md:px-20 sm:mt-3 hidden md:flex justify-between items-center pointer-events-none z-[100]"
        style={{ height: `${NAV_HEIGHT}px` }}
      >
        <div className="select-none flex items-center h-full pl-[3vw]">
          {["•", "•", "•"].map((dot, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={dotVariants}
              animate={desktopNavState}
              className={`text-[1.7rem] md:text-[2.2rem] ${
                i === 2 ? styles.thirdDot : styles.dotColor
              } leading-none`}
            >
              {dot}
            </motion.span>
          ))}
        </div>

        <motion.div className="flex flex-col justify-center h-full gap-1.5">
          <motion.span className={`h-[1.2px] w-8 rounded origin-left ${styles.lineColor}`} />
          <motion.span className={`h-[1px] w-3 rounded origin-right self-end ${styles.lineColor}`} />
        </motion.div>
      </div>

      {/* ===== Mobile Overlay Menu ===== */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu-overlay"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={mobileMenuVariants}
            className={`fixed inset-0 md:hidden ${styles.overlayBg} ${styles.overlayText} z-[3000]`}
          >
            <button
              className="absolute inset-0 w-full h-full cursor-default"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu backdrop"
            />

            <div className="relative z-[3001] px-6 pt-24 pb-10 flex flex-col gap-6">
              <nav className="flex flex-col gap-4 text-lg font-semibold">
                {MENU_ITEMS.map((item) => {
                  const lower = item.toLowerCase();
                  let to;
                  if (lower === "home") {
                    to = "/home";
                  } else if (lower === "who we are") {
                    to = "/whoweare"; // ✅ changed
                  } else if (lower === "sermons") {
                    to = "/sermons";
                  } else if (lower === "request") {
                    to = "/request";
                  } else if (lower === "online store") {
                    to = "/store";
                  } else if (lower === "contact us") {
                    to = "/contact";
                  }
                  const content = to ? (
                    <Link
                      to={to}
                      className="hover:opacity-70 transition-opacity"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item}
                    </Link>
                  ) : (
                    <span className="opacity-70">{item}</span>
                  );

                  return (
                    <div key={item} className="flex items-center justify-between">
                      <span>{content}</span>
                      <span className={`h-[1px] w-8 ${styles.lineColor}`} />
                    </div>
                  );
                })}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  // 🌐 MENU & NAVBAR UI
  isOpen: false,            // mobile menu open/close
  isScrolled: false,        // navbar scroll detection
  isHovered: false,         // navbar hover state
  isDarkBackground: true,   // section-based background detection
  showFullNavbar: true,     // full navbar vs compact mode

  // 🎨 GLOBAL THEME (USER CONTROLLED)
  theme: "light",           // "light" | "dark"

  // 🖋 LOGO ANIMATION
  logoText: "Jesus saves",
  showLastDot: true,

  // 🎥 VIDEO SECTION
  currentVideo: "Vision",
  isVideoPlaying: true,

  // 📌 ACTIVE SECTION (SCROLL SPY)
  activeSection: "home",
};

const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {
    // ---------------- MENU CONTROL ----------------
    openMenu: (state) => {
      state.isOpen = true;
    },
    closeMenu: (state) => {
      state.isOpen = false;
    },
    toggleMenu: (state) => {
      state.isOpen = !state.isOpen;
    },

    // ---------------- NAVBAR BEHAVIOR ----------------
    setScrolled: (state, action) => {
      state.isScrolled = action.payload;
    },
    setHovered: (state, action) => {
      state.isHovered = action.payload;
    },
    setDarkBackground: (state, action) => {
      state.isDarkBackground = action.payload;
    },
    setShowFullNavbar: (state, action) => {
      state.showFullNavbar = action.payload;
    },

    // ---------------- THEME CONTROL ----------------
    setTheme: (state, action) => {
      state.theme = action.payload; // "light" | "dark"
    },
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
    },

    // ---------------- LOGO CONTROL ----------------
    setLogoText: (state, action) => {
      state.logoText = action.payload;
    },
    showDot: (state) => {
      state.showLastDot = true;
    },
    hideDot: (state) => {
      state.showLastDot = false;
    },
    toggleLastDot: (state) => {
      state.showLastDot = !state.showLastDot;
    },

    // ---------------- VIDEO CONTROL ----------------
    setCurrentVideo: (state, action) => {
      state.currentVideo = action.payload;
    },
    playVideo: (state) => {
      state.isVideoPlaying = true;
    },
    pauseVideo: (state) => {
      state.isVideoPlaying = false;
    },

    // ---------------- ACTIVE SECTION ----------------
    setActiveSection: (state, action) => {
      state.activeSection = action.payload;
    },
  },
});

// ---------------- EXPORT ACTIONS ----------------
export const {
  openMenu,
  closeMenu,
  toggleMenu,
  setScrolled,
  setHovered,
  setDarkBackground,
  setShowFullNavbar,
  setTheme,
  toggleTheme,
  setLogoText,
  showDot,
  hideDot,
  toggleLastDot,
  setCurrentVideo,
  playVideo,
  pauseVideo,
  setActiveSection,
} = menuSlice.actions;

// ---------------- EXPORT REDUCER ----------------
export default menuSlice.reducer;

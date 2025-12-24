import React from "react";
import { Routes, Route, Navigate } from "react-router-dom"; // Router components
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import FooterEnd from "./FooterEnd/FooterEnd";
import WhoWeAre from "./pages/WhoWeAre";
import Sermons from "./pages/Sermons";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="pt-20">
        <Routes>
          {/* Redirect "/" to "/home" */}
          <Route path="/" element={<Navigate to="/home" replace />} />

          {/* Home route */}
          <Route path="/home" element={<Home />} />

          {/* Add more routes here later */}
          <Route path="/WhoWeAre" element={<WhoWeAre />} />

           {/* Add more routes here later */}
          <Route path="/sermons" element={<Sermons />} />
        
        </Routes>
      </div>
      <FooterEnd/>
    </>
  );
};

export default App;

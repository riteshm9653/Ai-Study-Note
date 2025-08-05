import React from "react";
import HeroSection from "./HeroSection";
import Servicepage from "./Servicepage";
import Testimonial from "./Testimonial";
import Sidebar from "../Services/Sidebar";
import Footer from "./MyFooter/Footer";

const Main = () => {
  return (
    <div className="relative">
      <Sidebar />
      <HeroSection />
      <Servicepage />
      <Testimonial />
      <Footer />
    </div>
  );
};

export default Main;

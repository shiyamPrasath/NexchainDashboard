//frontend/src/Layout/LandingPage.jsx
import React from 'react';
import Navbar from '../NavBar/LandingNavBar';
import HeroSection from '../Landingpage/HeroSection';
import Features from '../Landingpage/Features';
import HowItWorks from '../Landingpage/HowItWorks';
import AboutUs from '../Landingpage/AboutUs';
import Footer from '../Landingpage/Footer';


const LandingPage = () => {
  return (
    <div className="bg-background-500 text-white font-body">
      {/* Fixed Navbar */}
      <Navbar />

      {/* HOME */}
      <section id="home" className="min-h-screen">
        <HeroSection />
      </section>

      {/* FEATURES */}
      <section id="features" className="min-h-screen">
        <Features />
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="min-h-screen">
        <HowItWorks />
      </section>

      {/* ABOUT + FOOTER as full screen */}
      <section id="about" className="h-screen flex flex-col">
        <div className="flex-[0.8] overflow-auto">
          <AboutUs />
        </div>
        <div className="flex-[0.2]">
          <Footer />
        </div>
      </section>
    </div>
  );
};

export default LandingPage;

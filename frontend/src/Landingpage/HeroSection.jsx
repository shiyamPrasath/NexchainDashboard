//frontend/src/Landingpage/HeroSection.jsx
import React, { useEffect } from "react";
import LocalShippingIcon from "../assets/SVG/local_shipping.svg";
import Token from "../assets/SVG/token.svg";
import SmartToy from "../assets/SVG/smart_toy.svg";
import Inventory from "../assets/SVG/inventory.svg";
import Blockchain from "../assets/SVG/blockchain.svg";
import UpArrow from "../assets/SVG/uparrow.svg";
import Security from "../assets/SVG/security.svg";
import Play from "../assets/SVG/Play.svg";
import UpTime from "../assets/SVG/uptime.svg";
import Support from "../assets/SVG/support.svg";

const FloatingBox = ({
  top,
  bottom,
  left,
  right,
  w,
  h,
  from = "primary-400",
  to = "primary-600",
  children,
  factor = 0.05,
  rotate = 0,
  scale = 0,
}) => {
  useEffect(() => {
    const handleScroll = () => {
      const el = children?.props?.alt
        ? document.getElementById(children.props.alt)
        : null;
      if (el) {
        const scrollTop = window.pageYOffset;
        el.style.transform = `translateY(${scrollTop * factor}px) rotate(${
          scrollTop * rotate
        }deg) scale(${1 + scrollTop * scale})`;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [children, factor, rotate, scale]);

  return (
    <div
      id={children.props.alt}
      className={`absolute bg-gradient-to-br from-${from} to-${to} rounded-full shadow-2xl flex items-center justify-center`}
      style={{
        width: `${w}rem`,
        height: `${h}rem`,
        top: top !== undefined ? `${top}rem` : undefined,
        bottom: bottom !== undefined ? `${bottom}rem` : undefined,
        left: left !== undefined ? `${left}rem` : undefined,
        right: right !== undefined ? `${right}rem` : undefined,
        animation: "float 6s ease-in-out infinite",
      }}
    >
      {children}
    </div>
  );
};

const HeroSection = () => {
  return (
    <div className="relative overflow-hidden min-h-screen bg-gradient-to-br from-neutral-900 via-primary-900 to-neutral-800">
      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <div className="sm:mt-10 text-left space-y-8">
            <div className="space-y-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Transform Your{" "}
                <span className="text-primary-400">Supply Chain</span> with Blockchain
              </h1>
              <p className="text-xl md:text-2xl text-primary-200 font-medium">
                Revolutionary logistics solutions for seamless supply chain management
              </p>
              <p className="text-lg text-neutral-300 max-w-xl">
                Streamline operations, reduce costs, and enhance transparency with our
                cutting-edge blockchain platform for unparalleled supply chain management.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row py-8 gap-8">
              <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl text-lg font-semibold shadow-xl flex items-center gap-2 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-primary-500/50">
                Get Started Free
                <img src={UpArrow} alt="UpArrow" className="w-4 h-4 object-contain" />
              </button>
              <button className="border-2 border-neutral-400 hover:border-primary-400 text-neutral-200 hover:text-primary-400 px-6 py-3 rounded-xl text-lg font-semibold flex items-center gap-2 transform transition-all duration-300 hover:scale-105 hover:bg-neutral-800/50 focus:outline-none focus:ring-4 focus:ring-neutral-500/50">
                Learn More
                <img src={Play} alt="Play" className="w-4 h-4 object-contain" />
              </button>
            </div>

            <div className="flex items-center space-x-8 py-8 text-neutral-400">
              <div className="flex items-center space-x-2">
                <img src={UpTime} alt="UpTime" className="w-14 h-14 object-contain" />
                <span>99.9% Uptime</span>
              </div>
              <div className="flex items-center space-x-2">
                <img src={Security} alt="Security" className="w-10 h-10 object-contain" />
                <span>Enterprise Security</span>
              </div>
              <div className="flex items-center space-x-2">
                <img src={Support} alt="Support" className="w-10 h-10 object-contain" />
                <span>24/7 Support</span>
              </div>
            </div>
          </div>

          {/* Right Floating Animation */}
          <div className="relative h-10 lg:h-full min-h-[500px]">
            <FloatingBox top={2} left={2} w={4} h={4} factor={0.05} rotate={0.02}>
              <img src={LocalShippingIcon} alt="LocalShipping" className="w-8 h-8 object-contain" />
            </FloatingBox>

            <FloatingBox top={8} right={8} w={4} h={4} factor={-0.03} scale={0.0001}>
              <img src={SmartToy} alt="SmartToy" className="w-8 h-8 object-contain" />
            </FloatingBox>

            <FloatingBox bottom={8} left={6} w={6} h={6} factor={0.08} rotate={-0.03}>
              <img src={Token} alt="Token" className="w-8 h-8 object-contain rounded-full" />
            </FloatingBox>

            <FloatingBox top={16} left={16} w={6} h={6} factor={0.02} scale={0.0002}>
              <img src={Blockchain} alt="Blockchain" className="w-8 h-8 object-contain rounded-full" />
            </FloatingBox>

            <FloatingBox bottom={4} right={4} w={4} h={4} factor={-0.06} rotate={0.04}>
              <img src={Inventory} alt="Inventory" className="w-8 h-8 object-contain rounded-full" />
            </FloatingBox>

            {/* Small floating dots */}
            <div className="absolute top-20 right-32 w-2 h-2 bg-primary-300 rounded-full opacity-60 animate-pulse"></div>
            <div className="absolute top-48 left-32 w-3 h-3 bg-primary-200 rounded-full opacity-40 animate-pulse delay-500"></div>
            <div className="absolute bottom-48 right-20 w-2 h-2 bg-primary-400 rounded-full opacity-50 animate-pulse delay-1000"></div>
            <div className="absolute bottom-20 left-8 w-4 h-4 bg-primary-300 rounded-full opacity-30 animate-pulse delay-700"></div>
          </div>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes float {
              0%, 100% { transform: translateY(0px) rotate(0deg); }
              25% { transform: translateY(-10px) rotate(1deg); }
              50% { transform: translateY(-20px) rotate(0deg); }
              75% { transform: translateY(-10px) rotate(-1deg); }
            }
          `,
        }}
      />
    </div>
  );
};

export default HeroSection;

//frontend/src/Landingpage/Features.jsx
import React, { useEffect, useRef } from "react";
import SmartRoutingIcon from "../assets/SVG/Routing.svg";
import TokenIcon from "../assets/SVG/Blockchain Security.svg";
import AnalyticsIcon from "../assets/SVG/Analytics.svg";
import InventoryIcon from "../assets/SVG/Management.svg";

const featuresData = [
  {
    icon: SmartRoutingIcon,
    title: "Smart Routing",
    description:
      "Our routing system optimizes delivery paths in real-time, reducing fuel consumption and improving delivery times.",
  },
  {
    icon: TokenIcon,
    title: "Blockchain Security",
    description:
      "Immutable ledger technology ensures complete transparency and security across your entire supply chain network.",
  },
  {
    icon: AnalyticsIcon,
    title: "Real-time Analytics",
    description:
      "Comprehensive dashboards provide instant insights into operational efficiency and performance metrics at every stage.",
  },
  {
    icon: InventoryIcon,
    title: "Inventory Management",
    description:
      "Track and manage your inventory efficiently across multiple locations with accurate reporting and alerts.",
  },
];

const Features = () => {
  const bgRef = useRef(null);

  // Parallax effect
  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        const scrollTop = window.pageYOffset;
        const rect = bgRef.current.parentElement.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const offset = scrollTop * 0.15;
          bgRef.current.style.transform = `translateY(${offset}px)`;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fade-up animation on scroll
  useEffect(() => {
    const elements = document.querySelectorAll("[data-aos]");
    const checkInView = () => {
      const windowHeight = window.innerHeight;
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= windowHeight * 0.8 && rect.bottom >= 0) {
          el.classList.add("opacity-100", "translate-y-0");
          el.classList.remove("opacity-0", "translate-y-8");
        }
      });
    };

    elements.forEach((el) => {
      el.classList.add(
        "opacity-0",
        "translate-y-8",
        "transition-all",
        "duration-700",
        "ease-out"
      );
    });

    window.addEventListener("scroll", checkInView);
    window.addEventListener("resize", checkInView);
    checkInView();

    return () => {
      window.removeEventListener("scroll", checkInView);
      window.removeEventListener("resize", checkInView);
    };
  }, []);

  return (
    <section id="features" className="relative overflow-hidden py-16 md:py-24">
      {/* Parallax Background */}
      <div className="absolute inset-0 z-0">
        <img
          ref={bgRef}
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80"
          alt="Supply Chain Background"
          className="w-full h-full object-cover"
          style={{ willChange: "transform" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 to-primary-900/80 mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Our Innovative Features
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Discover how our advanced solutions transform your logistics operations with
            cutting-edge technology and streamlined processes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuresData.map((feature, index) => (
            <div
              key={index}
              data-aos="fade-up"
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-white/10 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:border-primary-400/30"
              style={{ transitionDelay: `${100 * (index + 1)}ms` }}
            >
              <div className="h-14 w-14 rounded-full bg-primary-600 flex items-center justify-center mb-6 text-white shadow-lg">
                <img src={feature.icon} alt={feature.title} className="w-8 h-8 object-contain" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-white/80">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

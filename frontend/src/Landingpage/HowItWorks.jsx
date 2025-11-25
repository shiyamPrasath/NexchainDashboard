// frontend/src/Landingpage/HowItWorks.jsx
import React, { useEffect, useRef, useState } from "react";
import LocalShippingIcon from "../assets/SVG/dispatched-1.svg";
import SmartToy from "../assets/SVG/route.svg";
import Inventory from "../assets/SVG/order.svg";
import Blockchain from "../assets/SVG/blockchain.svg";
import AOS from "aos";
import "aos/dist/aos.css";

export default function HowItWorks() {
  const containerRef = useRef(null);
  const [scrollY, setScrollY] = useState(0);

  const steps = [
    {
      id: 1,
      title: "Order Received",
      description:
        "Capture and verify incoming orders efficiently with real-time validation and automated processing.",
      icon: Inventory,
    },
    {
      id: 2,
      title: "Route Optimized",
      description:
        "Smart routing reduces delivery time and cost through AI-powered logistics optimization.",
      icon: SmartToy,
    },
    {
      id: 3,
      title: "Shipment Dispatched",
      description:
        "Track shipments in real-time across all locations with live GPS and status updates.",
      icon: LocalShippingIcon,
    },
    {
      id: 4,
      title: "Blockchain Verified",
      description:
        "Secure and transparent ledger for every transaction with immutable blockchain records.",
      icon: Blockchain,
    },
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration (ms)
      once: true, // only animate once
      offset: 100, // trigger point
      easing: "ease-in-out", // smooth transition
    });
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-neutral-900 via-primary-900 to-neutral-800 py-20 px-4 sm:px-6 lg:px-8">
      {/* Floating gradient parallax blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-20 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />
        <div
          className="absolute bottom-40 right-20 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl"
          style={{ transform: `translateY(${scrollY * -0.2}px)` }}
        />
        <div
          className="absolute top-1/2 left-1/3 w-80 h-80 bg-primary-300/10 rounded-full blur-3xl"
          style={{ transform: `translateY(${scrollY * 0.15}px)` }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:50px_50px] opacity-20" />
      </div>

      {/* Content Section */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div
          className="text-center mb-20"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            How It Works
          </h2>
          <p className="text-lg sm:text-xl text-primary-200 max-w-2xl mx-auto">
            Experience seamless supply chain management with blockchain-secured
            transparency at every step.
          </p>
        </div>

        {/* Steps */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
        >
          {steps.map((step, index) => (
            <div
              key={step.id}
              data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
              data-aos-delay={index * 200}
            >
              <StepCard step={step} index={index} scrollY={scrollY} />
            </div>
          ))}
        </div>

        {/* Connection Lines (Desktop) */}
        <svg
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
          style={{ top: 0, left: 0 }}
        >
          <defs>
            <linearGradient
              id="lineGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="rgba(236,72,153,0.3)" />
              <stop offset="100%" stopColor="rgba(59,130,246,0.3)" />
            </linearGradient>
          </defs>
          <line
            x1="50%"
            y1="25%"
            x2="50%"
            y2="50%"
            stroke="url(#lineGradient)"
            strokeWidth="2"
            strokeDasharray="5,5"
            opacity="0.5"
          />
          <line
            x1="50%"
            y1="50%"
            x2="50%"
            y2="75%"
            stroke="url(#lineGradient)"
            strokeWidth="2"
            strokeDasharray="5,5"
            opacity="0.5"
          />
        </svg>
      </div>
    </section>
  );
}

/* ---------------- Step Card ---------------- */
function StepCard({ step, index, scrollY }) {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [iconRotation, setIconRotation] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(
      () => setIconRotation((prev) => (prev + 0.5) % 360),
      50
    );
    return () => clearInterval(interval);
  }, []);

  const isEvenIndex = index % 2 === 0;

  return (
    <div
      ref={cardRef}
      className={`group relative flex flex-col gap-6 opacity-0 transition-all duration-1000 ${
        isVisible ? "opacity-100" : ""
      } ${isEvenIndex ? "md:flex-row" : "md:flex-row-reverse"}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Icon Container */}
      <div className="flex-shrink-0 flex items-center justify-center">
        <div
          className="relative w-32 h-32 sm:w-40 sm:h-40"
          style={{
            transform: `translateY(${
              Math.sin((scrollY + index * 100) / 50) * 8
            }px) rotate(${iconRotation}deg)`,
            transition: "transform 0.1s ease-out",
          }}
        >
          {/* Glow Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />

          {/* Main Circle */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-primary-300/20 rounded-full border border-primary-500/40 flex items-center justify-center shadow-lg shadow-primary-500/20 group-hover:shadow-primary-400/40 transition-all duration-300">
            <img
              src={step.icon}
              alt={step.title}
              className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 object-contain"
            />
          </div>

          {/* Animated ring */}
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary-400 border-r-primary-500 animate-spin opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>

      {/* Text Section */}
      <div className="flex-1 flex flex-col justify-center">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 w-fit">
            <span className="text-sm font-semibold text-primary-400">
              Step {step.id}
            </span>
            <div className="w-8 h-px bg-gradient-to-r from-primary-400 to-transparent" />
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-primary-300 transition-colors duration-300">
            {step.title}
          </h3>
          <p className="text-neutral-300 text-base sm:text-lg leading-relaxed max-w-md">
            {step.description}
          </p>

          <div className="flex items-center gap-2 pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-2 h-2 rounded-full bg-primary-400" />
            <span className="text-sm text-primary-300">Learn more</span>
          </div>
        </div>
      </div>

      {index < 3 && (
        <div className="md:hidden flex justify-center py-4">
          <div className="text-primary-400 text-2xl animate-bounce">↓</div>
        </div>
      )}
    </div>
  );
}

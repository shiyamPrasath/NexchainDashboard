// frontend/src/NavBar/LandingNavBar.js
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "../assets/Image/logo.png";

export default function LandingNavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll with offset (so sections aren't hidden behind nav)
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // Navbar height
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setIsMobileMenuOpen(false);
    }
  };

  const links = [
    { name: "Home", id: "home" },
    { name: "Features", id: "features" },
    { name: "How It Works", id: "how-it-works" },
    { name: "About", id: "about" },
  ];

  return (
    <>
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-background-500/90 backdrop-blur-md border-b border-primary-700/40 shadow-lg shadow-primary-500/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between h-20">
            {/* Logo (Left) */}
            <div
              onClick={() => scrollToSection("home")}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <img
                src={Logo}
                alt="NexChain Logo"
                className=" w-28 md:w-32 lg:w-36 xl:w-36 object-contain transform group-hover:scale-110 transition-transform duration-300"
              />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-10">
              {links.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="relative text-base font-medium text-white/80 hover:text-primary-300 transition-colors group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-400 to-primary-200 transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}

              {/* Login Button */}
              <Link
                to="/Auth"
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-400 hover:to-primary-500 text-white font-semibold shadow-md shadow-primary-500/30 transition-all duration-300 hover:scale-105"
              >
                Login
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white hover:text-primary-300 transition-colors"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background-500/95 backdrop-blur-md flex flex-col items-center justify-center gap-8">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-2xl text-white/90 hover:text-primary-300 transition-all duration-300 hover:scale-110"
            >
              {link.name}
            </button>
          ))}

          <Link
            to="/Auth"
            className="px-8 py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-400 hover:to-primary-500 shadow-md shadow-primary-500/30 transition-all duration-300 hover:scale-110"
          >
            Login
          </Link>
        </div>
      )}
    </>
  );
}

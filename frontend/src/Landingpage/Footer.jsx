import { Link } from "react-router-dom";
import { FaLinkedin, FaTwitter, FaGithub } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative ">
      {/* Animated gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-auto bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-pulse-glow" />

      {/* Glass footer container */}
      <div className="glass border-t border-cyan-500/20 backdrop-blur-lg bg-slate-900/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          {/* Social media icons */}
          <div className="space-x-6 mb-6">
            <a
              href="https://linkedin.com/company/nexchain"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary-400 hover:text-secondary-600 transition-colors duration-300"
            >
              <FaLinkedin className="inline-block text-2xl" />
            </a>
            <a
              href="https://twitter.com/nexchain"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary-400 hover:text-secondary-600 transition-colors duration-300"
            >
              <FaTwitter className="inline-block text-2xl" />
            </a>
            <a
              href="https://github.com/nexchain"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary-400 hover:text-secondary-600 transition-colors duration-300"
            >
              <FaGithub className="inline-block text-2xl" />
            </a>
          </div>

          {/* Footer links */}
          <div className="flex justify-center items-center gap-6 sm:gap-8">
            <Link
              to="/privacy"
              className="text-sm text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.6)] relative group"
            >
              Privacy
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-500 to-blue-400 transition-all duration-300 group-hover:w-full" />
            </Link>
            <span className="text-gray-500">•</span>
            <Link
              to="/terms"
              className="text-sm text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.6)] relative group"
            >
              Terms
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-500 to-blue-400 transition-all duration-300 group-hover:w-full" />
            </Link>
            <span className="text-gray-500">•</span>
            <Link
              to="/contact"
              className="text-sm text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.6)] relative group"
            >
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-500 to-blue-400 transition-all duration-300 group-hover:w-full" />
            </Link>
          </div>

          <div className="text-center text-gray-400 mt-6">
        <p>&copy; 2025 NexChain. All rights reserved.</p>
        </div> 
        </div>

        {/* Floating shimmer effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-24 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-float-slow" />
          <div className="absolute -top-24 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-float-slow-delayed" />
        </div>
      </div>


      
      

      {/* Inline animation styles */}
      <style>
        {`
          @keyframes float-slow {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }

          @keyframes float-slow-delayed {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(10px); }
          }

          @keyframes pulse-glow {
            0%, 100% { opacity: 0.5; filter: blur(1px); }
            50% { opacity: 1; filter: blur(3px); }
          }

          .animate-float-slow {
            animation: float-slow 10s ease-in-out infinite;
          }

          .animate-float-slow-delayed {
            animation: float-slow-delayed 12s ease-in-out infinite;
          }

          .animate-pulse-glow {
            animation: pulse-glow 3s ease-in-out infinite;
          }
        `}
      </style>
    </footer>
  );
}

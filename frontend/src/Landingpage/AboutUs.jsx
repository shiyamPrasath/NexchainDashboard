import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/Button"; // ✅ relative import
import { Card } from "../components/Card";     // ✅ relative import

export default function AboutUs() {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto z-10 relative">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 text-balance">
            About NexChain
          </h2>
        </div>

        {/* Content Card */}
        <Card className="glass p-8 md:p-12 bg-slate-900/50 border border-cyan-500/10">
          <div className="space-y-6 text-gray-300">
            <p className="text-lg leading-relaxed">
              <strong className="text-cyan-400">NexChain</strong> is a revolutionary
              blockchain-based supply chain management platform designed to bring
              transparency, security, and efficiency to modern businesses. Our mission is
              to transform how companies track, verify, and optimize their supply chain
              operations.
            </p>

            <p className="text-lg leading-relaxed">
              Built on cutting-edge blockchain technology, NexChain provides immutable
              records, real-time tracking, and role-based access control. Whether you're a
              supplier, transporter, manager, or auditor, our platform gives you the tools
              you need to thrive in today's complex supply chain landscape.
            </p>

            <p className="text-lg leading-relaxed">
              Join thousands of businesses worldwide who trust NexChain to power their
              supply chain operations with verified transparency and enterprise-grade
              security.
            </p>
          </div>

          {/* CTA Button */}
          <div className="mt-10 flex justify-center">
            <Link to="/login">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
              >
                Start Your Journey
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Background gradient or glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-float-slow-delayed" />
      </div>

      {/* Animation styles */}
      <style>
        {`
          @keyframes float-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
          }

          @keyframes float-slow-delayed {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(15px); }
          }

          .animate-float-slow {
            animation: float-slow 10s ease-in-out infinite;
          }

          .animate-float-slow-delayed {
            animation: float-slow-delayed 12s ease-in-out infinite;
          }
        `}
      </style>
    </section>
  );
}

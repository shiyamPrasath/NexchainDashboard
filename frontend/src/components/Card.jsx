import React from "react";
import clsx from "clsx";

/**
 * Reusable Card component
 * Props:
 * - className: custom Tailwind styles
 * - children: inner JSX
 * - glass: optional boolean for glassmorphism style
 */
export function Card({ className = "", glass = true, children }) {
  const baseStyles =
    "rounded-2xl p-6 shadow-lg transition-all duration-300";

  const glassStyles = glass
    ? "bg-slate-900/50 backdrop-blur-xl border border-white/10"
    : "bg-slate-800 border border-slate-700";

  return (
    <div className={clsx(baseStyles, glassStyles, className)}>
      {children}
    </div>
  );
}

export default Card;

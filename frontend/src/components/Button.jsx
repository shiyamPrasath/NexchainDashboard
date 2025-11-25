import React from "react";
import clsx from "clsx";

/**
 * Reusable Button component
 * Props:
 * - variant: "primary" | "outline" | "ghost"
 * - size: "sm" | "md" | "lg"
 * - className: custom Tailwind classes
 * - children: button label or icon
 * - ...props: native button props
 */
export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variantStyles = {
    primary:
      "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-600 hover:to-blue-700 focus:ring-cyan-400",
    outline:
      "border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-white focus:ring-cyan-400",
    ghost:
      "text-cyan-400 hover:bg-cyan-400/10 focus:ring-cyan-400",
  };

  const sizeStyles = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <button
      className={clsx(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;

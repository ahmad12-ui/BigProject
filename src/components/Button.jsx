import React from "react";

function Button({
  children,
  type = "button",
  bgColor = "bg-gradient-to-r from-purple-600 to-pink-600",
  textColor = "text-white",
  className = "",
  ...props
}) {
  return (
    <button
      className={`group relative px-6 py-3 rounded-xl font-semibold text-sm tracking-wide overflow-hidden
                 shadow-xl transition-all duration-300 transform hover:scale-105
                 hover:shadow-2xl hover:shadow-purple-500 ${bgColor} ${textColor} ${className}`}
      type={type}
      {...props}
    >
      {/* Gradient Background */}
      <span className="absolute inset-0 bg-gradient-to-r from-purple-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>

      {/* Glass Overlay */}
      <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-xl"></span>

      {/* Content */}
      <span className="relative z-10 flex items-center justify-center space-x-2">
        <span>{children}</span>
        <svg
          className="w-4 h-4 opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-1 transition-all duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 7l5 5m0 0l-5 5m5-5H6"
          />
        </svg>
      </span>

      {/* Pulse Ring */}
      <span className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-purple-400 opacity-0 group-hover:opacity-100 animate-ping"></span>
    </button>
  );
}

export default Button;

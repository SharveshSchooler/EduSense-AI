import React from "react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
}

export const EduSenseLogo: React.FC<LogoProps> = ({
  className = "",
  size = "md",
  showText = true,
}) => {
  const dimensions = {
    sm: { width: 36, height: 24, text: "text-lg" },
    md: { width: 48, height: 32, text: "text-xl" },
    lg: { width: 64, height: 42, text: "text-2xl" },
    xl: { width: 96, height: 64, text: "text-4xl" },
  }[size];

  return (
    <div className={`flex items-center space-x-2.5 ${className}`}>
      {/* Precision SVG of the ES Logo */}
      <svg
        width={dimensions.width}
        height={dimensions.height}
        viewBox="0 0 160 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-xs transition-transform duration-300 hover:scale-105"
      >
        <defs>
          <linearGradient id="eGradientTop" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id="eGradientMid" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
          <linearGradient id="eGradientBot" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
        </defs>

        {/* 'E' Bars */}
        {/* Top bar */}
        <rect x="5" y="12" width="60" height="18" rx="9" fill="url(#eGradientTop)" />
        {/* Middle bar */}
        <rect x="5" y="41" width="52" height="18" rx="9" fill="url(#eGradientMid)" />
        {/* Bottom bar */}
        <rect x="5" y="70" width="60" height="18" rx="9" fill="url(#eGradientBot)" />

        {/* 'S' Curve (Smooth dark stroke rounded shape) */}
        <path
          d="M 125 30 C 125 18, 72 18, 72 38 C 72 58, 125 50, 125 72 C 125 92, 70 92, 70 80"
          stroke="#1E293B"
          strokeWidth="16"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          className="dark:stroke-slate-100"
        />

        {/* Spark Rays on top-right of 'S' */}
        {/* Teal ray */}
        <rect
          x="115"
          y="0"
          width="7"
          height="16"
          rx="3.5"
          fill="#10B981"
          transform="rotate(10 115 0)"
        />
        {/* Blue ray */}
        <rect
          x="132"
          y="8"
          width="7"
          height="16"
          rx="3.5"
          fill="#3B82F6"
          transform="rotate(35 132 8)"
        />
        {/* Purple ray */}
        <rect
          x="144"
          y="22"
          width="7"
          height="16"
          rx="3.5"
          fill="#A855F7"
          transform="rotate(60 144 22)"
        />
      </svg>

      {showText && (
        <div className="flex items-baseline gap-1.5 font-extrabold tracking-tight whitespace-nowrap shrink-0">
          <span className={`${dimensions.text} bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 dark:from-blue-400 dark:via-indigo-300 dark:to-blue-200 bg-clip-text text-transparent`}>
            EduSense
          </span>
          <span className="text-xs font-bold tracking-widest text-blue-600 dark:text-blue-400">
            AI
          </span>
        </div>
      )}
    </div>
  );
};

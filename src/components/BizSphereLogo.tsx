import React from "react";

interface BizSphereLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BizSphereLogo({ size = "md", className = "" }: BizSphereLogoProps) {
  const dimensions =
    size === "sm"
      ? "h-8 w-8 rounded-lg"
      : size === "lg"
      ? "h-12 w-12 rounded-2xl"
      : "h-10 w-10 rounded-xl";

  const svgSize = size === "sm" ? 22 : size === "lg" ? 32 : 26;

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 text-white shadow-md shadow-indigo-500/25 ${dimensions} ${className}`}
      aria-hidden="true"
    >
      <svg
        width={svgSize}
        height={svgSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[68%] w-[68%]"
      >
        <circle
          cx="18"
          cy="18"
          r="13"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeOpacity="0.9"
        />
        <ellipse
          cx="18"
          cy="18"
          rx="6.5"
          ry="13"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeOpacity="0.7"
        />
        <path
          d="M6 18H30"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />
        <path
          d="M11 22L16.5 16.5L20 20L26 13"
          stroke="#FEF08A"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="26" cy="13" r="2.2" fill="#FEF08A" />
      </svg>
    </div>
  );
}

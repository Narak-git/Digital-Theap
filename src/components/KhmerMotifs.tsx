import React from "react";
import { TemplateThemeId } from "@/types/theap";

export function LotusLogo({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 6C35 14 39 20 39 28C39 34 35.8 39 32 41C28.2 39 25 34 25 28C25 20 29 14 32 6Z"
        fill="url(#lotusGold)"
      />
      <path
        d="M32 41C26 39 19 34 15 24C21 24 26 27 29 33"
        stroke="url(#lotusGold)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="rgba(166,124,46,0.18)"
      />
      <path
        d="M32 41C38 39 45 34 49 24C43 24 38 27 35 33"
        stroke="url(#lotusGold)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="rgba(166,124,46,0.18)"
      />
      <path
        d="M10 38C18 38 24 42 32 47C40 42 46 38 54 38C49 48 40 53 32 54C24 53 15 48 10 38Z"
        fill="url(#lotusGold)"
        fillOpacity="0.88"
      />
      <circle cx="32" cy="57" r="2.2" fill="#A67C2E" />
      <defs>
        <linearGradient
          id="lotusGold"
          x1="10"
          y1="6"
          x2="54"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#D4AF5A" />
          <stop offset="0.5" stopColor="#A67C2E" />
          <stop offset="1" stopColor="#7C5819" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function KbachDivider({
  color = "#A67C2E",
  className = "w-48 h-6 mx-auto",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 14H92M148 14H228"
        stroke={color}
        strokeWidth="1.2"
        strokeOpacity="0.55"
      />
      <path
        d="M120 3C124 8 128 11 134 14C128 17 124 20 120 25C116 20 112 17 106 14C112 11 116 8 120 3Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="1.4"
      />
      <circle cx="120" cy="14" r="2.5" fill={color} />
      <circle cx="98" cy="14" r="1.8" fill={color} fillOpacity="0.7" />
      <circle cx="142" cy="14" r="1.8" fill={color} fillOpacity="0.7" />
    </svg>
  );
}

export function KbachCorner({
  color = "#A67C2E",
  className = "w-14 h-14",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 4H46C34 4 28 10 28 20C28 12 20 10 14 14C10 20 12 28 20 28C10 28 4 34 4 46V4Z"
        stroke={color}
        strokeWidth="1.4"
        strokeOpacity="0.65"
        fill={color}
        fillOpacity="0.08"
      />
      <circle cx="12" cy="12" r="2" fill={color} fillOpacity="0.75" />
    </svg>
  );
}

export function ThemePalette(theme: TemplateThemeId) {
  switch (theme) {
    case "blush-floral-arch":
      return {
        bgGradient: "from-[#FFF8F8] via-[#FCEEEF] to-[#F7E5E8]",
        cardBg: "bg-[#FFFDFD]",
        accent: "#B67378",
        border: "border-[#EED2D5]",
        badgeBg: "bg-[#FCEEEF] text-[#9A555B]",
      };
    case "ivory-lotus-merit":
      return {
        bgGradient: "from-[#FFFDF7] via-[#FAF3DF] to-[#F4E8C6]",
        cardBg: "bg-[#FFFDF8]",
        accent: "#B38424",
        border: "border-[#E9D7A7]",
        badgeBg: "bg-[#FBF3DC] text-[#8A6315]",
      };
    case "emerald-house":
      return {
        bgGradient: "from-[#F6FBF8] via-[#E8F4ED] to-[#DAEBE1]",
        cardBg: "bg-[#FBFEFC]",
        accent: "#3B6E5C",
        border: "border-[#C7E0D3]",
        badgeBg: "bg-[#E8F4ED] text-[#2B5647]",
      };
    case "festive-celebration":
      return {
        bgGradient: "from-[#F6F9FC] via-[#E9F0F8] to-[#DCE6F3]",
        cardBg: "bg-[#FCFDFF]",
        accent: "#2C4E6E",
        border: "border-[#CBD8EA]",
        badgeBg: "bg-[#E9F0F8] text-[#223E59]",
      };
    case "khmer-royal-gold":
    default:
      return {
        bgGradient: "from-[#FDFBF7] via-[#F7EFE0] to-[#EFE1C6]",
        cardBg: "bg-[#FFFDF9]",
        accent: "#A67C2E",
        border: "border-[#E6D5B3]",
        badgeBg: "bg-[#F6ECDA] text-[#85601D]",
      };
  }
}

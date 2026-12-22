"use client";

import { useEffect, useState } from "react";
import { STORE_INFO } from "@/lib/store";

const SPLASH_FADE_START_MS = 3350;
const SPLASH_UNMOUNT_MS = 3950;

function SwastikEmblem() {
  return (
    <svg
      viewBox="0 0 240 240"
      aria-hidden="true"
      className="h-56 w-56 sm:h-64 sm:w-64 drop-shadow-[0_0_24px_rgba(243,208,107,0.3)]"
    >
      <defs>
        <linearGradient id="swastikGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF4C2" />
          <stop offset="42%" stopColor="#F3D06B" />
          <stop offset="78%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9E7416" />
        </linearGradient>
      </defs>

      {/* Outer sacred geometric ring with compass ticks */}
      <circle
        cx="120"
        cy="120"
        r="112"
        fill="none"
        stroke="url(#swastikGold)"
        strokeWidth="1.5"
        opacity="0.65"
      />
      <circle
        cx="120"
        cy="120"
        r="104"
        fill="none"
        stroke="url(#swastikGold)"
        strokeWidth="0.9"
        strokeDasharray="3 7"
        opacity="0.7"
      />
      <g stroke="url(#swastikGold)" strokeWidth="2" strokeLinecap="round" opacity="0.8">
        <line x1="120" y1="2" x2="120" y2="14" />
        <line x1="120" y1="226" x2="120" y2="238" />
        <line x1="2" y1="120" x2="14" y2="120" />
        <line x1="226" y1="120" x2="238" y2="120" />
      </g>

      {/* Ornate upright clockwise traditional Swastik */}
      <g
        fill="none"
        stroke="url(#swastikGold)"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Vertical stem + top arm (right) & bottom arm (left) */}
        <path d="M182 48 H120 V192 H58" />
        {/* Horizontal stem + right arm (down) & left arm (up) */}
        <path d="M48 58 V120 H192 V182" />
      </g>

      {/* Inner fine serif bevel highlight on Swastik */}
      <g
        fill="none"
        stroke="#FFF6CF"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      >
        <path d="M178 48 H120 V192 H62" />
        <path d="M48 62 V120 H192 V178" />
      </g>

      {/* Graceful flared finials at the four outer tips */}
      <g fill="url(#swastikGold)">
        <circle cx="186" cy="48" r="4.5" />
        <circle cx="54" cy="192" r="4.5" />
        <circle cx="192" cy="186" r="4.5" />
        <circle cx="48" cy="54" r="4.5" />
      </g>

      {/* Four auspicious bindu dots in the quadrants */}
      <g fill="url(#swastikGold)">
        <circle cx="84" cy="84" r="7.5" />
        <circle cx="156" cy="84" r="7.5" />
        <circle cx="156" cy="156" r="7.5" />
        <circle cx="84" cy="156" r="7.5" />
      </g>
    </svg>
  );
}

function GaneshMedallion() {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className="h-36 w-36 sm:h-40 sm:w-40 drop-shadow-[0_0_28px_rgba(243,208,107,0.5)]"
    >
      <defs>
        <linearGradient id="ganeshGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF6CE" />
          <stop offset="40%" stopColor="#F3D06B" />
          <stop offset="78%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#A67916" />
        </linearGradient>
        <radialGradient id="medallionCore" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#0C592E" />
          <stop offset="68%" stopColor="#053319" />
          <stop offset="100%" stopColor="#032110" />
        </radialGradient>
      </defs>

      {/* Solid emerald medallion backing so Lord Ganesh pops cleanly in Z-axis over the Swastik */}
      <circle cx="100" cy="100" r="92" fill="url(#medallionCore)" />

      {/* Ornate double gold circular crest border */}
      <circle
        cx="100"
        cy="100"
        r="91"
        fill="none"
        stroke="url(#ganeshGold)"
        strokeWidth="3.2"
      />
      <circle
        cx="100"
        cy="100"
        r="83"
        fill="none"
        stroke="url(#ganeshGold)"
        strokeWidth="1.2"
        strokeDasharray="2.5 5"
        opacity="0.8"
      />

      {/* Side decorative royal dots */}
      <circle cx="14" cy="100" r="2.6" fill="url(#ganeshGold)" />
      <circle cx="186" cy="100" r="2.6" fill="url(#ganeshGold)" />
      <circle cx="100" cy="14" r="2.6" fill="url(#ganeshGold)" />
      <circle cx="100" cy="186" r="2.6" fill="url(#ganeshGold)" />

      {/* Sculpted gold calligraphic Lord Ganesh (Vinayaka) icon */}
      <g>
        {/* Multi-tier royal mukut (crown) */}
        <path
          d="M78 58 C82 38, 118 38, 122 58"
          fill="none"
          stroke="url(#ganeshGold)"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M84 44 C88 30, 112 30, 116 44"
          fill="none"
          stroke="url(#ganeshGold)"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M92 33 C95 23, 105 23, 108 33"
          fill="none"
          stroke="url(#ganeshGold)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="100" cy="24" r="3.4" fill="url(#ganeshGold)" />

        {/* Graceful broad ears framing the face */}
        <path
          d="M74 68 C52 60, 34 78, 42 104 C48 122, 62 126, 72 117"
          fill="none"
          stroke="url(#ganeshGold)"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M71 77 C56 72, 48 85, 53 101 C56 111, 64 114, 70 109"
          fill="none"
          stroke="url(#ganeshGold)"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.72"
        />
        <path
          d="M126 68 C148 60, 166 78, 158 104 C152 122, 138 126, 128 117"
          fill="none"
          stroke="url(#ganeshGold)"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M129 77 C144 72, 152 85, 147 101 C144 111, 136 114, 130 109"
          fill="none"
          stroke="url(#ganeshGold)"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.72"
        />

        {/* Temple forehead contour */}
        <path
          d="M74 69 C76 54, 124 54, 126 69"
          fill="none"
          stroke="url(#ganeshGold)"
          strokeWidth="4.2"
          strokeLinecap="round"
        />

        {/* Expressive flowing trunk curving gracefully right then curling up */}
        <path
          d="M84 89 C82 104, 86 118, 92 132 C98 147, 108 158, 122 154 C132 151, 134 140, 126 135 C120 132, 114 137, 116 142"
          fill="none"
          stroke="url(#ganeshGold)"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Secondary trunk edge curve for sculptural volume */}
        <path
          d="M116 89 C118 103, 114 114, 107 125 C103 132, 104 140, 110 144"
          fill="none"
          stroke="url(#ganeshGold)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Single curved ivory-gold tusk (Ekadanta) */}
        <path
          d="M86 114 C78 122, 71 124, 65 123 C72 128, 82 127, 89 120 Z"
          fill="url(#ganeshGold)"
        />
        {/* Smaller broken right tusk hint */}
        <path
          d="M115 113 C121 117, 124 119, 126 118"
          fill="none"
          stroke="url(#ganeshGold)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Serene lotus eyes & brows */}
        <path
          d="M78 82 Q86 76 93 82"
          fill="none"
          stroke="url(#ganeshGold)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M107 82 Q114 76 122 82"
          fill="none"
          stroke="url(#ganeshGold)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M81 88 Q86.5 92 92 88"
          fill="none"
          stroke="url(#ganeshGold)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M108 88 Q113.5 92 119 88"
          fill="none"
          stroke="url(#ganeshGold)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Sacred vibhuti + vermilion tilak on the forehead */}
        <path
          d="M89 65 Q100 71 111 65"
          fill="none"
          stroke="url(#ganeshGold)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M91 70 Q100 76 109 70"
          fill="none"
          stroke="url(#ganeshGold)"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M100 58 L100 66"
          stroke="#E4572E"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="100" cy="70.5" r="2.2" fill="#E4572E" />
      </g>

      {/* Bottom auspicious lotus flourish */}
      <path
        d="M82 167 Q100 176 118 167"
        fill="none"
        stroke="url(#ganeshGold)"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.85"
      />
      <circle cx="100" cy="172" r="2" fill="url(#ganeshGold)" />
    </svg>
  );
}

export function SplashScreen() {
  const [phase, setPhase] = useState<"showing" | "fading" | "hidden">("showing");

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const fadeTimer = window.setTimeout(() => {
      setPhase("fading");
    }, SPLASH_FADE_START_MS);

    const hideTimer = window.setTimeout(() => {
      document.body.style.overflow = previousOverflow;
      setPhase("hidden");
    }, SPLASH_UNMOUNT_MS);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      role="status"
      aria-label="Swasthik Dry Fruits & Nuts welcome animation"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#053319] px-6 text-center transition-opacity duration-600 ease-out ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Subtle emerald + gold ambient halo */}
      <div
        aria-hidden="true"
        className="splash-halo pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(243,208,107,0.22),rgba(10,74,38,0.45)_36%,transparent_70%)]"
      />

      {/* Decorative thin gold inner frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-2xl border border-[#D4AF37]/25 sm:inset-6"
      />

      {/* Center Choreographed Composition */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Layered Z-axis stage: Swastik spins behind (z-10), Lord Ganesh scales in front (z-20) */}
        <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
          <div className="splash-swastik absolute inset-0 z-10 flex items-center justify-center">
            <SwastikEmblem />
          </div>

          <div className="splash-ganesh relative z-20 flex items-center justify-center">
            <GaneshMedallion />
          </div>
        </div>

        {/* Swasthik & Dry Fruits & Nuts reveal below */}
        <div className="mt-5 flex flex-col items-center">
          <h2 className="splash-wordmark bg-gradient-to-b from-[#FFF4C2] via-[#F3D06B] to-[#C89B26] bg-clip-text font-display text-5xl font-bold tracking-wide text-transparent sm:text-6xl">
            {STORE_INFO.name}
          </h2>

          <div
            aria-hidden="true"
            className="splash-line my-3 h-[2px] w-44 origin-center rounded-full bg-gradient-to-r from-transparent via-[#F3D06B] to-transparent sm:w-56"
          />

          <p className="splash-subtitle text-xs font-semibold tracking-[0.28em] uppercase text-[#FDFBF2]/90 sm:text-sm">
            {STORE_INFO.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}

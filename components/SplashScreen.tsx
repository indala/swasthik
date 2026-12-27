"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PRODUCTS, STORE_INFO } from "@/lib/store";
import { BrandMark } from "@/components/BrandMark";

const SPLASH_READY_TIMEOUT_MS = 1600;
const SPLASH_FADE_START_MS = 3300;
const SPLASH_UNMOUNT_MS = 3950;
const TOTAL_SPLASH_IMAGES = PRODUCTS.length;

const GOLD_DUST = [
  { left: "16%", top: "76%", size: "h-1 w-1", delay: "0.2s", dur: "3.4s" },
  { left: "26%", top: "64%", size: "h-1.5 w-1.5", delay: "0.7s", dur: "3.8s" },
  { left: "74%", top: "66%", size: "h-1 w-1", delay: "0.4s", dur: "3.6s" },
  { left: "84%", top: "78%", size: "h-1.5 w-1.5", delay: "0.9s", dur: "3.2s" },
  { left: "34%", top: "22%", size: "h-1 w-1", delay: "1.1s", dur: "3.5s" },
  { left: "68%", top: "20%", size: "h-1 w-1", delay: "0.5s", dur: "3.9s" },
  { left: "12%", top: "38%", size: "h-1 w-1", delay: "1.3s", dur: "3.7s" },
  { left: "88%", top: "38%", size: "h-1 w-1", delay: "0.3s", dur: "3.5s" },
];

function CornerFiligree({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none h-9 w-9 text-[#D4AF37]/65 sm:h-11 sm:w-11 ${className}`}
    >
      <path
        d="M3 45 V14 C3 7.9 7.9 3 14 3 H45"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M9 36 V16 C9 12.1 12.1 9 16 9 H36"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.6"
        strokeLinecap="round"
      />
      <circle cx="14" cy="14" r="1.8" fill="currentColor" />
    </svg>
  );
}

function SacredOuterRings() {
  return (
    <svg
      viewBox="0 0 360 360"
      aria-hidden="true"
      className="h-[20.5rem] w-[20.5rem] sm:h-[23.5rem] sm:w-[23.5rem]"
    >
      <defs>
        <linearGradient id="ringGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF7D6" />
          <stop offset="45%" stopColor="#F3D06B" />
          <stop offset="100%" stopColor="#9E7416" />
        </linearGradient>
      </defs>

      {/* Outer crisp hairline ring — generously clears the Swastik tips at every angle */}
      <circle
        cx="180"
        cy="180"
        r="168"
        fill="none"
        stroke="url(#ringGold)"
        strokeWidth="1"
        opacity="0.48"
      />

      {/* Slowly rotating dotted sacred ring */}
      <circle
        cx="180"
        cy="180"
        r="158"
        fill="none"
        stroke="url(#ringGold)"
        strokeWidth="1.2"
        strokeDasharray="1.8 9"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* Four cardinal temple diamond ticks sitting cleanly outside the Swastik */}
      <g fill="url(#ringGold)" opacity="0.88">
        <polygon points="180,5 183.5,12 180,19 176.5,12" />
        <polygon points="180,355 183.5,348 180,341 176.5,348" />
        <polygon points="5,180 12,176.5 19,180 12,183.5" />
        <polygon points="355,180 348,176.5 341,180 348,183.5" />
      </g>
    </svg>
  );
}

function RefinedSwastikHalo() {
  return (
    <svg
      viewBox="0 0 280 280"
      aria-hidden="true"
      className="h-56 w-56 sm:h-[16.25rem] sm:w-[16.25rem] drop-shadow-[0_0_22px_rgba(243,208,107,0.3)]"
    >
      <defs>
        <linearGradient id="swastikHaloGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF7D6" />
          <stop offset="35%" stopColor="#F3D06B" />
          <stop offset="72%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9E7416" />
        </linearGradient>
      </defs>

      {/* Tapered traditional upright clockwise Swastik */}
      <g fill="url(#swastikHaloGold)">
        {/* Top arm (extends right) */}
        <path d="M133 140 V44 C133 36 137 32 145 32 H208 C216 32 223 28 228 22 C224 37 215 45 202 45 H147 V140 Z" />
        {/* Right arm (extends down) */}
        <path d="M140 133 H236 C244 133 248 137 248 145 V208 C248 216 252 223 258 228 C243 224 235 215 235 202 V147 H140 Z" />
        {/* Bottom arm (extends left) */}
        <path d="M147 140 V236 C147 244 143 248 135 248 H72 C64 248 57 252 52 258 C56 243 65 235 78 235 H133 V140 Z" />
        {/* Left arm (extends up) */}
        <path d="M140 147 H44 C36 147 32 143 32 135 V72 C32 64 28 57 22 52 C37 56 45 65 45 78 V133 H140 Z" />
      </g>

      {/* Subtle specular center spine line */}
      <g
        fill="none"
        stroke="#FFF9DC"
        strokeWidth="1"
        strokeLinejoin="round"
        opacity="0.58"
      >
        <path d="M140 140 V38.5 H204" />
        <path d="M140 140 H241.5 V204" />
        <path d="M140 140 V241.5 H76" />
        <path d="M140 140 H38.5 V76" />
      </g>

      {/* Four auspicious bindu dots — floating cleanly in each open quadrant */}
      <g fill="url(#swastikHaloGold)" className="splash-fade-bindu">
        <circle cx="71" cy="71" r="5.2" />
        <circle cx="209" cy="71" r="5.2" />
        <circle cx="209" cy="209" r="5.2" />
        <circle cx="71" cy="209" r="5.2" />
        <circle cx="71" cy="71" r="9.2" fill="none" stroke="url(#swastikHaloGold)" strokeWidth="0.7" opacity="0.55" />
        <circle cx="209" cy="71" r="9.2" fill="none" stroke="url(#swastikHaloGold)" strokeWidth="0.7" opacity="0.55" />
        <circle cx="209" cy="209" r="9.2" fill="none" stroke="url(#swastikHaloGold)" strokeWidth="0.7" opacity="0.55" />
        <circle cx="71" cy="209" r="9.2" fill="none" stroke="url(#swastikHaloGold)" strokeWidth="0.7" opacity="0.55" />
      </g>
    </svg>
  );
}

export function SplashScreen() {
  const [phase, setPhase] = useState<"waiting" | "showing" | "fading" | "hidden">("waiting");
  const imagesRef = useRef<Set<string>>(new Set());
  const fontsReadyRef = useRef(false);
  const startedRef = useRef(false);
  const startSequenceRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.dataset.splash = "waiting";

    let fadeTimer: number | undefined;
    let hideTimer: number | undefined;
    let rafId: number | undefined;
    let cancelled = false;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const startSequence = () => {
      if (cancelled || startedRef.current) return;
      startedRef.current = true;

      if (prefersReducedMotion) {
        document.documentElement.dataset.splash = "done";
        document.body.style.overflow = previousOverflow;
        setPhase("hidden");
        return;
      }

      // Wait one frame after flipping to "showing" so all animations start together cleanly
      rafId = window.requestAnimationFrame(() => {
        if (cancelled) return;
        document.documentElement.dataset.splash = "showing";
        setPhase("showing");

        fadeTimer = window.setTimeout(() => {
          document.documentElement.dataset.splash = "fading";
          setPhase("fading");
        }, SPLASH_FADE_START_MS);

        hideTimer = window.setTimeout(() => {
          document.documentElement.dataset.splash = "done";
          document.body.style.overflow = previousOverflow;
          setPhase("hidden");
        }, SPLASH_UNMOUNT_MS);
      });
    };

    startSequenceRef.current = startSequence;

    const checkReady = () => {
      if (fontsReadyRef.current && imagesRef.current.size >= TOTAL_SPLASH_IMAGES) {
        startSequence();
      }
    };

    // Wait for web fonts (Cormorant Garamond) so the wordmark never swaps mid-animation
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        fontsReadyRef.current = true;
        checkReady();
      });
    } else {
      fontsReadyRef.current = true;
    }

    // Never block slow connections longer than the safety timeout
    const fallbackTimer = window.setTimeout(startSequence, SPLASH_READY_TIMEOUT_MS);

    return () => {
      cancelled = true;
      startSequenceRef.current = null;
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      if (rafId !== undefined) window.cancelAnimationFrame(rafId);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const markImageReady = (id: string, img?: HTMLImageElement | null) => {
    const finish = () => {
      imagesRef.current.add(id);
      if (fontsReadyRef.current && imagesRef.current.size >= TOTAL_SPLASH_IMAGES) {
        startSequenceRef.current?.();
      }
    };

    if (img && typeof img.decode === "function") {
      img.decode().then(finish, finish);
    } else {
      finish();
    }
  };

  if (phase === "hidden") return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Swasthik Dry Fruits & Nuts welcome screen"
      data-phase={phase}
      className={`splash-root fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_42%,#0B4F28_0%,#053319_52%,#021D0E_100%)] px-6 text-center transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === "fading"
          ? "pointer-events-none scale-[1.04] opacity-0"
          : "opacity-100"
      }`}
    >
      {/* Layered breathing warm gold radial glow behind the emblem */}
      <div
        aria-hidden="true"
        className="splash-aura pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_43%,rgba(243,208,107,0.22),rgba(10,74,38,0.28)_34%,transparent_64%)]"
      />

      {/* Subtle floating gold dust motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {GOLD_DUST.map((mote, i) => (
          <span
            key={i}
            style={{
              left: mote.left,
              top: mote.top,
              animationDelay: mote.delay,
              animationDuration: mote.dur,
            }}
            className={`splash-mote absolute ${mote.size} rounded-full bg-[#F3D06B] shadow-[0_0_8px_rgba(243,208,107,0.9)]`}
          />
        ))}
      </div>

      {/* Royal gift-box hairline frame with 4 gold corner filigree flourishes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-2xl border border-[#D4AF37]/25 sm:inset-7"
      />
      <CornerFiligree className="absolute left-3.5 top-3.5 sm:left-6.5 sm:top-6.5" />
      <CornerFiligree className="absolute right-3.5 top-3.5 rotate-90 sm:right-6.5 sm:top-6.5" />
      <CornerFiligree className="absolute bottom-3.5 right-3.5 rotate-180 sm:bottom-6.5 sm:right-6.5" />
      <CornerFiligree className="absolute bottom-3.5 left-3.5 -rotate-90 sm:bottom-6.5 sm:left-6.5" />

      {/* Center Choreographed Stage */}
      <div className="splash-stage relative z-10 flex flex-col items-center">
        <div className="relative flex h-[20.5rem] w-[20.5rem] items-center justify-center sm:h-[23.5rem] sm:w-[23.5rem]">
          {/* Lotus petal mandala */}
          <svg
            viewBox="0 0 360 360"
            aria-hidden="true"
            className="splash-petals absolute inset-0 h-full w-full text-[#F3D06B]"
          >
            {Array.from({ length: 24 }, (_, i) => (
              <path
                key={i}
                d="M180 26 C194 44 192 60 180 74 C168 60 166 44 180 26 Z"
                transform={`rotate(${i * 15} 180 180)`}
                fill="currentColor"
                fillOpacity="0.07"
                stroke="currentColor"
                strokeOpacity="0.4"
                strokeWidth="0.8"
              />
            ))}
          </svg>

          {/* Every product gets its own place in the ring around the emblem */}
          {PRODUCTS.map((product, i) => {
            const angle = (((i * 360) / PRODUCTS.length - 90) * Math.PI) / 180;
            return (
              <div
                key={product.id}
                aria-hidden="true"
                style={{
                  left: `${(50 + 47 * Math.cos(angle)).toFixed(2)}%`,
                  top: `${(50 + 47 * Math.sin(angle)).toFixed(2)}%`,
                  animationDelay: `${1.4 + i * 0.1}s`,
                }}
                className="splash-product absolute z-30 h-11 w-11 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2 border-[#F3D06B] bg-[#0A4A26] shadow-[0_0_14px_rgba(243,208,107,0.45)] sm:h-14 sm:w-14"
              >
                <Image
                  src={product.image}
                  alt=""
                  fill
                  sizes="56px"
                  loading="eager"
                  fetchPriority="high"
                  onLoad={(e) => markImageReady(product.id, e.currentTarget)}
                  onError={() => markImageReady(product.id)}
                  className="object-cover"
                />
              </div>
            );
          })}

          {/* Outer slowly orbiting sacred compass ring */}
          <div className="splash-outer-ring absolute inset-0 z-0 flex items-center justify-center">
            <SacredOuterRings />
          </div>

          {/* Crisp tapered Swastik spinning cleanly into upright lock */}
          <div className="splash-swastik absolute inset-0 z-10 flex items-center justify-center">
            <RefinedSwastikHalo />
          </div>

          {/* Elevated emerald-and-gold Ganesh medallion with metallic sheen sweep */}
          <div className="splash-ganesh relative z-20 flex h-[8.5rem] w-[8.5rem] items-center justify-center overflow-hidden rounded-full border-2 border-[#F3D06B] bg-[radial-gradient(circle_at_50%_38%,#0D5F31_0%,#053319_70%,#032110_100%)] shadow-[0_0_38px_rgba(243,208,107,0.42),0_0_0_4.5px_rgba(5,51,25,0.94),0_0_0_6px_rgba(212,175,55,0.48)] sm:h-[9.5rem] sm:w-[9.5rem]">
            <BrandMark animated compact className="h-[7.75rem] w-[7.75rem] sm:h-[8.75rem] sm:w-[8.75rem]" />
            <div
              aria-hidden="true"
              className="splash-medallion-sheen pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_25%,rgba(255,247,214,0.36)_50%,transparent_75%)]"
            />
          </div>
        </div>

        {/* Wordmark reveal below */}
        <div className="mt-2 flex flex-col items-center">
          <h2 className="splash-wordmark splash-shimmer-text font-display text-5xl font-bold tracking-wide sm:text-6xl">
            {STORE_INFO.name}
          </h2>

          <div
            aria-hidden="true"
            className="splash-rule my-3 h-[1.5px] w-44 origin-center rounded-full bg-gradient-to-r from-transparent via-[#F3D06B] to-transparent sm:w-56"
          />

          <p className="splash-subtitle text-xs font-semibold tracking-[0.28em] uppercase text-[#FDFBF2]/92 sm:text-sm">
            {STORE_INFO.subtitle}
          </p>

          <p className="splash-location mt-2 text-[11px] tracking-[0.2em] uppercase text-[#F3D06B]/85">
            Gajuwaka, Visakhapatnam
          </p>

          <p className="splash-promise mt-4 font-display text-lg italic text-[#FDFBF2]/90">
            Handpicked quality, honest weights
          </p>
        </div>
      </div>
    </div>
  );
}

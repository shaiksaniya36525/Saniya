import { SSMonogram } from '@/components/common/SSMonogram';
import { portfolioData } from '@/data/portfolio';

interface HeroSculptureFallbackProps {
  tiltX?: number;
  tiltY?: number;
}

export function HeroSculptureFallback({
  tiltX = 0,
  tiltY = 0,
}: HeroSculptureFallbackProps) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[2rem] border border-borderSubtle bg-bgSurface/70 backdrop-blur-sm shadow-editorial"
      style={{
        background:
          'radial-gradient(circle at 28% 22%, var(--hero-glow-lavender), transparent 62%), radial-gradient(circle at 76% 78%, var(--hero-glow-rose), transparent 58%), var(--bg-surface)',
      }}
    >
      {/* Flowing architectural SVG ribbons & champagne-gold orbits */}
      <svg
        viewBox="0 0 420 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${tiltX * 10}px, ${tiltY * 10}px, 0)`,
        }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lavenderGlass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--soft-lavender)" stopOpacity="0.85" />
            <stop offset="50%" stopColor="var(--dusty-rose)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0.16" />
          </linearGradient>
          <linearGradient id="goldOrbit" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent-gold)" stopOpacity="0.1" />
            <stop offset="50%" stopColor="var(--accent-gold)" stopOpacity="0.82" />
            <stop offset="100%" stopColor="var(--accent-gold)" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Sculptural translucent organic curves */}
        <path
          d="M52 330 C95 215, 225 100, 365 145 C420 164, 385 288, 305 335 C225 382, 120 420, 52 330 Z"
          fill="url(#lavenderGlass)"
          stroke="var(--border-color)"
          strokeWidth="1"
        />
        <path
          d="M95 145 C175 88, 315 110, 342 228 C365 325, 240 402, 145 362 C68 330, 35 188, 95 145 Z"
          fill="none"
          stroke="var(--accent-primary)"
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />

        {/* Thin champagne-gold orbital ellipses */}
        <ellipse
          cx="210"
          cy="240"
          rx="168"
          ry="82"
          transform="rotate(-26 210 240)"
          stroke="url(#goldOrbit)"
          strokeWidth="1.15"
        />
        <ellipse
          cx="210"
          cy="240"
          rx="156"
          ry="104"
          transform="rotate(34 210 240)"
          stroke="var(--accent-gold)"
          strokeOpacity="0.35"
          strokeWidth="0.95"
          strokeDasharray="6 6"
        />
        <circle
          cx="210"
          cy="240"
          r="128"
          stroke="var(--border-color)"
          strokeOpacity="0.65"
          strokeWidth="0.9"
        />
      </svg>

      {/* Center layered glass medallion with SS Monogram */}
      <div
        className="relative z-10 flex flex-col items-center justify-center rounded-full border border-borderSubtle bg-bgSurface/80 p-8 sm:p-10 shadow-elevated backdrop-blur-md transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${tiltX * -8}px, ${tiltY * -8}px, 0)`,
        }}
      >
        <SSMonogram size={96} framed />
        <span className="mt-3 font-mono text-[11px] tracking-[0.24em] uppercase text-textSecondary">
          {portfolioData.brand.name}
        </span>
      </div>

      {/* Minimal editorial corner technical annotations */}
      <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-borderSubtle/70 bg-bgSurface/75 px-3 py-1 backdrop-blur-md font-mono text-[10px] tracking-[0.14em] uppercase text-textPrimary">
        <span className="h-1.5 w-1.5 rounded-full bg-champagneGold" />
        <span>Portfolio · 2026</span>
      </div>
      <div className="pointer-events-none absolute bottom-4 right-4 rounded-full border border-borderSubtle/70 bg-bgSurface/75 px-3 py-1 backdrop-blur-md font-mono text-[10px] tracking-[0.14em] uppercase text-textPrimary">
        CSE · CGPA 9.0/10
      </div>
    </div>
  );
}

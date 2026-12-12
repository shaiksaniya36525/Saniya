import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { MagneticWrapper } from '@/components/common/MagneticButton';
import { TiltCard3D } from '@/components/common/TiltCard3D';
import { HeroSculptureFallback } from '@/components/animations/HeroSculptureFallback';
import type { ThemeMode } from '@/types/portfolio';

const HeroSculpture3D = lazy(
  () => import('@/components/animations/HeroSculpture3D'),
);

interface HeroSectionProps {
  theme: ThemeMode;
  onOpenResume: () => void;
}

export function HeroSection({ theme, onOpenResume }: HeroSectionProps) {
  const reduced = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [allow3D, setAllow3D] = useState(false);

  useEffect(() => {
    if (reduced) {
      setAllow3D(false);
      return;
    }
    const isDesktop = window.innerWidth >= 768;
    const cores = navigator.hardwareConcurrency ?? 4;
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData ?? false;
    setAllow3D(isDesktop && cores > 2 && !saveData);
  }, [reduced]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x, y });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const socialIcon = (id: 'github' | 'linkedin' | 'email') => {
    switch (id) {
      case 'github':
        return <Github className="h-4 w-4" />;
      case 'linkedin':
        return <Linkedin className="h-4 w-4" />;
      case 'email':
        return <Mail className="h-4 w-4" />;
    }
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-[100svh] pt-24 pb-8 sm:pt-28 lg:pt-28 lg:pb-10 flex flex-col justify-between overflow-x-clip"
    >
      {/* Ambient soft background halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, var(--hero-glow-lavender) 0%, transparent 72%)',
        }}
      />

      <div className="editorial-container relative z-10 my-auto">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Side (~55% / 7 cols) */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5"
            >
              <span className="h-[1.5px] w-7 rounded-full bg-royalPlum/60" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-royalPlum">
                {portfolioData.brand.greeting}
              </span>
            </motion.div>

            <motion.div
              initial={reduced ? false : { y: 10 }}
              animate={{ y: 0 }}
              transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="space-y-2"
            >
              <h1 className="font-display text-[clamp(3rem,6.5vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.025em] text-textPrimary">
                {portfolioData.brand.name}
              </h1>
              <p className="font-display italic text-[clamp(1.5rem,2.6vw,2.2rem)] font-medium text-royalPlum">
                {portfolioData.brand.title}
              </p>
            </motion.div>

            <motion.p
              initial={reduced ? false : { y: 10 }}
              animate={{ y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-textSecondary"
            >
              {portfolioData.brand.heroSummary}
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-flex items-center gap-2 rounded-full border border-borderSubtle bg-bgSurface/70 px-3.5 py-1.5 text-xs font-medium text-textSecondary"
            >
              <MapPin className="h-3.5 w-3.5 text-champagneGold shrink-0" />
              <span>{portfolioData.brand.location}</span>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.26,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <MagneticWrapper>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('projects')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-royalPlum px-6 py-3 text-sm font-semibold tracking-wide text-white dark:text-[#17121F] shadow-editorial transition-all hover:opacity-92"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-borderSubtle bg-bgSurface px-6 py-3 text-sm font-semibold text-textPrimary transition-colors hover:border-champagneGold hover:text-royalPlum"
                >
                  <FileText className="h-4 w-4 text-champagneGold" />
                  <span>View Resume</span>
                </button>
              </MagneticWrapper>
            </motion.div>

            {/* Social Row */}
            <motion.div
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.34 }}
              className="flex items-center gap-2.5 pt-2"
            >
              {portfolioData.brand.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.id === 'email' ? undefined : '_blank'}
                  rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                  aria-label={`${social.label}: ${social.handle}`}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-borderSubtle bg-bgSurface/80 text-textSecondary transition-all hover:-translate-y-0.5 hover:border-champagneGold hover:text-royalPlum"
                >
                  {socialIcon(social.id)}
                </a>
              ))}
              <span className="ml-2 hidden sm:inline font-mono text-xs text-textSecondary">
                {portfolioData.brand.email}
              </span>
            </motion.div>
          </div>

          {/* Right Side (~45% / 5 cols) */}
          <motion.div
            data-hero-visual
            initial={reduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.65,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="lg:col-span-5"
          >
            <TiltCard3D maxTilt={4} className="mx-auto aspect-[4/4.35] w-full max-w-[410px] rounded-[2.2rem] p-2.5">
              {/* Soft layered 3D ambient backplate */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 rounded-[2.25rem] border border-borderSubtle/80 bg-softLavender/25"
              />
              {allow3D ? (
                <Suspense
                  fallback={
                    <HeroSculptureFallback tiltX={tilt.x} tiltY={tilt.y} />
                  }
                >
                  <HeroSculpture3D
                    theme={theme}
                    tiltX={tilt.x}
                    tiltY={tilt.y}
                  />
                </Suspense>
              ) : (
                <HeroSculptureFallback tiltX={tilt.x} tiltY={tilt.y} />
              )}
            </TiltCard3D>
          </motion.div>
        </div>
      </div>

      {/* Subtle scroll-down indicator */}
      <div className="editorial-container relative z-10 mt-6 flex justify-center lg:justify-start">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById('about')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="group inline-flex min-h-[44px] items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-textSecondary transition-colors hover:text-royalPlum"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-borderSubtle group-hover:border-champagneGold">
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
          <span>Scroll to discover</span>
        </a>
      </div>
    </section>
  );
}

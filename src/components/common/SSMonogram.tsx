import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

interface SSMonogramProps {
  className?: string;
  size?: number;
  animateDraw?: boolean;
  framed?: boolean;
}

export function SSMonogram({
  className,
  size = 40,
  animateDraw = false,
  framed = true,
}: SSMonogramProps) {
  const pathLeft =
    'M 33.6 19 C 33.6 15.5, 28.1 14, 24.1 15.8 C 20.1 17.6, 20.1 22.8, 24.1 25.2 C 27.8 27.4, 33.6 29.2, 33.6 34.5 C 33.6 39.2, 28.1 42, 23.1 40.6 C 19.8 39.7, 18.4 37.5, 18.4 36';
  const pathRight =
    'M 45.6 27 C 45.6 23.5, 40.1 22, 36.1 23.8 C 32.1 25.6, 32.1 30.8, 36.1 33.2 C 39.8 35.4, 45.6 37.2, 45.6 42.5 C 45.6 47.2, 40.1 50, 35.1 48.6 C 31.8 47.7, 30.4 45.5, 30.4 44';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('shrink-0', className)}
      aria-hidden="true"
    >
      {framed && (
        <>
          <circle
            cx="32"
            cy="32"
            r="28.5"
            stroke="var(--border-color)"
            strokeWidth="1.15"
          />
          {animateDraw ? (
            <motion.circle
              cx="32"
              cy="32"
              r="28.5"
              pathLength={1}
              stroke="var(--accent-gold)"
              strokeWidth="1.15"
              strokeLinecap="round"
              strokeDasharray="1"
              initial={{ strokeDashoffset: 1, opacity: 0.25 }}
              animate={{ strokeDashoffset: 0, opacity: 0.85 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            />
          ) : (
            <circle
              cx="32"
              cy="32"
              r="28.5"
              stroke="var(--accent-gold)"
              strokeOpacity="0.55"
              strokeWidth="1"
              strokeDasharray="138 42"
              strokeDashoffset="14"
            />
          )}
        </>
      )}

      {animateDraw ? (
        <>
          <motion.path
            d={pathLeft}
            pathLength={1}
            stroke="var(--accent-primary)"
            strokeWidth="2.45"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="1"
            initial={{ strokeDashoffset: 1, opacity: 0.35 }}
            animate={{ strokeDashoffset: 0, opacity: 1 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d={pathRight}
            pathLength={1}
            stroke="var(--accent-gold)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="1"
            initial={{ strokeDashoffset: 1, opacity: 0.35 }}
            animate={{ strokeDashoffset: 0, opacity: 1 }}
            transition={{
              duration: 0.62,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </>
      ) : (
        <>
          <path
            d={pathLeft}
            stroke="var(--accent-primary)"
            strokeWidth="2.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={pathRight}
            stroke="var(--accent-gold)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      <circle cx="33.6" cy="19" r="1.3" fill="var(--accent-primary)" />
      <circle cx="30.4" cy="44" r="1.25" fill="var(--accent-gold)" />
      <path
        d="M47 13.5 L48.1 16 L50.6 17.1 L48.1 18.2 L47 20.7 L45.9 18.2 L43.4 17.1 L45.9 16 Z"
        fill="var(--accent-gold)"
        fillOpacity="0.85"
      />
    </svg>
  );
}

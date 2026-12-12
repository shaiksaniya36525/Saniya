import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface CountUpNumberProps {
  value: number;
  decimals?: number;
  suffix?: string;
  durationMs?: number;
}

export function CountUpNumber({
  value,
  decimals = 0,
  suffix = '',
  durationMs = 420,
}: CountUpNumberProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<string>(() =>
    value.toFixed(decimals),
  );
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (reduced) {
      setDisplay(value.toFixed(decimals));
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;

        const start = performance.now();
        const step = (now: number) => {
          const elapsed = now - start;
          const t = Math.min(1, elapsed / durationMs);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(
            t >= 0.96 ? value.toFixed(decimals) : (value * eased).toFixed(decimals),
          );
          if (t < 1) {
            requestAnimationFrame(step);
          } else {
            setDisplay(value.toFixed(decimals));
          }
        };
        requestAnimationFrame(step);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [decimals, durationMs, reduced, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

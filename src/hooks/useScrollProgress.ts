import { useEffect, useState } from 'react';

export function useScrollProgress(): {
  progress: number;
  scrollY: number;
  scrollDirection: 'up' | 'down';
} {
  const [state, setState] = useState<{
    progress: number;
    scrollY: number;
    scrollDirection: 'up' | 'down';
  }>({
    progress: 0,
    scrollY: 0,
    scrollDirection: 'up',
  });

  useEffect(() => {
    let lastY = window.scrollY;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      const delta = y - lastY;

      setState((prev) => ({
        progress,
        scrollY: y,
        scrollDirection:
          Math.abs(delta) < 4
            ? prev.scrollDirection
            : delta > 0
              ? 'down'
              : 'up',
      }));

      lastY = y;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return state;
}

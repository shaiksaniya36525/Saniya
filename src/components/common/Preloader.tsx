import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SSMonogram } from './SSMonogram';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const SESSION_KEY = 'saniya-intro-shown';

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible || prefersReduced) {
      setVisible(false);
      return;
    }

    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage access restrictions
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 680);

    return () => window.clearTimeout(timer);
  }, [prefersReduced, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          data-preloader
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bgPrimary/90 backdrop-blur-md pointer-events-none"
        >
          <div className="relative flex flex-col items-center gap-4">
            <SSMonogram size={88} animateDraw />
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.35 }}
              className="font-display text-lg tracking-[0.22em] uppercase text-textSecondary"
            >
              Shaik Saniya
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

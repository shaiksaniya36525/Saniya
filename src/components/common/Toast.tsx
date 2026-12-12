import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';

interface ToastProps {
  message: string | null;
  tone?: 'success' | 'info';
}

export function Toast({ message, tone = 'success' }: ToastProps) {
  return (
    <div
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] pointer-events-none px-4 w-full max-w-sm flex justify-center"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-borderSubtle bg-bgSurface/95 px-4 py-2.5 text-sm font-medium text-textPrimary shadow-elevated backdrop-blur-md"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-softLavender text-royalPlum">
              {tone === 'success' ? <Check className="h-3.5 w-3.5" /> : <Info className="h-3.5 w-3.5" />}
            </span>
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

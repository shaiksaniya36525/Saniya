import { Award, Medal, Sparkles } from 'lucide-react';
import type { RecognitionTone } from '@/data/certificates';
import { cn } from '@/utils/cn';

interface RecognitionBadgeProps {
  label: string;
  tone: RecognitionTone;
  className?: string;
}

export function RecognitionBadge({
  label,
  tone,
  className,
}: RecognitionBadgeProps) {
  const styles: Record<RecognitionTone, string> = {
    silver:
      'border-[#B8BDC7]/80 bg-gradient-to-r from-[#EEF0F4] via-[#F9FAFC] to-[#E6E9EF] text-[#2B303A] dark:border-[#9CA3B2]/55 dark:from-[#2B303D] dark:via-[#363C4B] dark:to-[#292E3A] dark:text-[#EDF0F6]',
    plum:
      'border-royalPlum/30 bg-softLavender/80 text-royalPlum dark:border-royalPlum/40 dark:bg-royalPlum/15 dark:text-royalPlum',
    gold:
      'border-champagneGold/65 bg-[var(--badge-gold-bg)] text-[var(--badge-gold-text)]',
    'soft-gold':
      'border-champagneGold/45 bg-[#FAF4EA] text-[#5C4321] dark:border-champagneGold/40 dark:bg-champagneGold/12 dark:text-champagneGold',
    lavender:
      'border-borderSubtle bg-bgSecondary text-royalPlum dark:bg-bgSecondary/90',
    neutral:
      'border-borderSubtle bg-bgSecondary/70 text-textSecondary',
  };

  const icon =
    tone === 'silver' || tone === 'plum' || tone === 'gold' ? (
      <Medal className="h-3 w-3 shrink-0" />
    ) : tone === 'soft-gold' ? (
      <Award className="h-3 w-3 shrink-0" />
    ) : (
      <Sparkles className="h-3 w-3 shrink-0 opacity-75" />
    );

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider',
        styles[tone],
        className,
      )}
    >
      {icon}
      <span>{label}</span>
    </span>
  );
}

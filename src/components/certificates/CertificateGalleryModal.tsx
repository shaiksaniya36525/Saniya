import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  FileWarning,
  X,
} from 'lucide-react';
import {
  filterCertificatesByCategory,
  getCertificateCategories,
  type Certificate,
  type CertificateFilterCategory,
} from '@/data/certificates';
import { RecognitionBadge } from '@/components/certificates/RecognitionBadge';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/utils/cn';

interface CertificateGalleryModalProps {
  open: boolean;
  viewerOpen: boolean;
  certificates: Certificate[];
  selectedCategory: CertificateFilterCategory;
  onSelectCategory: (category: CertificateFilterCategory) => void;
  onClose: () => void;
  onSelectCertificate: (
    certificate: Certificate,
    filteredList: Certificate[],
    triggerEl: HTMLButtonElement | null,
  ) => void;
}

export function CertificateGalleryModal({
  open,
  viewerOpen,
  certificates,
  selectedCategory,
  onSelectCategory,
  onClose,
  onSelectCertificate,
}: CertificateGalleryModalProps) {
  const reduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastCardTriggerRef = useRef<HTMLButtonElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [brokenThumbs, setBrokenThumbs] = useState<Record<string, boolean>>({});
  const wasViewerOpen = useRef(false);

  const categories = useMemo(
    () => getCertificateCategories(certificates),
    [certificates],
  );

  const filteredCertificates = useMemo(
    () => filterCertificatesByCategory(certificates, selectedCategory),
    [certificates, selectedCategory],
  );

  // Focus initial close button on open, and restore focus to clicked card when Viewer closes
  useEffect(() => {
    if (!open) return;

    if (wasViewerOpen.current && !viewerOpen) {
      wasViewerOpen.current = false;
      const timer = window.setTimeout(() => {
        lastCardTriggerRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }

    wasViewerOpen.current = viewerOpen;

    if (!viewerOpen) {
      const timer = window.setTimeout(() => {
        if (!lastCardTriggerRef.current) {
          closeButtonRef.current?.focus();
        }
      }, 50);
      return () => window.clearTimeout(timer);
    }
  }, [open, viewerOpen]);

  useEffect(() => {
    if (!open) {
      lastCardTriggerRef.current = null;
    }
  }, [open]);

  // Body scroll lock & single active focus trap / Escape handler when Viewer is closed
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (viewerOpen) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, open, viewerOpen]);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    const total = categories.length;
    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight') nextIdx = (idx + 1) % total;
    if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + total) % total;
    if (event.key === 'Home') nextIdx = 0;
    if (event.key === 'End') nextIdx = total - 1;
    if (nextIdx !== null) {
      event.preventDefault();
      onSelectCategory(categories[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="certificate-gallery-overlay"
          ref={dialogRef}
          role="dialog"
          aria-modal={!viewerOpen}
          aria-hidden={viewerOpen}
          aria-labelledby="certificate-gallery-heading"
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: reduced ? 0.05 : 0.34, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            'fixed inset-0 z-[75] flex flex-col bg-bgPrimary/95 backdrop-blur-xl',
            (!open || viewerOpen) && 'pointer-events-none',
          )}
        >
          {/* Sticky Gallery Header */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="sticky top-0 z-20 border-b border-borderSubtle bg-bgPrimary/92 backdrop-blur-md"
          >
            <div className="editorial-container py-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-borderSubtle bg-bgSurface px-3.5 sm:px-4 text-xs sm:text-sm font-medium text-textPrimary transition-colors hover:border-champagneGold hover:text-royalPlum"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span className="hidden sm:inline">Back to Portfolio</span>
                    <span className="sm:hidden">Back</span>
                  </button>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <h2
                        id="certificate-gallery-heading"
                        className="truncate font-display text-xl sm:text-3xl font-semibold text-textPrimary"
                      >
                        <span className="sm:hidden">Certificates</span>
                        <span className="hidden sm:inline">
                          Certifications &amp; Achievements
                        </span>
                      </h2>
                      <span
                        aria-live="polite"
                        className="shrink-0 rounded-full border border-borderSubtle bg-bgSecondary px-2.5 py-0.5 font-mono text-xs font-medium text-royalPlum"
                      >
                        {filteredCertificates.length}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificates gallery"
                  className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-borderSubtle bg-bgSurface text-textSecondary transition-colors hover:border-champagneGold hover:text-textPrimary"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Dynamic Category Filter Bar */}
              <div
                role="tablist"
                aria-label="Filter certificates by category"
                className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {categories.map((cat, idx) => {
                  const active = cat.id === selectedCategory;
                  return (
                    <button
                      key={cat.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      tabIndex={active ? 0 : -1}
                      onClick={() => onSelectCategory(cat.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={cn(
                        'inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200',
                        active
                          ? 'border-royalPlum bg-royalPlum text-white dark:text-[#17121F] shadow-soft'
                          : 'border-borderSubtle bg-bgSurface text-textSecondary hover:border-champagneGold hover:text-textPrimary',
                      )}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={cn(
                          'font-mono text-[11px]',
                          active
                            ? 'opacity-90'
                            : 'text-textSecondary/80',
                        )}
                      >
                        ({cat.count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Scrollable Certificate Grid */}
          <div className="flex-1 overflow-y-auto py-6 sm:py-8">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduced ? 0 : 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="editorial-container"
            >
              <div
                role="tabpanel"
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filteredCertificates.map((cert, idx) => {
                  const isThumbBroken = brokenThumbs[cert.id];
                  return (
                    <motion.article
                      key={cert.id}
                      initial={reduced ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduced ? 0 : 0.26,
                        delay: reduced ? 0 : Math.min(idx * 0.03, 0.22),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group flex flex-col overflow-hidden rounded-3xl border border-borderSubtle bg-bgSurface shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-royalPlum/35 hover:shadow-elevated"
                    >
                      {/* Thumbnail Container — neutral light document mat preserving original image colors */}
                      <button
                        type="button"
                        onClick={(e) => {
                          lastCardTriggerRef.current = e.currentTarget;
                          onSelectCertificate(
                            cert,
                            filteredCertificates,
                            e.currentTarget,
                          );
                        }}
                        aria-label={`View high-resolution certificate: ${cert.title}`}
                        className="relative aspect-[16/11] w-full overflow-hidden border-b border-borderSubtle bg-[#F6F4F0] p-3 text-left focus-visible:outline-none"
                      >
                        {isThumbBroken ? (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#D6CFC5] text-[#665D6D]">
                            <FileWarning className="h-6 w-6" />
                            <span className="font-mono text-xs">
                              Certificate image unavailable
                            </span>
                          </div>
                        ) : (
                          <img
                            src={cert.thumbnail}
                            alt={`${cert.title} certificate issued by ${cert.issuer}`}
                            width={cert.aspectWidth}
                            height={cert.aspectHeight}
                            loading="lazy"
                            decoding="async"
                            onError={() =>
                              setBrokenThumbs((prev) => ({
                                ...prev,
                                [cert.id]: true,
                              }))
                            }
                            className="h-full w-full rounded-lg object-contain transition-transform duration-300 ease-luxury group-hover:scale-[1.02]"
                          />
                        )}
                      </button>

                      {/* Card Content */}
                      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                        <div className="space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-textSecondary">
                              {cert.category}
                            </span>
                            {cert.recognition && (
                              <RecognitionBadge
                                label={cert.recognition}
                                tone={cert.recognitionTone}
                              />
                            )}
                          </div>

                          <div>
                            <h3 className="font-display text-xl sm:text-2xl font-semibold leading-snug text-textPrimary">
                              {cert.title}
                            </h3>
                            {cert.subtitle && (
                              <p className="text-xs font-medium text-royalPlum">
                                {cert.subtitle}
                              </p>
                            )}
                          </div>

                          <div className="space-y-1 text-xs text-textSecondary">
                            <p className="font-medium text-royalPlum">
                              {cert.issuer}
                              {cert.organization ? ` · ${cert.organization}` : ''}
                            </p>
                            <p className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                              <Calendar className="h-3 w-3 text-champagneGold" />
                              <span>{cert.date}</span>
                              {cert.duration && <span>· {cert.duration}</span>}
                              {cert.score && <span>· {cert.score}</span>}
                            </p>
                          </div>

                          <p className="text-xs sm:text-sm leading-relaxed text-textSecondary">
                            {cert.description}
                          </p>
                        </div>

                        <div className="border-t border-borderSubtle/70 pt-3">
                          <button
                            type="button"
                            onClick={(e) => {
                              lastCardTriggerRef.current = e.currentTarget;
                              onSelectCertificate(
                                cert,
                                filteredCertificates,
                                e.currentTarget,
                              );
                            }}
                            className="group/btn inline-flex min-h-[44px] w-full items-center justify-between rounded-2xl border border-borderSubtle bg-bgSecondary/60 px-4 text-xs sm:text-sm font-semibold text-textPrimary transition-colors hover:border-champagneGold hover:text-royalPlum"
                          >
                            <span>View Certificate</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

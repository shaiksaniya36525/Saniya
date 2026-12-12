import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Calendar,
  ChevronDown,
  ExternalLink,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { Reveal } from '@/components/animations/Reveal';
import type { CertificationItem } from '@/types/portfolio';
import { cn } from '@/utils/cn';

export function CertificationsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(
    portfolioData.certifications[0]?.id ?? null,
  );
  const [lightboxCert, setLightboxCert] = useState<CertificationItem | null>(
    null,
  );

  useEffect(() => {
    if (!lightboxCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxCert(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxCert]);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="section-padding bg-bgSecondary/45 border-y border-borderSubtle/70"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left Sticky Editorial Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-royalPlum">
                  05 · Credentials
                </span>
                <span className="h-[1px] w-10 bg-champagneGold/70" />
              </div>
              <h2
                id="certifications-heading"
                className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.4rem)] font-semibold leading-[1.08] text-textPrimary"
              >
                Learning &amp; Certifications
              </h2>
              <p className="mt-3 text-base leading-relaxed text-textSecondary">
                Academic certifications, intensive workshops, and technical programs strengthening core programming and modern development workflows.
              </p>
              <div className="mt-6 rounded-2xl border border-borderSubtle bg-bgSurface/80 p-4 text-xs text-textSecondary">
                Select any credential to expand its verified issuer details, score highlights, and key focus areas.
              </div>
            </Reveal>
          </div>

          {/* Right Expandable Credential Stack */}
          <div className="lg:col-span-7 space-y-3.5">
            {portfolioData.certifications.map((cert, idx) => {
              const isOpen = expandedId === cert.id;
              const panelId = `cert-panel-${cert.id}`;

              return (
                <Reveal key={cert.id} delay={0.04 * idx}>
                  <article
                    className={cn(
                      'editorial-card rounded-3xl overflow-hidden transition-all',
                      isOpen && 'border-royalPlum/35',
                    )}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setExpandedId((prev) =>
                          prev === cert.id ? null : cert.id,
                        )
                      }
                      className="flex min-h-[84px] w-full items-start justify-between gap-4 p-5 sm:p-6 text-left"
                    >
                      <div className="flex items-start gap-4 min-w-0">
                        <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-borderSubtle bg-bgSecondary text-royalPlum">
                          <Award className="h-5 w-5 text-champagneGold" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-textSecondary">
                              Credential {cert.number}
                            </span>
                            {cert.recognition && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--badge-gold-bg)] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--badge-gold-text)]">
                                <BadgeCheck className="h-3 w-3 text-champagneGold" />
                                <span>{cert.recognition}</span>
                              </span>
                            )}
                            {cert.score && (
                              <span className="rounded-full bg-[var(--badge-rose-bg)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--badge-rose-text)]">
                                Score: {cert.score}
                              </span>
                            )}
                          </div>

                          <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-textPrimary leading-snug">
                            {cert.title}
                          </h3>

                          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-textSecondary">
                            <span className="font-medium text-royalPlum">
                              {cert.issuer}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-xs">
                              <Calendar className="h-3 w-3 text-champagneGold" />
                              <span>{cert.dateOrDuration}</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      <ChevronDown
                        className={cn(
                          'mt-2 h-5 w-5 shrink-0 text-textSecondary transition-transform duration-300',
                          isOpen && 'rotate-180 text-royalPlum',
                        )}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-borderSubtle/80 bg-bgSecondary/35 px-5 py-4 sm:px-6 sm:py-5 space-y-3">
                            <p className="text-sm leading-relaxed text-textSecondary">
                              {cert.summary}
                            </p>

                            <div className="flex flex-wrap items-center gap-2">
                              {cert.durationNote && (
                                <span className="rounded-full border border-borderSubtle bg-bgSurface px-3 py-1 font-mono text-[11px] text-textPrimary">
                                  Duration: {cert.durationNote}
                                </span>
                              )}
                              {cert.topics.map((topic) => (
                                <span
                                  key={topic}
                                  className="rounded-full border border-borderSubtle bg-bgSurface px-3 py-1 font-mono text-[11px] text-textSecondary"
                                >
                                  {topic}
                                </span>
                              ))}
                            </div>

                            {(cert.certificateImage || cert.verificationUrl) && (
                              <div className="flex flex-wrap gap-2 pt-1">
                                {cert.certificateImage && (
                                  <button
                                    type="button"
                                    onClick={() => setLightboxCert(cert)}
                                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-borderSubtle bg-bgSurface px-3.5 text-xs font-medium text-textPrimary hover:border-champagneGold"
                                  >
                                    <ImageIcon className="h-3.5 w-3.5" />
                                    <span>Preview Certificate</span>
                                  </button>
                                )}
                                {cert.verificationUrl && (
                                  <a
                                    href={cert.verificationUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-borderSubtle bg-bgSurface px-3.5 text-xs font-medium text-royalPlum hover:border-champagneGold"
                                  >
                                    <span>Verify Credential</span>
                                    <ExternalLink className="h-3.5 w-3.5" />
                                  </a>
                                )}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Accessible Certificate Lightbox (activates when certificateImage is configured) */}
      <AnimatePresence>
        {lightboxCert && lightboxCert.certificateImage && (
          <div
            data-modal-overlay
            role="dialog"
            aria-modal="true"
            aria-label={`Certificate preview for ${lightboxCert.title}`}
            className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          >
            <div
              onClick={() => setLightboxCert(null)}
              className="fixed inset-0 bg-[#17121F]/75 backdrop-blur-sm"
            />
            <div className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-borderSubtle bg-bgSurface p-4 sm:p-6 shadow-elevated">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-borderSubtle">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-textPrimary">
                    {lightboxCert.title}
                  </h3>
                  <p className="text-xs text-textSecondary">
                    {lightboxCert.issuer} · {lightboxCert.dateOrDuration}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxCert(null)}
                  aria-label="Close certificate preview"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-borderSubtle text-textSecondary hover:text-textPrimary"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 max-h-[72vh] overflow-auto">
                <img
                  src={lightboxCert.certificateImage}
                  alt={`${lightboxCert.title} issued by ${lightboxCert.issuer}`}
                  className="mx-auto max-h-[70vh] w-auto rounded-xl object-contain"
                />
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

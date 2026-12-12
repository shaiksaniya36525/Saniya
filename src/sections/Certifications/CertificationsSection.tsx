import { lazy, Suspense, useCallback, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  FileWarning,
  Maximize2,
} from 'lucide-react';
import {
  getFeaturedCertificate,
  getPublishedCertificates,
  type Certificate,
  type CertificateFilterCategory,
} from '@/data/certificates';
import { Reveal } from '@/components/animations/Reveal';
import { RecognitionBadge } from '@/components/certificates/RecognitionBadge';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const CertificateGalleryModal = lazy(() =>
  import('@/components/certificates/CertificateGalleryModal').then((m) => ({
    default: m.CertificateGalleryModal,
  })),
);

const CertificateViewerModal = lazy(() =>
  import('@/components/certificates/CertificateViewerModal').then((m) => ({
    default: m.CertificateViewerModal,
  })),
);

interface ViewerState {
  certificate: Certificate;
  list: Certificate[];
  source: 'homepage' | 'gallery';
}

export function CertificationsSection() {
  const reduced = useReducedMotion();

  const certificates = useMemo(() => getPublishedCertificates(), []);
  const featured = useMemo(
    () => getFeaturedCertificate(certificates),
    [certificates],
  );

  const [galleryMounted, setGalleryMounted] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<CertificateFilterCategory>('All');
  const [viewerMounted, setViewerMounted] = useState(false);
  const [viewerState, setViewerState] = useState<ViewerState | null>(null);
  const [featuredImgBroken, setFeaturedImgBroken] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const homepageReturnTargetRef = useRef<HTMLElement | null>(null);
  const galleryTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    // Maximum 2-degree subtle perspective tilt
    setTilt({
      rx: (0.5 - py) * 4,
      ry: (px - 0.5) * 4,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, active: false });
  };

  const openViewerFromHomepage = useCallback(
    (cert: Certificate, triggerEl?: HTMLElement | null) => {
      homepageReturnTargetRef.current = triggerEl ?? null;
      setViewerMounted(true);
      setViewerState({
        certificate: cert,
        list: certificates,
        source: 'homepage',
      });
    },
    [certificates],
  );

  const openViewerFromGallery = useCallback(
    (cert: Certificate, filteredList: Certificate[]) => {
      setViewerMounted(true);
      setViewerState({
        certificate: cert,
        list: filteredList,
        source: 'gallery',
      });
    },
    [],
  );

  const closeViewer = useCallback(() => {
    const source = viewerState?.source;
    setViewerState(null);
    if (source === 'homepage') {
      window.setTimeout(() => {
        homepageReturnTargetRef.current?.focus({ preventScroll: true });
      }, 50);
    }
  }, [viewerState?.source]);

  const closeGallery = useCallback(() => {
    setGalleryOpen(false);
    window.setTimeout(() => {
      galleryTriggerRef.current?.focus({ preventScroll: true });
    }, 60);
  }, []);

  if (!featured) return null;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="section-padding bg-bgSecondary/45 border-y border-borderSubtle/70"
    >
      <div className="editorial-container">
        {/* Section Heading */}
        <Reveal>
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-royalPlum">
                Continuous Learning
              </span>
              <span className="h-[1px] w-10 bg-champagneGold/70" />
            </div>
            <h2
              id="certifications-heading"
              className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.4rem)] font-semibold leading-[1.08] text-textPrimary"
            >
              Certifications &amp; Achievements
            </h2>
          </div>
        </Reveal>

        {/* Featured Certificate Horizontal Showcase (52% Left / 48% Right on Desktop) */}
        <Reveal delay={0.08}>
          <article className="editorial-card mt-10 rounded-[2rem] p-5 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[52fr_48fr] lg:gap-12">
              {/* LEFT SIDE (52%) — Layered Document Stack + Original Featured Certificate */}
              <div
                onPointerMove={handleMouseMove}
                onPointerLeave={handleMouseLeave}
                className="group relative py-2 px-1 sm:px-3"
              >
                {/* Decorative CSS Document Layer 2 (Rearmost) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 sm:inset-5 rounded-2xl border border-borderSubtle bg-softLavender/60 shadow-soft transition-transform duration-300 ease-luxury -rotate-[2.4deg] group-hover:-translate-x-1.5 group-hover:translate-y-1.5 group-hover:-rotate-[3.2deg]"
                />

                {/* Decorative CSS Document Layer 1 (Middle) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 sm:inset-4 rounded-2xl border border-[#C5A276]/35 bg-bgSurface/90 shadow-soft transition-transform duration-300 ease-luxury rotate-[1.4deg] group-hover:translate-x-1.5 group-hover:-translate-y-1 group-hover:rotate-[2.1deg]"
                />

                {/* Front Original Certificate Frame */}
                <div
                  style={
                    reduced
                      ? undefined
                      : {
                          transform: `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
                          transition: tilt.active
                            ? 'transform 140ms ease-out'
                            : 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }
                  }
                  className="relative z-10 rounded-2xl border border-[#B8BDC7]/60 bg-gradient-to-br from-[#F7F4FA] via-[#FAF9FC] to-[#EFEBF6] dark:border-[#9CA3B2]/35 dark:from-[#261E31] dark:via-[#231B2D] dark:to-[#2C2338] p-3.5 sm:p-5 shadow-elevated transition-shadow duration-300 group-hover:shadow-[0_30px_65px_-18px_rgba(69,40,79,0.22)]"
                >
                  <button
                    type="button"
                    onClick={(e) => openViewerFromHomepage(featured, e.currentTarget)}
                    aria-label={`Inspect featured certificate: ${featured.title}`}
                    className="relative block w-full overflow-hidden rounded-xl bg-[#F8F6F2] focus-visible:outline-none"
                  >
                    {featuredImgBroken ? (
                      <div className="flex aspect-[1024/733] w-full flex-col items-center justify-center gap-2 border border-dashed border-[#D6CFC5] text-[#665D6D]">
                        <FileWarning className="h-7 w-7" />
                        <span className="font-mono text-xs">
                          Featured certificate image unavailable
                        </span>
                      </div>
                    ) : (
                      <img
                        src={featured.thumbnail}
                        alt={`${featured.title} certificate from ${featured.issuer}`}
                        width={featured.aspectWidth}
                        height={featured.aspectHeight}
                        loading="lazy"
                        decoding="async"
                        onError={() => setFeaturedImgBroken(true)}
                        className="aspect-[1024/733] w-full object-contain transition-transform duration-300 ease-luxury group-hover:scale-[1.012]"
                      />
                    )}
                  </button>

                  {/* Top-right Expand Icon resting cleanly on the outer silver frame corner */}
                  <button
                    type="button"
                    onClick={(e) => openViewerFromHomepage(featured, e.currentTarget)}
                    aria-label="Expand featured certificate viewer"
                    className="absolute -top-2.5 -right-2.5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-borderSubtle bg-bgSurface text-textPrimary shadow-elevated transition-all duration-200 sm:opacity-85 sm:group-hover:opacity-100 sm:group-hover:scale-105 hover:border-champagneGold hover:text-royalPlum"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* RIGHT SIDE (48%) — Focused Editorial Certificate Summary */}
              <div className="space-y-5">
                <div className="space-y-2.5">
                  <span className="inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-royalPlum">
                    Featured Certification
                  </span>

                  <h3 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.1] text-textPrimary">
                    {featured.title}
                  </h3>

                  <p className="text-sm sm:text-base font-medium text-royalPlum">
                    {featured.issuer}
                  </p>
                </div>

                {/* Maximum two compact metadata badges */}
                <div className="flex flex-wrap items-center gap-2">
                  {featured.recognition && (
                    <RecognitionBadge
                      label={featured.recognition}
                      tone={featured.recognitionTone}
                    />
                  )}
                  {featured.score && (
                    <span className="inline-flex items-center rounded-full border border-champagneGold/45 bg-[var(--badge-gold-bg)] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--badge-gold-text)]">
                      {featured.score} Score
                    </span>
                  )}
                </div>

                {/* Supporting Date & Duration */}
                <div className="inline-flex items-center gap-2 font-mono text-xs text-textSecondary">
                  <Calendar className="h-3.5 w-3.5 text-champagneGold shrink-0" />
                  <span>
                    {featured.date}
                    {featured.duration ? ` · ${featured.duration}` : ''}
                  </span>
                </div>

                {/* One-line description */}
                <p className="text-sm sm:text-base leading-relaxed text-textSecondary">
                  {featured.description}
                </p>

                {/* Primary View Certificate Action */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={(e) => openViewerFromHomepage(featured, e.currentTarget)}
                    className="group/view inline-flex min-h-[46px] items-center gap-2 rounded-full border border-borderSubtle bg-bgSurface px-5 py-2.5 text-sm font-semibold text-textPrimary shadow-soft transition-colors duration-200 hover:border-champagneGold hover:text-royalPlum"
                  >
                    <span>View Certificate</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/view:translate-x-0.5 group-hover/view:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Secondary Section Action — Opens Full-Screen Certificate Gallery */}
        <Reveal delay={0.14}>
          <div className="mt-8 flex justify-center">
            <button
              ref={galleryTriggerRef}
              type="button"
              onClick={() => {
                setGalleryMounted(true);
                setGalleryOpen(true);
              }}
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-royalPlum px-6 py-3 text-sm font-semibold tracking-wide text-white dark:text-[#17121F] shadow-editorial transition-opacity duration-200 hover:opacity-92"
            >
              <span>View All Certificates ({certificates.length})</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </Reveal>
      </div>

      {/* Lazy-Loaded Full-Screen Certificate Gallery & High-Resolution Viewer */}
      <Suspense fallback={null}>
        {galleryMounted && (
          <CertificateGalleryModal
            open={galleryOpen}
            viewerOpen={Boolean(viewerState)}
            certificates={certificates}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onClose={closeGallery}
            onSelectCertificate={(cert, list) =>
              openViewerFromGallery(cert, list)
            }
          />
        )}

        {viewerMounted && (
          <CertificateViewerModal
            certificate={viewerState?.certificate ?? null}
            certificatesList={viewerState?.list ?? []}
            onClose={closeViewer}
            onNavigate={(nextCert) =>
              setViewerState((prev) =>
                prev ? { ...prev, certificate: nextCert } : null,
              )
            }
          />
        )}
      </Suspense>
    </section>
  );
}

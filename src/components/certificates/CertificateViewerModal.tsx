import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileWarning,
  Loader2,
  Maximize,
  Minimize,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { Certificate } from '@/data/certificates';
import { RecognitionBadge } from '@/components/certificates/RecognitionBadge';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/utils/cn';

interface CertificateViewerModalProps {
  certificate: Certificate | null;
  certificatesList: Certificate[];
  onClose: () => void;
  onNavigate: (nextCert: Certificate) => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;

export function CertificateViewerModal({
  certificate,
  certificatesList,
  onClose,
  onNavigate,
}: CertificateViewerModalProps) {
  const reduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const pinchStartRef = useRef<{ dist: number; zoom: number } | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastTapRef = useRef<number>(0);

  const currentIndex = certificate
    ? certificatesList.findIndex((c) => c.id === certificate.id)
    : -1;
  const totalCount = certificatesList.length;
  const hasPrev = totalCount > 1 && currentIndex >= 0;
  const hasNext = totalCount > 1 && currentIndex >= 0;

  const goPrev = useCallback(() => {
    if (!hasPrev || totalCount <= 1) return;
    const prevIdx = (currentIndex - 1 + totalCount) % totalCount;
    onNavigate(certificatesList[prevIdx]);
  }, [certificatesList, currentIndex, hasPrev, onNavigate, totalCount]);

  const goNext = useCallback(() => {
    if (!hasNext || totalCount <= 1) return;
    const nextIdx = (currentIndex + 1) % totalCount;
    onNavigate(certificatesList[nextIdx]);
  }, [certificatesList, currentIndex, hasNext, onNavigate, totalCount]);

  const resetZoom = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const zoomIn = useCallback(() => {
    setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((z) => {
      const next = Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  }, []);

  const toggleDoubleZoom = useCallback(() => {
    setZoom((z) => {
      if (z > 1.05) {
        setPan({ x: 0, y: 0 });
        return 1;
      }
      return 2;
    });
  }, []);

  // Reset zoom/pan and track image load on certificate change
  useEffect(() => {
    resetZoom();
    setImgLoaded(false);
    setImgError(false);
  }, [certificate?.id, resetZoom]);

  // Preload adjacent high-resolution images when viewing
  useEffect(() => {
    if (!certificate || totalCount <= 1 || currentIndex < 0) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;

    const prevCert = certificatesList[(currentIndex - 1 + totalCount) % totalCount];
    const nextCert = certificatesList[(currentIndex + 1) % totalCount];
    [prevCert, nextCert].forEach((item) => {
      if (item?.image) {
        const preload = new Image();
        preload.src = item.image;
      }
    });
  }, [certificate, certificatesList, currentIndex, totalCount]);

  // Focus management, scroll lock & keyboard shortcuts
  useEffect(() => {
    if (!certificate) return;

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          onClose();
        }
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === '+' || event.key === '=') {
        event.preventDefault();
        zoomIn();
      } else if (event.key === '-' || event.key === '_') {
        event.preventDefault();
        zoomOut();
      } else if (event.key === '0') {
        event.preventDefault();
        resetZoom();
      } else if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => el.offsetParent !== null);
        if (!focusables.length) return;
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

    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, [certificate, goNext, goPrev, onClose, resetZoom, zoomIn, zoomOut]);

  const toggleFullscreen = async () => {
    if (!dialogRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await dialogRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen unsupported or blocked; safe no-op
    }
  };

  // Pointer drag-to-pan (mouse)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || zoom <= 1) return;
    e.preventDefault();
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !dragStartRef.current || zoom <= 1) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const limit = 260 * (zoom - 1);
    setPan({
      x: Math.max(-limit, Math.min(limit, dragStartRef.current.panX + dx)),
      y: Math.max(-limit, Math.min(limit, dragStartRef.current.panY + dy)),
    });
  };

  const handlePointerUp = () => {
    setDragging(false);
    dragStartRef.current = null;
  };

  // Touch pinch-to-zoom, pan when zoomed, double-tap zoom, and swipe navigation (when zoom === 1)
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      swipeStartRef.current = null;
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY,
      );
      pinchStartRef.current = { dist, zoom };
    } else if (e.touches.length === 1) {
      const now = Date.now();
      if (now - lastTapRef.current < 280) {
        toggleDoubleZoom();
        lastTapRef.current = 0;
        return;
      }
      lastTapRef.current = now;

      const touch = e.touches[0];
      if (zoom > 1.02) {
        swipeStartRef.current = null;
        dragStartRef.current = {
          x: touch.clientX,
          y: touch.clientY,
          panX: pan.x,
          panY: pan.y,
        };
      } else {
        swipeStartRef.current = { x: touch.clientX, y: touch.clientY };
      }
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchStartRef.current) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY,
      );
      const scale = dist / Math.max(1, pinchStartRef.current.dist);
      const nextZoom = Math.max(
        MIN_ZOOM,
        Math.min(MAX_ZOOM, Number((pinchStartRef.current.zoom * scale).toFixed(2))),
      );
      setZoom(nextZoom);
      if (nextZoom <= 1.02) setPan({ x: 0, y: 0 });
    } else if (e.touches.length === 1 && zoom > 1.02 && dragStartRef.current) {
      const touch = e.touches[0];
      const dx = touch.clientX - dragStartRef.current.x;
      const dy = touch.clientY - dragStartRef.current.y;
      const limit = 260 * (zoom - 1);
      setPan({
        x: Math.max(-limit, Math.min(limit, dragStartRef.current.panX + dx)),
        y: Math.max(-limit, Math.min(limit, dragStartRef.current.panY + dy)),
      });
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    pinchStartRef.current = null;
    dragStartRef.current = null;

    // Swipe navigation strictly disabled while zoomed or panning
    if (zoom <= 1.02 && swipeStartRef.current && e.changedTouches.length === 1) {
      const end = e.changedTouches[0];
      const dx = end.clientX - swipeStartRef.current.x;
      const dy = end.clientY - swipeStartRef.current.y;
      if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) goNext();
        else goPrev();
      }
    }
    swipeStartRef.current = null;
  };

  const positionLabel =
    currentIndex >= 0
      ? `${String(currentIndex + 1).padStart(2, '0')} / ${String(totalCount).padStart(2, '0')}`
      : '';

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          key="certificate-viewer-dialog"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="viewer-cert-title"
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: reduced ? 0.05 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] flex flex-col bg-[#F5F2EE] text-[#241F2B] dark:bg-[#191420] dark:text-[#FCF8FF]"
        >
          {/* Top Controls & Metadata Toolbar */}
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-borderSubtle bg-bgSurface/95 px-3 py-2.5 sm:px-6 sm:py-3 backdrop-blur-md">
            <div className="flex items-center gap-3 min-w-0">
              {positionLabel && (
                <span className="shrink-0 rounded-full border border-borderSubtle bg-bgSecondary px-3 py-1 font-mono text-xs font-medium text-royalPlum">
                  {positionLabel}
                </span>
              )}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2
                    id="viewer-cert-title"
                    className="truncate font-display text-lg sm:text-2xl font-semibold text-textPrimary"
                  >
                    {certificate.title}
                  </h2>
                  {certificate.recognition && (
                    <RecognitionBadge
                      label={certificate.recognition}
                      tone={certificate.recognitionTone}
                      className="hidden sm:inline-flex"
                    />
                  )}
                </div>
                <p className="truncate text-xs text-textSecondary">
                  {certificate.issuer} · {certificate.date}
                  {certificate.score ? ` · Score: ${certificate.score}` : ''}
                </p>
              </div>
            </div>

            {/* Zoom, Fullscreen & Close Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="flex items-center rounded-full border border-borderSubtle bg-bgSecondary/70 p-0.5">
                <button
                  type="button"
                  onClick={zoomOut}
                  disabled={zoom <= MIN_ZOOM}
                  aria-label="Zoom out certificate"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full text-textPrimary transition-colors hover:bg-bgSurface disabled:opacity-40"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="min-w-[3.1rem] text-center font-mono text-xs text-textPrimary">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={zoomIn}
                  disabled={zoom >= MAX_ZOOM}
                  aria-label="Zoom in certificate"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full text-textPrimary transition-colors hover:bg-bgSurface disabled:opacity-40"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={resetZoom}
                  disabled={zoom === 1 && pan.x === 0 && pan.y === 0}
                  aria-label="Reset zoom to fit screen"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full text-textSecondary transition-colors hover:bg-bgSurface hover:text-textPrimary disabled:opacity-40"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                className="hidden sm:inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-borderSubtle bg-bgSurface text-textPrimary transition-colors hover:border-champagneGold"
              >
                {isFullscreen ? (
                  <Minimize className="h-4 w-4" />
                ) : (
                  <Maximize className="h-4 w-4" />
                )}
              </button>

              {certificate.verificationUrl && (
                <a
                  href={certificate.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-borderSubtle bg-bgSurface px-3.5 text-xs font-medium text-royalPlum hover:border-champagneGold"
                >
                  <span>Verify</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              {certificate.allowDownload && (
                <a
                  href={certificate.image}
                  download={`${certificate.id}.webp`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-borderSubtle bg-bgSurface px-3.5 text-xs font-medium text-textPrimary hover:border-champagneGold"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>
              )}

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate viewer"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-borderSubtle bg-bgSurface text-textPrimary transition-colors hover:border-champagneGold hover:text-royalPlum"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </header>

          {/* Document Viewport Stage — neutral background, never inverts original certificate colors */}
          <div
            ref={stageRef}
            onDoubleClick={toggleDoubleZoom}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            style={{ touchAction: 'none' }}
            className={cn(
              'relative flex flex-1 items-center justify-center overflow-hidden bg-[#ECE9E3] dark:bg-[#16121C] p-3 sm:p-8 select-none',
              zoom > 1 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in',
            )}
          >
            {/* Loading indicator */}
            {!imgLoaded && !imgError && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <Loader2 className="h-6 w-6 animate-spin text-royalPlum" />
              </div>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={certificate.id}
                initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: reduced ? 0.05 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full w-full items-center justify-center"
              >
                {imgError ? (
                  <div className="flex flex-col items-center gap-3 rounded-2xl border border-borderSubtle bg-bgSurface p-8 text-center">
                    <FileWarning className="h-7 w-7 text-royalPlum" />
                    <p className="text-sm font-medium text-textPrimary">
                      Unable to display certificate image.
                    </p>
                  </div>
                ) : (
                  <img
                    src={certificate.image}
                    alt={`${certificate.title} issued by ${certificate.issuer}`}
                    width={certificate.aspectWidth}
                    height={certificate.aspectHeight}
                    draggable={false}
                    onLoad={() => setImgLoaded(true)}
                    onError={() => setImgError(true)}
                    style={{
                      transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                      transition: dragging
                        ? 'none'
                        : 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    className="max-h-full max-w-full rounded-lg bg-white object-contain shadow-elevated [filter:none!important]"
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Previous / Next Navigation Arrows */}
            {totalCount > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous certificate"
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-borderSubtle bg-bgSurface/92 text-textPrimary shadow-elevated backdrop-blur-sm transition-all hover:border-champagneGold hover:text-royalPlum"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next certificate"
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-borderSubtle bg-bgSurface/92 text-textPrimary shadow-elevated backdrop-blur-sm transition-all hover:border-champagneGold hover:text-royalPlum"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* Subtle Bottom Helper Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-borderSubtle bg-bgSurface/95 px-4 py-2 text-[11px] font-mono text-textSecondary">
            <span className="hidden sm:inline">
              ←/→ Navigate · +/- Zoom · 0 Reset · Double-click to zoom · Esc Close
            </span>
            <span className="sm:hidden">
              Pinch or double-tap to zoom · Swipe to switch
            </span>
            <span>Original document colors preserved</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

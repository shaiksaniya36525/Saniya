import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Download,
  ExternalLink,
  FileText,
  Printer,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { SSMonogram } from '@/components/common/SSMonogram';
import { cn } from '@/utils/cn';

interface ResumeViewerModalProps {
  open: boolean;
  onClose: () => void;
}

function FormattedResumeSheet() {
  return (
    <div className="bg-white text-[#241F2B] p-6 sm:p-10 space-y-5 text-sm leading-relaxed">
      <div className="flex items-start justify-between gap-4 border-b-2 border-[#C5A276] pb-4">
        <div>
          <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#241F2B]">
            {portfolioData.brand.name}
          </h3>
          <p className="font-display italic text-lg text-[#613B70]">
            Computer Science Engineering Student · {portfolioData.brand.title}
          </p>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#665D6D]">
            <span>{portfolioData.brand.location}</span>
            <span>·</span>
            <a
              href={`mailto:${portfolioData.brand.email}`}
              className="text-[#45284F] underline-offset-2 hover:underline"
            >
              {portfolioData.brand.email}
            </a>
            <span>·</span>
            <a
              href="https://linkedin.com/in/saniyashaik2006"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#45284F] underline-offset-2 hover:underline"
            >
              linkedin.com/in/saniyashaik2006
            </a>
            <span>·</span>
            <a
              href="https://github.com/shaiksaniya36525"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#45284F] underline-offset-2 hover:underline"
            >
              github.com/shaiksaniya36525
            </a>
          </div>
        </div>
        <SSMonogram size={52} />
      </div>

      <div>
        <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#613B70] border-b border-[#E9E1EA] pb-1 mb-2">
          Profile
        </h4>
        <p className="text-xs sm:text-sm text-[#362F3F]">
          {portfolioData.about.paragraphs.join(' ')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-7 space-y-5">
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#613B70] border-b border-[#E9E1EA] pb-1 mb-2.5">
              Selected Projects
            </h4>
            <div className="space-y-3.5">
              {portfolioData.projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <strong className="text-sm text-[#241F2B]">
                      {proj.title}
                    </strong>
                    <span className="font-mono text-[11px] text-[#665D6D]">
                      {proj.technologies.join(' · ')}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-[#613B70]">
                    {proj.category}
                    {proj.liveUrl
                      ? ` · ${proj.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}`
                      : ''}
                  </div>
                  <p className="mt-1 text-xs text-[#4A4252]">{proj.summary}</p>
                  <p className="mt-1 text-xs text-[#665D6D]">
                    Features: {proj.features.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#613B70] border-b border-[#E9E1EA] pb-1 mb-2.5">
              Education
            </h4>
            {portfolioData.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <strong className="text-sm text-[#241F2B]">
                    {edu.degree} — {edu.specialization}
                  </strong>
                  <span className="font-mono text-xs font-medium text-[#45284F]">
                    CGPA: {edu.cgpa}
                  </span>
                </div>
                <div className="text-xs text-[#613B70]">
                  {edu.institution} · {edu.location}
                </div>
                <div className="mt-2 rounded-r-lg border-l-2 border-[#C5A276] bg-[#F5EFF8] px-3 py-2 text-xs text-[#241F2B]">
                  <strong>Academic Achievement:</strong> {edu.achievementDetail}
                </div>
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#613B70] border-b border-[#E9E1EA] pb-1 mb-2.5">
              Hackathons &amp; Ideathons
            </h4>
            <div className="space-y-2.5">
              {portfolioData.hackathons.map((h) => (
                <div key={h.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <strong className="text-xs sm:text-sm text-[#241F2B]">
                      {h.title} ({h.participationType})
                    </strong>
                    <span className="font-mono text-[11px] text-[#665D6D]">
                      {h.date}
                    </span>
                  </div>
                  <div className="text-xs text-[#613B70]">
                    {h.categoryOrTheme} · {h.organizer}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-5 space-y-5">
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#613B70] border-b border-[#E9E1EA] pb-1 mb-2.5">
              Technical Toolkit
            </h4>
            <div className="space-y-2 text-xs">
              {portfolioData.skillCategories
                .filter((cat) => cat.id !== 'all')
                .map((cat) => {
                  const list = portfolioData.skills
                    .filter((s) => s.category === cat.id)
                    .map((s) =>
                      s.qualifier ? `${s.name} (${s.qualifier})` : s.name,
                    );
                  return (
                    <div key={cat.id}>
                      <div className="font-semibold text-[#45284F]">
                        {cat.label}
                      </div>
                      <div className="text-[#4A4252]">{list.join(', ')}</div>
                    </div>
                  );
                })}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#613B70] border-b border-[#E9E1EA] pb-1 mb-2.5">
              Certifications &amp; Training
            </h4>
            <div className="space-y-2 text-xs">
              {portfolioData.certifications.map((cert) => (
                <div key={cert.id}>
                  <div className="font-semibold text-[#241F2B]">
                    {cert.title}
                    {cert.score && (
                      <span className="ml-1.5 rounded bg-[#F5EFF8] px-1.5 py-0.5 font-mono text-[10px] text-[#45284F]">
                        {cert.score}
                        {cert.recognition ? ` · ${cert.recognition}` : ''}
                      </span>
                    )}
                  </div>
                  <div className="text-[#665D6D]">
                    {cert.issuer} · {cert.dateOrDuration}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#613B70] border-b border-[#E9E1EA] pb-1 mb-2">
              Languages &amp; Interests
            </h4>
            <p className="text-xs text-[#4A4252]">
              <strong className="text-[#45284F]">Languages:</strong>{' '}
              {portfolioData.contact.languages.join(', ')}
            </p>
            <p className="mt-1 text-xs text-[#4A4252]">
              <strong className="text-[#45284F]">Interests:</strong>{' '}
              {portfolioData.about.interests.join(', ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ResumeViewerModal({ open, onClose }: ResumeViewerModalProps) {
  const [zoom, setZoom] = useState(100);
  const [viewMode, setViewMode] = useState<'sheet' | 'pdf'>('sheet');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, open]);

  const handlePrint = () => {
    onClose();
    window.setTimeout(() => {
      window.print();
    }, 180);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="resume-viewer-dialog"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          data-modal-overlay
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-[75] flex items-center justify-center p-2 sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#17121F]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-borderSubtle bg-bgSurface shadow-elevated"
          >
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-borderSubtle px-4 py-3 sm:px-6">
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-display text-xl sm:text-2xl font-semibold text-textPrimary"
                >
                  Shaik Saniya — Public Resume
                </h2>
                <p className="flex items-center gap-1.5 text-xs text-textSecondary">
                  <ShieldCheck className="h-3.5 w-3.5 text-champagneGold" />
                  <span>Privacy-safe recruiter edition</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="hidden sm:flex items-center rounded-full border border-borderSubtle bg-bgSecondary/70 p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('sheet')}
                    className={cn(
                      'min-h-[34px] rounded-full px-3 text-xs font-medium transition-colors',
                      viewMode === 'sheet'
                        ? 'bg-bgSurface text-textPrimary shadow-soft'
                        : 'text-textSecondary hover:text-textPrimary',
                    )}
                  >
                    Interactive View
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('pdf')}
                    className={cn(
                      'min-h-[34px] rounded-full px-3 text-xs font-medium transition-colors',
                      viewMode === 'pdf'
                        ? 'bg-bgSurface text-textPrimary shadow-soft'
                        : 'text-textSecondary hover:text-textPrimary',
                    )}
                  >
                    PDF File
                  </button>
                </div>

                <div className="hidden md:flex items-center rounded-full border border-borderSubtle bg-bgSecondary/60 px-1.5 py-1">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(75, z - 15))}
                    aria-label="Zoom out resume preview"
                    className="flex h-8 w-8 items-center justify-center rounded-full text-textSecondary hover:text-textPrimary"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="min-w-[3.2rem] text-center font-mono text-xs text-textPrimary">
                    {zoom}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(130, z + 15))}
                    aria-label="Zoom in resume preview"
                    className="flex h-8 w-8 items-center justify-center rounded-full text-textSecondary hover:text-textPrimary"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-borderSubtle px-3.5 text-xs font-medium text-textPrimary transition-colors hover:border-champagneGold"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Print View</span>
                </button>

                <a
                  href={portfolioData.brand.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-borderSubtle px-3.5 text-xs font-medium text-textPrimary transition-colors hover:border-champagneGold"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open PDF Tab</span>
                </a>

                <a
                  href={portfolioData.brand.resumeUrl}
                  download={portfolioData.brand.resumeFilename}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-royalPlum px-4 text-xs font-semibold text-white dark:text-[#17121F] transition-opacity hover:opacity-92"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-borderSubtle text-textSecondary transition-colors hover:text-textPrimary"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Interactive Resume Body */}
            <div className="relative flex-1 overflow-auto bg-bgSecondary/55 p-3 sm:p-6">
              {viewMode === 'pdf' ? (
                <div
                  className="mx-auto h-full min-h-[680px] overflow-hidden rounded-2xl border border-borderSubtle bg-white shadow-editorial transition-all duration-200"
                  style={{ width: `${zoom}%`, maxWidth: '100%' }}
                >
                  <object
                    data={`${portfolioData.brand.resumeUrl}#toolbar=0&navpanes=0&view=FitH`}
                    type="application/pdf"
                    className="h-full w-full min-h-[680px]"
                    aria-label="Shaik Saniya Privacy-Safe Resume PDF"
                  >
                    <FormattedResumeSheet />
                  </object>
                </div>
              ) : (
                <div
                  className="mx-auto overflow-hidden rounded-2xl border border-borderSubtle bg-white shadow-editorial transition-all duration-200"
                  style={{
                    width: `${Math.min(100, zoom)}%`,
                    maxWidth: '900px',
                    transform:
                      zoom > 100 ? `scale(${zoom / 100})` : undefined,
                    transformOrigin: 'top center',
                  }}
                >
                  <FormattedResumeSheet />
                </div>
              )}

              {/* Accessible Mobile Footer Action */}
              <div className="mt-4 flex sm:hidden flex-col gap-2">
                <a
                  href={portfolioData.brand.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-borderSubtle bg-bgSurface px-4 text-sm font-medium text-textPrimary"
                >
                  <FileText className="h-4 w-4 text-royalPlum" />
                  <span>Open Native PDF</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

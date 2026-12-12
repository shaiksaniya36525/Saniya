import {
  Check,
  Copy,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { useState } from 'react';
import { portfolioData } from '@/data/portfolio';
import { Reveal } from '@/components/animations/Reveal';
import { ContactForm } from '@/components/contact/ContactForm';
import { copyText } from '@/utils/share';

interface ContactSectionProps {
  onNotify: (msg: string) => void;
}

export function ContactSection({ onNotify }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyText(portfolioData.brand.email);
    if (ok) {
      setCopied(true);
      onNotify('Email copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-padding"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left: Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-royalPlum">
                  06 · Connect
                </span>
                <span className="h-[1px] w-10 bg-champagneGold/70" />
              </div>
              <h2
                id="contact-heading"
                className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.4rem)] font-semibold leading-[1.08] text-textPrimary"
              >
                {portfolioData.contact.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-textSecondary">
                {portfolioData.contact.description}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="editorial-card rounded-3xl p-6 space-y-5">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-textSecondary">
                    Direct Email
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={`mailto:${portfolioData.brand.email}`}
                      className="link-underline text-sm sm:text-base font-semibold text-textPrimary break-all"
                    >
                      {portfolioData.brand.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-borderSubtle bg-bgSecondary px-3.5 text-xs font-medium text-textPrimary transition-colors hover:border-champagneGold"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-champagneGold" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="border-t border-borderSubtle pt-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-textSecondary">
                    Location
                  </div>
                  <p className="mt-1.5 flex items-center gap-2 text-sm text-textPrimary">
                    <MapPin className="h-4 w-4 text-champagneGold shrink-0" />
                    <span>{portfolioData.brand.location}</span>
                  </p>
                </div>

                <div className="border-t border-borderSubtle pt-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-textSecondary mb-2.5">
                    Profiles
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={
                        portfolioData.brand.socials.find(
                          (s) => s.id === 'linkedin',
                        )?.href
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-borderSubtle bg-bgSecondary/70 px-4 text-xs sm:text-sm font-medium text-textPrimary transition-colors hover:border-champagneGold hover:text-royalPlum"
                    >
                      <Linkedin className="h-4 w-4" />
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href={
                        portfolioData.brand.socials.find(
                          (s) => s.id === 'github',
                        )?.href
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-borderSubtle bg-bgSecondary/70 px-4 text-xs sm:text-sm font-medium text-textPrimary transition-colors hover:border-champagneGold hover:text-royalPlum"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={`mailto:${portfolioData.brand.email}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-borderSubtle bg-bgSecondary/70 px-4 text-xs sm:text-sm font-medium text-textPrimary transition-colors hover:border-champagneGold hover:text-royalPlum"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Email</span>
                    </a>
                  </div>
                </div>

                <div className="border-t border-borderSubtle pt-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-textSecondary mb-2.5">
                    <Globe className="h-3.5 w-3.5 text-champagneGold" />
                    <span>Languages</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {portfolioData.contact.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-full border border-borderSubtle bg-bgSecondary/60 px-3 py-1 text-xs font-medium text-textPrimary"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Interactive Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.14}>
              <ContactForm onNotify={onNotify} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

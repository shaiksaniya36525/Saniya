import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { SSMonogram } from '@/components/common/SSMonogram';
import { portfolioData } from '@/data/portfolio';

export function FooterSection() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-borderSubtle bg-bgSecondary/40 py-10 sm:py-12">
      <div className="editorial-container">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Left: Monogram + Identity */}
          <div className="flex items-center gap-3.5">
            <SSMonogram size={40} />
            <div>
              <div className="font-display text-xl font-semibold text-textPrimary">
                {portfolioData.brand.name}
              </div>
              <p className="text-xs text-textSecondary">
                {portfolioData.brand.footerTagline}
              </p>
            </div>
          </div>

          {/* Center/Right: Links & Back to top */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={
                portfolioData.brand.socials.find((s) => s.id === 'github')?.href
              }
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-borderSubtle bg-bgSurface text-textSecondary transition-colors hover:border-champagneGold hover:text-royalPlum"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={
                portfolioData.brand.socials.find((s) => s.id === 'linkedin')
                  ?.href
              }
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-borderSubtle bg-bgSurface text-textSecondary transition-colors hover:border-champagneGold hover:text-royalPlum"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${portfolioData.brand.email}`}
              aria-label="Send email"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-borderSubtle bg-bgSurface text-textSecondary transition-colors hover:border-champagneGold hover:text-royalPlum"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-borderSubtle bg-bgSurface px-4 text-xs font-medium text-textPrimary transition-colors hover:border-champagneGold hover:text-royalPlum"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-borderSubtle/80 pt-6 text-xs text-textSecondary sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {portfolioData.brand.name}. All rights reserved. · Developed by Saniya
          </span>
          <span className="font-mono">
            {portfolioData.brand.location}
          </span>
        </div>
      </div>
    </footer>
  );
}

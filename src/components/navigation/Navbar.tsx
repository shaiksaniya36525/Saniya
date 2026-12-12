import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { SSMonogram } from '@/components/common/SSMonogram';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { useActiveSection } from '@/hooks/useActiveSection';
import { portfolioData } from '@/data/portfolio';
import type { ThemeMode } from '@/types/portfolio';
import { cn } from '@/utils/cn';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar({
  theme,
  onToggleTheme,
  onOpenResume,
  onOpenCommandPalette,
}: NavbarProps) {
  const { progress, scrollY, scrollDirection } = useScrollProgress();
  const activeSection = useActiveSection(SECTION_IDS);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const shouldHide =
    scrollY > 180 &&
    scrollDirection === 'down' &&
    !mobileOpen &&
    !focusInside;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navigateTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      onFocus={() => setFocusInside(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocusInside(false);
        }
      }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-luxury',
        shouldHide ? '-translate-y-full' : 'translate-y-0',
      )}
    >
      <div className="editorial-container pt-3 pb-2">
        <nav
          aria-label="Primary Navigation"
          className={cn(
            'relative overflow-hidden flex items-center justify-between rounded-full border px-3.5 py-2 sm:px-5 transition-all duration-300',
            scrollY > 24 || mobileOpen
              ? 'border-borderSubtle bg-[var(--nav-bg)] shadow-editorial backdrop-blur-lg'
              : 'border-borderSubtle/70 bg-[var(--nav-bg)]/75 backdrop-blur-md',
          )}
        >
          {scrollY > 60 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-5 bottom-0 h-[1.5px] overflow-hidden rounded-full bg-borderSubtle/40"
            >
              <div
                className="h-full origin-left bg-gradient-to-r from-royalPlum via-dustyRose to-royalPlum transition-transform duration-150"
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>
          )}
          {/* Left: SS Monogram + Shaik Saniya */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home');
            }}
            className="flex min-h-[44px] items-center gap-2.5 pr-2 text-textPrimary transition-opacity hover:opacity-85"
          >
            <SSMonogram size={34} />
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-semibold tracking-tight">
                {portfolioData.brand.name}
              </span>
              <span className="hidden sm:inline font-mono text-[10px] tracking-[0.14em] uppercase text-textSecondary">
                Software Developer
              </span>
            </div>
          </a>

          {/* Center: Desktop Section Links */}
          <ul className="hidden lg:flex items-center gap-1" role="list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'relative inline-flex min-h-[40px] items-center px-3.5 py-1.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'text-royalPlum'
                        : 'text-textSecondary hover:text-textPrimary',
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-x-3 bottom-1 h-[1.5px] rounded-full bg-champagneGold"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Command Palette + Theme Switcher + Resume */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette (Command or Control plus K)"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border border-borderSubtle bg-bgSurface/75 px-2.5 sm:px-3 text-xs font-medium text-textSecondary transition-colors hover:border-champagneGold hover:text-textPrimary"
            >
              <Search className="h-4 w-4" />
              <span className="hidden xl:inline font-mono text-[11px] tracking-wider">
                ⌘K
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'light'
                  ? 'Switch to dark mode'
                  : 'Switch to light mode'
              }
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-borderSubtle bg-bgSurface/75 text-textPrimary transition-colors hover:border-champagneGold hover:text-royalPlum"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4 text-champagneGold" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex min-h-[44px] items-center gap-2 rounded-full bg-royalPlum px-4 py-2 text-xs font-semibold tracking-wide text-white dark:text-[#17121F] transition-all hover:opacity-92 shadow-soft"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-borderSubtle bg-bgSurface/80 text-textPrimary transition-colors hover:border-champagneGold"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>

        {/* Accessible Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 rounded-3xl border border-borderSubtle bg-bgSurface p-4 shadow-elevated lg:hidden"
            >
              <ul className="flex flex-col gap-1" role="list">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(item.id);
                        }}
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                          'flex min-h-[44px] items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-softLavender text-royalPlum'
                            : 'text-textPrimary hover:bg-bgSecondary',
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-champagneGold" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-3 pt-3 border-t border-borderSubtle flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-royalPlum px-4 py-2.5 text-sm font-semibold text-white dark:text-[#17121F]"
                >
                  <FileText className="h-4 w-4" />
                  <span>View Resume</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

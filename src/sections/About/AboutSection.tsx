import { portfolioData } from '@/data/portfolio';
import { Reveal } from '@/components/animations/Reveal';
import { CountUpNumber } from '@/components/animations/CountUpNumber';
import { TiltCard3D } from '@/components/common/TiltCard3D';
import { Award, Sparkles } from 'lucide-react';

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-padding relative bg-bgSecondary/45 border-y border-borderSubtle/70"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Editorial Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-royalPlum">
                  01 · Profile
                </span>
                <span className="h-[1px] w-10 bg-champagneGold/70" />
              </div>
              <h2
                id="about-heading"
                className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.4rem)] font-semibold leading-[1.08] text-textPrimary"
              >
                {about.heading}
              </h2>
            </Reveal>

            <div className="space-y-5 text-base sm:text-[17px] leading-[1.78] text-textSecondary">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal key={index} delay={0.06 * (index + 1)}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            {/* Compact Personal Interests */}
            <Reveal delay={0.22}>
              <div className="pt-4 border-t border-borderSubtle">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-textSecondary">
                  <Sparkles className="h-3.5 w-3.5 text-champagneGold" />
                  <span>Personal Interests</span>
                </div>
                <ul className="flex flex-wrap gap-2" aria-label="Personal interests">
                  {about.interests.map((interest) => (
                    <li
                      key={interest}
                      className="rounded-full border border-borderSubtle bg-bgSurface px-3.5 py-1.5 text-xs sm:text-sm font-medium text-textPrimary"
                    >
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Verified Academic Highlights Column */}
          <div className="lg:col-span-5 space-y-4">
            {about.highlights.map((item, idx) => (
              <Reveal key={item.id} delay={0.08 * idx}>
                <TiltCard3D maxTilt={2.6} className="rounded-3xl">
                  <article className="editorial-card rounded-3xl p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-textPrimary">
                        {item.id === 'cgpa' && item.numericValue !== undefined ? (
                          <>
                            <CountUpNumber value={item.numericValue} decimals={1} />
                            <span className="text-2xl sm:text-3xl text-textSecondary">
                              /10
                            </span>
                          </>
                        ) : item.id === 'rank' && item.numericValue !== undefined ? (
                          <>
                            <CountUpNumber value={item.numericValue} decimals={0} />
                            <span className="font-display italic text-2xl sm:text-3xl text-royalPlum">
                              st Place
                            </span>
                          </>
                        ) : item.id === 'nptel' && item.numericValue !== undefined ? (
                          <>
                            <CountUpNumber
                              value={item.numericValue}
                              decimals={0}
                              suffix="%"
                            />
                            <span className="ml-2 font-display italic text-2xl sm:text-3xl text-royalPlum">
                              Elite
                            </span>
                          </>
                        ) : (
                          item.displayValue
                        )}
                      </div>
                      <h3 className="mt-2 text-base font-semibold text-textPrimary">
                        {item.label}
                      </h3>
                      <p className="mt-1 text-sm text-textSecondary leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                    {item.badge && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--badge-gold-bg)] border border-champagneGold/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--badge-gold-text)]">
                        <Award className="h-3 w-3 text-champagneGold" />
                        <span>{item.badge}</span>
                      </span>
                    )}
                  </div>
                  </article>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Calendar, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { Reveal } from '@/components/animations/Reveal';
import { TiltCard3D } from '@/components/common/TiltCard3D';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function EducationSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !timelineRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: 0.4,
          },
        },
      );
    }, timelineRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="section-padding"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left: Education Timeline */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-royalPlum">
                  04 · Academics
                </span>
                <span className="h-[1px] w-10 bg-champagneGold/70" />
              </div>
              <h2
                id="education-heading"
                className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.4rem)] font-semibold leading-[1.08] text-textPrimary"
              >
                Education &amp; Academic Journey
              </h2>
            </Reveal>

            <div ref={timelineRef} className="relative mt-10 pl-7 sm:pl-9">
              {/* Vertical track */}
              <div
                aria-hidden="true"
                className="absolute left-2.5 top-2 bottom-2 w-[1px] bg-borderSubtle"
              />
              {/* Animated gold/plum line */}
              <div
                ref={lineRef}
                aria-hidden="true"
                className="absolute left-2.5 top-2 bottom-2 w-[1.5px] origin-top bg-gradient-to-b from-champagneGold via-royalPlum to-dustyRose"
              />

              {portfolioData.education.map((edu) => (
                <Reveal key={edu.id}>
                  <TiltCard3D maxTilt={2.2} className="rounded-3xl">
                    <article className="relative editorial-card rounded-3xl p-6 sm:p-8">
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-[2.15rem] sm:-left-[2.65rem] top-8 flex h-5 w-5 items-center justify-center rounded-full border border-champagneGold bg-bgPrimary"
                    >
                      <span className="h-2 w-2 rounded-full bg-royalPlum" />
                    </span>

                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-royalPlum">
                          <GraduationCap className="h-4 w-4 text-champagneGold" />
                          <span>Undergraduate Degree</span>
                        </div>
                        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-textPrimary">
                          {edu.degree}
                        </h3>
                        <p className="font-display italic text-lg sm:text-xl text-royalPlum">
                          {edu.specialization}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-borderSubtle bg-bgSecondary/80 px-4 py-2.5 text-right">
                        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-textSecondary">
                          Current CGPA
                        </div>
                        <div className="font-display text-2xl font-semibold text-textPrimary">
                          {edu.cgpa}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-textSecondary">
                      <span className="font-medium text-textPrimary">
                        {edu.institution}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-champagneGold" />
                        <span>{edu.location}</span>
                      </span>
                    </div>

                    {/* Champagne-Gold Highlighted Academic Achievement */}
                    <div className="mt-6 rounded-2xl border border-champagneGold/45 bg-[var(--badge-gold-bg)] p-4 sm:p-5">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bgSurface text-champagneGold shadow-soft">
                          <Award className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--badge-gold-text)]">
                            {edu.achievementTitle}
                          </div>
                          <p className="mt-1 text-sm font-medium text-textPrimary leading-relaxed">
                            {edu.achievementDetail}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Focus areas */}
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {edu.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="rounded-full border border-borderSubtle bg-bgSecondary/70 px-3 py-1 font-mono text-xs text-textSecondary"
                        >
                          {area}
                        </li>
                      ))}
                    </ul>
                    </article>
                  </TiltCard3D>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: Integrated Hackathons & Workshops Participation Timeline */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-royalPlum">
                  Events &amp; Sprints
                </span>
                <span className="h-[1px] w-10 bg-champagneGold/70" />
              </div>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-textPrimary">
                Hackathons &amp; Workshops
              </h3>
              <p className="mt-2 text-sm text-textSecondary">
                Collaborative development sprints and ideathons focused on practical problem framing and applied engineering.
              </p>
            </Reveal>

            <div className="mt-8 space-y-4">
              {portfolioData.hackathons.map((event, idx) => (
                <Reveal key={event.id} delay={0.08 * (idx + 1)}>
                  <article className="editorial-card rounded-3xl p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs tracking-[0.16em] uppercase text-royalPlum">
                        Event {event.number} · {event.participationType}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-textSecondary">
                        <Calendar className="h-3.5 w-3.5 text-champagneGold" />
                        <span>{event.date}</span>
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-display text-2xl font-semibold text-textPrimary">
                      {event.title}
                    </h4>

                    <div className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[var(--badge-rose-bg)] px-3 py-0.5 text-xs font-medium text-[var(--badge-rose-text)]">
                      <Sparkles className="h-3 w-3" />
                      <span>{event.categoryOrTheme}</span>
                    </div>

                    <p className="mt-3 text-sm text-textSecondary leading-relaxed">
                      {event.summary}
                    </p>

                    <div className="mt-3 border-t border-borderSubtle pt-3 text-xs text-textSecondary">
                      Organized by{' '}
                      <span className="font-medium text-textPrimary">
                        {event.organizer}
                      </span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

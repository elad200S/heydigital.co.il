import { useLayoutEffect, useRef } from 'react';
import type { LucideIcon } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSectionReveal } from '@/hooks/useSectionReveal';

gsap.registerPlugin(ScrollTrigger);

export interface CaseStudyProject {
  name: string;
  description: string;
  stat1: { value: string; label: string };
  stat2: { value: string; label: string };
  image: string;
  icon: LucideIcon;
}

interface CaseStudyReelProps {
  id?: string;
  badge: string;
  tag: string;
  heading: string;
  description: string;
  projects: CaseStudyProject[];
  /** Subtle background tint so three consecutive reels don't read as one repeated block */
  tint?: 'default' | 'primary' | 'accent';
  /** Mirrors which side the image sits on, alternating the layout between topics */
  reverse?: boolean;
}

const TINT_BACKGROUND: Record<NonNullable<CaseStudyReelProps['tint']>, string> = {
  default: 'hsl(var(--background))',
  primary: 'hsl(var(--primary-light))',
  accent: 'hsl(var(--accent-light))',
};

// shortscut's "Featured projects" signature, generalized: a tall static track
// with a position:sticky viewport-height window inside it, holding every
// slide absolutely stacked on top of each other; scroll progress through the
// track crossfades opacity from one stacked slide to the next. One topic per
// instance — mount this three times for three different themes.
const CaseStudyReel = ({ id, badge, tag, heading, description, projects, tint = 'default', reverse = false }: CaseStudyReelProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  useSectionReveal(sectionRef);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const slides = gsap.utils.toArray<HTMLElement>('.reel-slide', trackRef.current!);
      const visuals = gsap.utils.toArray<HTMLElement>('.reel-visual', trackRef.current!);
      const texts = gsap.utils.toArray<HTMLElement>('.reel-text', trackRef.current!);

      gsap.set(slides, { opacity: 0 });
      gsap.set(visuals, { scale: 1.06 });
      gsap.set(texts, { y: 18 });
      gsap.set(slides[0], { opacity: 1 });
      gsap.set(visuals[0], { scale: 1 });
      gsap.set(texts[0], { y: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
        },
      });

      slides.forEach((slide, i) => {
        if (i === slides.length - 1) return;
        const next = slides[i + 1];
        // Outgoing: image settles back slightly as it fades (lead), text
        // follows a beat later (support) — not a flat opacity cut.
        tl.to(visuals[i], { scale: 0.96, duration: 0.4, ease: 'power1.in' }, i + 0.6)
          .to(slide, { opacity: 0, duration: 0.3, ease: 'none' }, i + 0.7)
          .fromTo(visuals[i + 1], { scale: 1.06 }, { scale: 1, duration: 0.45, ease: 'power2.out' }, i + 0.65)
          .fromTo(texts[i + 1], { y: 18 }, { y: 0, duration: 0.4, ease: 'power2.out' }, i + 0.72)
          .to(next, { opacity: 1, duration: 0.3, ease: 'none' }, i + 0.65);
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [projects]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className="relative py-24 md:py-16"
      style={{ background: TINT_BACKGROUND[tint] }}
      dir="rtl"
    >
      <div data-reveal data-reveal-stagger className="container reel-heading mb-6 md:mb-10 flex flex-col items-start gap-5">
        <span className="tag-hover text-xs font-semibold tracking-widest" style={{ padding: '0.4em 0.9em' }}>
          {tag}
        </span>
        <h2
          className="text-foreground"
          style={{ fontSize: 'clamp(2rem, 4.8vw, 3.8rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1 }}
        >
          {heading} <span style={{ color: 'hsl(var(--accent))' }}>({badge})</span>
        </h2>
        <p className="max-w-md text-foreground-muted leading-relaxed">{description}</p>
      </div>

      {/* Pinned crossfade track — height sets how long the window stays pinned */}
      <div ref={trackRef} style={{ height: `${projects.length * 70}vh` }} className="relative">
        <div className="sticky top-0 h-screen overflow-hidden">
          {projects.map((project, i) => (
            <div key={project.name} className="reel-slide absolute inset-0 flex items-center">
              <div className="container grid md:grid-cols-2 gap-10 md:gap-16 items-center">
                <div className={`reel-text ${reverse ? 'md:order-2' : ''}`}>
                  <div className="flex items-center gap-2 mb-4 text-muted-foreground">
                    <project.icon className="w-5 h-5" />
                    <span className="text-sm font-semibold">{project.name}</span>
                    <span className="text-xs font-semibold ms-auto" dir="ltr">
                      {String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                    </span>
                  </div>
                  <h3
                    className="text-foreground mb-5"
                    style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.02 }}
                  >
                    {project.name}
                  </h3>
                  <p className="text-foreground-muted leading-relaxed mb-10 max-w-md">
                    {project.description}
                  </p>
                  <div className="flex gap-10">
                    <div>
                      <div className="text-2xl md:text-3xl font-bold" style={{ color: 'hsl(var(--accent))' }}>{project.stat1.value}</div>
                      <div className="text-sm text-muted-foreground">{project.stat1.label}</div>
                    </div>
                    <div>
                      <div className="text-2xl md:text-3xl font-bold" style={{ color: 'hsl(var(--accent))' }}>{project.stat2.value}</div>
                      <div className="text-sm text-muted-foreground">{project.stat2.label}</div>
                    </div>
                  </div>
                </div>

                <div className={`reel-visual rounded-2xl overflow-hidden border border-border aspect-[4/3] ${reverse ? 'md:order-1' : ''}`}>
                  <img
                    src={project.image}
                    alt={project.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudyReel;

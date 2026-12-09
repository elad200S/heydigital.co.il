import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useContactPopup } from '@/contexts/ContactPopupContext';
import { REVEAL } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

const WordSpan = ({ text }: { text: string }) => {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className="word inline-block">{word}</span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
};

// Plain initials, not photos — same sitewide rule as the rest of the page.
const AVATARS = [
  { letter: 'א', bg: 'hsl(var(--primary))' },
  { letter: 'מ', bg: 'hsl(var(--accent))' },
  { letter: 'ר', bg: 'hsl(var(--muted-foreground) / 0.7)' },
  { letter: 'י', bg: 'hsl(var(--primary) / 0.65)' },
];

const OrangeCtaSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { openPopup } = useContactPopup();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.word', { opacity: 0, y: '0.3em' });
      gsap.from('[data-cta-enter]', {
        opacity: 0,
        y: REVEAL.y,
        duration: REVEAL.duration,
        stagger: 0.07,
        ease: REVEAL.ease,
        scrollTrigger: { trigger: sectionRef.current, start: REVEAL.start, toggleActions: 'play none none none' },
      });
      gsap.to('.word', {
        opacity: 1,
        y: 0,
        duration: REVEAL.duration,
        stagger: 0.03,
        ease: REVEAL.ease,
        scrollTrigger: { trigger: sectionRef.current, start: REVEAL.start, toggleActions: 'play none none none' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      dir="rtl"
      style={{ background: 'hsl(var(--accent))' }}
    >
      <div className="container py-24 md:py-32 relative z-10">
        <div className="flex flex-col items-center gap-8 text-center">
          <h2
            data-cta-enter
            className="text-accent-foreground"
            style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.2rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05 }}
          >
            <WordSpan text="בואו ניצור יחד את הפרויקט הבא" />
          </h2>

          <div data-cta-enter className="flex items-center" style={{ marginInlineStart: 8 }}>
            {AVATARS.map((avatar, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2"
                style={{
                  background: avatar.bg,
                  color: 'hsl(var(--accent-foreground))',
                  borderColor: 'hsl(var(--accent))',
                  marginInlineStart: i === 0 ? 0 : -12,
                  zIndex: AVATARS.length - i,
                }}
              >
                {avatar.letter}
              </div>
            ))}
          </div>

          <div data-cta-enter className="flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={openPopup}
              className="rounded-xl bg-background px-8 py-4 text-base font-semibold text-foreground transition-transform hover:-translate-y-0.5 active:scale-[0.97]"
            >
              התחילו פרויקט
            </button>
            <p className="text-sm text-accent-foreground/75">
              מעדיפים מייל?{' '}
              <a href="mailto:eladauto66@gmail.com" className="underline hover:text-accent-foreground transition-colors">
                eladauto66@gmail.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrangeCtaSection;

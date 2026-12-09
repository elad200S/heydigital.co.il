import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REVEAL } from '@/lib/motion';
import { useSectionReveal } from '@/hooks/useSectionReveal';

gsap.registerPlugin(ScrollTrigger);

const WordSpan = ({ text, className, style }: { text: string; className?: string; style?: React.CSSProperties }) => {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className={`word inline-block ${className ?? ''}`} style={style}>{word}</span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
};

const BLOCKS = [
  {
    tag: '01',
    heading: 'אתרים ודפי נחיתה',
    hue: 'primary' as const,
    description: 'אתר או דף נחיתה בנוי להמיר — מהביקור הראשון ועד קביעת הפגישה או ההזמנה.',
    items: ['עמוד נחיתה לקליניקה', 'חנות אונליין לאופנה', 'מערכת תורים אוטומטית', 'דוחות CRM בזמן אמת'],
  },
  {
    tag: '02',
    heading: 'אוטומציה ותוכן',
    hue: 'accent' as const,
    description: 'מה שקורה אחרי הקליק — בוט שעונה, תוכן שיוצא לבד, ולידים שלא נופלים בין הכיסאות.',
    items: ['בוט WhatsApp חכם', 'סרטון AI לאינסטגרם', 'קמפיין סושיאל חודשי', 'תמונות מוצר ב-AI', 'תסריט לסרטון קצר', 'לוח תוכן שבועי'],
  },
];

const MiniTile = ({ label, hue }: { label: string; hue: 'primary' | 'accent' }) => (
  <div className="flex flex-col items-center gap-2 text-center" style={{ width: 96 }}>
    <div
      className="w-full rounded-lg border border-border"
      style={{ height: 72, background: `linear-gradient(145deg, hsl(var(--${hue}) / 0.22), hsl(var(--${hue}) / 0.06))` }}
    />
    <span className="text-xs text-foreground-muted leading-tight">{label}</span>
  </div>
);

const ServicesCarouselSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.word', { opacity: 0, y: '0.3em' });
      gsap.to('.word', {
        opacity: 1,
        y: 0,
        duration: REVEAL.duration,
        stagger: 0.03,
        ease: REVEAL.ease,
        scrollTrigger: { trigger: sectionRef.current, start: REVEAL.start, toggleActions: 'play none none none' },
      });

      const tiles = gsap.utils.toArray<HTMLElement>('.service-tile');
      gsap.from(tiles, {
        opacity: 0,
        y: REVEAL.y,
        duration: REVEAL.duration,
        stagger: 0.08,
        ease: REVEAL.ease,
        scrollTrigger: { trigger: sectionRef.current, start: REVEAL.start, toggleActions: 'play none none none' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-background py-24 md:py-32" dir="rtl">
      <div className="container">

        <span data-reveal className="tag-hover mb-14 inline-block text-xs font-semibold tracking-widest" style={{ padding: '0.4em 0.9em' }}>
          · מה שאנחנו בונים ·
        </span>

        <div className="grid md:grid-cols-2 gap-14 md:gap-20">
          {BLOCKS.map((block) => (
            <div key={block.tag}>
              <h2
                className="mb-3 text-right"
                style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.75rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.08, color: block.hue === 'primary' ? 'hsl(var(--accent))' : 'hsl(var(--foreground))' }}
              >
                <WordSpan text={`${block.heading} (${block.tag})`} />
              </h2>
              <p className="text-foreground-muted leading-relaxed mb-8 max-w-sm">
                {block.description}
              </p>
              <div className="flex flex-wrap gap-4">
                {block.items.map((label) => (
                  <div key={label} className="service-tile">
                    <MiniTile label={label} hue={block.hue} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesCarouselSection;

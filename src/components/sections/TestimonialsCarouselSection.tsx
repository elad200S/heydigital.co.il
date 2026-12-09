import { useLayoutEffect, useRef } from 'react';
import { Quote } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REVEAL } from '@/lib/motion';
import { useSectionReveal } from '@/hooks/useSectionReveal';

gsap.registerPlugin(ScrollTrigger);

// Plain initials, not photos — same sitewide rule as the rest of the page.
const TESTIMONIALS = [
  {
    quote: 'האתר החדש מציג את תיק העבודות הכי טוב שלי קודם. הלקוחות שמגיעים כבר יודעים בדיוק מה הסגנון שלי ומה המחיר — אין יותר שיחות סרק.',
    name: 'אור כהן',
    role: 'בעלים, סטודיו צילום אור וצל',
    letter: 'א',
    bg: 'hsl(var(--primary))',
  },
  {
    quote: 'התמונות והסרטונים עולים לבד כל שבוע. בפעם הראשונה הדף שלנו נראה פעיל גם בימים הכי עמוסים במטבח.',
    name: 'תומר אלמוג',
    role: 'שף ובעלים, מסעדת שף הבית',
    letter: 'ת',
    bg: 'hsl(var(--accent))',
  },
  {
    quote: 'כל ליד שנכנס מסווג אוטומטית לפי אזור ותקציב. אנחנו מתפנים להראות דירות, לא לרדוף אחרי טפסים ישנים.',
    name: 'גבי אבוטבול',
    role: 'בעלים, נדל"ן גבעתי',
    letter: 'ג',
    bg: 'hsl(var(--muted-foreground) / 0.7)',
  },
  {
    quote: 'אתר חדש עם לוח שיעורים ותשלום אונליין פשוט שינה לנו את העבודה. תלמידות נרשמות ומשלמות לבד, בלי הודעות וואטסאפ הלוך ושוב.',
    name: 'רונית שגיא',
    role: 'מייסדת, סטודיו יוגה נשימה',
    letter: 'ר',
    bg: 'hsl(var(--primary) / 0.65)',
  },
];

const TestimonialsCarouselSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.testimonial-card');
      gsap.from(cards, {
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
        <div data-reveal data-reveal-stagger>
          <span className="tag-hover mb-8 inline-block text-xs font-semibold tracking-widest" style={{ padding: '0.4em 0.9em' }}>
            · מה אומרים הלקוחות ·
          </span>
          <h2
            className="mb-14 text-foreground"
            style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.05 }}
          >
            מה שאומרים עלינו
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="testimonial-card flex h-full flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-6 transition-transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <Quote className="w-6 h-6 text-primary/30" />
              </div>
              <p className="text-sm leading-relaxed text-foreground flex-1">{t.quote}</p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ background: t.bg, color: 'hsl(var(--primary-foreground))' }}
                >
                  {t.letter}
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-foreground text-sm truncate">{t.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarouselSection;

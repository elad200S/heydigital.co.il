import { useEffect, useRef } from 'react';
import { Brain, PenTool, Hammer, Rocket, BarChart3 } from 'lucide-react';
import RevealText from '@/components/RevealText';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Each step gets a concept icon matching its own idea (thinking -> sketching ->
// building -> launching -> growing) and its own color — tonal variations of the
// three brand hues (teal/cyan/orange), not one repeated color — so the steps
// read as a distinct sequence instead of five identical cards.
const steps = [
  {
    title: 'הבנה של העסק',
    description: 'מיפוי תהליכים קיימים — איפה הולכים לאיבוד לידים ואיפה יש בזבוז זמן, לפני שנוגעים בקוד.',
    Icon: Brain,
    number: '01',
    hsl: '174,78%,32%',
  },
  {
    title: 'תכנון הפתרון',
    description: 'הגדרת מה בדיוק צריך לקרות — אילו מערכות מתחברות, מה הזרימה ומה המטרה הסופית.',
    Icon: PenTool,
    number: '02',
    hsl: '179,100%,32%',
  },
  {
    title: 'בניית האוטומציה',
    description: 'חיבור בין המערכות, הגדרת זרימות עבודה ובדיקות עד שהכל רץ חלק ונכון.',
    Icon: Hammer,
    number: '03',
    hsl: '28,100%,38%',
  },
  {
    title: 'הטמעה ובדיקות',
    description: 'עלייה לאוויר מבוקרת, בדיקות בזמן אמת ותיקונים מיידיים לפני הגדלת הנפח.',
    Icon: Rocket,
    number: '04',
    hsl: '160,84%,30%',
  },
  {
    title: 'מעקב ושיפור מתמשך',
    description: 'לא נעלמים אחרי ה-deploy — מעקב ביצועים שוטף ושדרוגים לפי הצורך.',
    Icon: BarChart3,
    number: '05',
    hsl: '174,55%,42%',
  },
];

const ProcessSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      cardRefs.current.filter(Boolean).forEach((card, i) => {
        gsap.from(card!, {
          y: 48,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card!,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
          delay: i % 2 === 0 ? 0 : 0.1,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="process" className="py-20">
      <div className="container">
        <div className="max-w-3xl mx-auto">

          <span
            className="inline-block px-3 py-1 rounded-md text-[11px] font-bold tracking-wide mb-6"
            style={{ background: 'hsl(220,15%,9%)', color: 'hsl(43,28%,95%)' }}
          >
            [ התהליך שלנו ]
          </span>

          <div className="mb-12" dir="rtl" style={{ letterSpacing: '-0.02em', lineHeight: 1.05 }}>
            <RevealText className="text-4xl md:text-5xl font-extrabold text-foreground">
              איך אנחנו עובדים יחד
            </RevealText>
            <p className="text-muted-foreground leading-relaxed mt-4 max-w-md" style={{ letterSpacing: 'normal', lineHeight: 1.6 }}>
              חמישה שלבים ברורים, מההבנה הראשונית ועד מעקב מתמשך — בלי קופסה שחורה, אתה יודע בדיוק מה קורה בכל שלב.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {steps.map((step, index) => {
              const StepIcon = step.Icon;
              const isLast = index === steps.length - 1;
              return (
                <div
                  key={index}
                  ref={el => { cardRefs.current[index] = el; }}
                  className={`relative rounded-2xl border border-border/60 p-6 overflow-hidden${isLast ? ' sm:col-span-2 sm:max-w-sm sm:mx-auto sm:w-full' : ''}`}
                  style={{
                    background: 'hsl(var(--card))',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.22), 0 2px 8px rgba(0,0,0,0.14)',
                  }}
                  dir="rtl"
                >
                  {/* Watermark number — tinted with this step's own color */}
                  <div
                    className="absolute top-1 left-3 font-mono font-black pointer-events-none select-none"
                    style={{ fontSize: 72, color: `hsl(${step.hsl},0.06)`, lineHeight: 1 }}
                  >
                    {step.number}
                  </div>

                  {/* Top accent */}
                  <div
                    className="absolute top-0 left-6 right-6 h-px"
                    style={{ background: `linear-gradient(to right, transparent, hsl(${step.hsl},0.45), transparent)` }}
                  />

                  <div className="relative">
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: `hsl(${step.hsl})` }}
                      >
                        <StepIcon className="w-5 h-5" style={{ color: 'hsl(43,28%,95%)' }} />
                      </div>
                      <span className="text-xs font-mono font-bold tracking-widest" style={{ color: `hsl(${step.hsl})` }}>
                        {step.number}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-foreground mb-2 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProcessSection;

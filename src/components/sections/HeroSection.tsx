import { ArrowLeft, UserPlus, CalendarCheck, MessageCircle } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useContactPopup } from '@/contexts/ContactPopupContext';
import { useMagnet } from '@/hooks/useMagnet';
import gsap from 'gsap';

const PILLS = ['אתרים', 'אוטומציה', 'AI וסושיאל'];

const FEED = [
  { icon: UserPlus, title: 'ליד חדש התקבל' },
  { icon: CalendarCheck, title: 'תור נקבע אוטומטית' },
  { icon: MessageCircle, title: 'הודעת WhatsApp נשלחה' },
];

// The small "screenshot" sitting inline inside the headline — shortscut's
// signature move is a real video thumbnail breaking the sentence; we have
// no client screenshot yet, so this stands in as a tiny live activity
// ticker, auto-cycling to give the hero its own bit of motion.
const InlineMockup = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % FEED.length), 2400);
    return () => clearInterval(id);
  }, []);

  const current = FEED[index];

  return (
    <span
      data-enter
      className="inline-flex flex-col justify-center gap-2.5 rounded-xl border border-border bg-card align-middle overflow-hidden"
      style={{
        width: 'clamp(110px, 14vw, 200px)',
        height: 'clamp(66px, 8.6vw, 120px)',
        padding: 'clamp(8px, 1vw, 14px)',
      }}
    >
      <span className="flex gap-1">
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'hsl(var(--border))' }} />
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'hsl(var(--border))' }} />
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'hsl(var(--border))' }} />
      </span>
      <span className="relative flex-1 flex items-center">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center gap-1.5"
          >
            <current.icon className="w-3.5 h-3.5 text-primary flex-shrink-0" />
            <span
              className="truncate text-foreground"
              style={{ fontSize: 'clamp(0.55rem, 1vw, 0.75rem)', fontWeight: 600, letterSpacing: 'normal' }}
            >
              {current.title}
            </span>
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
};

const HeroSection = () => {
  const { openPopup } = useContactPopup();
  const sectionRef = useRef<HTMLElement>(null);
  const magnetRef = useMagnet<HTMLButtonElement>(0.28, 95);

  // Single, one-time entrance for the whole block — no scroll-linked motion in the hero.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-enter]', {
        opacity: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.07,
        ease: 'power3.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="relative bg-background" dir="rtl">
      <div className="container pt-20 pb-12 md:pt-28 md:pb-16">
        <div className="relative max-w-4xl mx-auto text-center">

          {/* Floating capability pills — shortscut's "tags beside the first
              line" move; hidden on mobile to avoid cramping the headline. */}
          <div
            data-enter
            className="hidden lg:flex flex-col items-start gap-2.5 absolute"
            style={{ insetInlineEnd: 'calc(100% + 0.5rem)', top: '0.3em' }}
          >
            {PILLS.map((pill, i) => (
              <span
                key={pill}
                className="tag-hover text-xs font-semibold tracking-wide whitespace-nowrap"
                style={{ transform: `rotate(${i % 2 === 0 ? -3 : 2}deg)` }}
              >
                {pill}
              </span>
            ))}
          </div>

          <h1
            className="text-foreground"
            style={{ fontSize: 'clamp(2.5rem, 6.2vw, 5.4rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.04 }}
          >
            <span data-enter className="block">אתרים שמביאים לקוחות</span>
            <span data-enter className="flex items-center justify-center gap-3 md:gap-4 flex-wrap">
              <span>אוטומציה</span>
              <InlineMockup />
              <span style={{ color: 'hsl(var(--accent))' }}>שחוסכת זמן</span>
            </span>
          </h1>

          <p data-enter className="mt-10 text-base md:text-lg text-foreground-muted max-w-lg mx-auto leading-relaxed">
            בונים מערכות שמביאות לקוחות ועובדות בשבילכם, לא רק נראות טוב.
          </p>
          <p
            data-enter
            className="mt-1.5 text-base md:text-lg font-semibold max-w-lg mx-auto"
            style={{ color: 'hsl(var(--accent))' }}
          >
            מעל 40 שעות עבודה נחסכות בחודש, בממוצע, ללקוח
          </p>

          <div data-enter className="mt-10 flex justify-center">
            <button ref={magnetRef} onClick={openPopup} className="cta-gradient group">
              בדיקת התאמה לעסק
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

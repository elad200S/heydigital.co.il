import { ArrowLeft } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState, useCallback } from 'react';
import HeroFloatingCards from './HeroFloatingCards';
import { useContactPopup } from '@/contexts/ContactPopupContext';
import { useMagnet } from '@/hooks/useMagnet';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SUBTITLES = [
  'מערכות שמחברות לידים, לקוחות ותהליכים — כל פנייה מטופלת, הכל מתועד',
  'כל ליד שנכנס מטופל אוטומטית — CRM מתעדכן, WhatsApp נשלח בשניות',
  'מערכות שעובדות 24/7 ומונעות מלידים ליפול בין הכיסאות',
  'פניות מהאתר, מוואטסאפ ומהרשתות — מגיעות ישר לצינור המכירה שלך',
  'הבוט עונה, ה-CRM מתעדכן, ואתה ממוקד רק בסגירות',
];

const TICKER_ITEMS = [
  'מענה אוטומטי לכל ליד',
  'אפס פניות שנשכחות',
  'CRM מתעדכן בשניות',
  '24/7 ללא הפסקה',
  'WhatsApp אוטומטי',
  'זמן תגובה של שניות',
  'פולו-אפ ללא טעויות',
  'תהליכים שעובדים לבד',
  'אוטומציה מיום ראשון',
  'אינטגרציות ללא קוד',
];

const LINES = [
  { text: 'אתרים',   weight: 800, color: 'inherit' },
  { text: 'ואוטומציה', weight: 300, color: 'hsl(43,28%,95%,0.55)' },
  { text: 'שבאמת',   weight: 800, color: 'inherit' },
  { text: 'מוכרים.', weight: 300, color: 'hsl(179,100%,44%)' },
];

const duplicatedTicker = [...TICKER_ITEMS, ...TICKER_ITEMS];

const HeroSection = () => {
  const { openPopup } = useContactPopup();
  const sectionRef   = useRef<HTMLElement>(null);
  const subtitleRef  = useRef<HTMLDivElement>(null);
  const ctaRef       = useRef<HTMLDivElement>(null);
  const orbRef       = useRef<HTMLDivElement>(null);
  const lineRefs     = useRef<(HTMLSpanElement | null)[]>([]);
  const ribbonRef    = useRef<SVGPathElement>(null);
  const ribbonGlowRef = useRef<SVGPathElement>(null);

  const tickerScrollRef  = useRef<HTMLDivElement>(null);
  const tickerAnimRef    = useRef<number>();
  const tickerPosRef     = useRef(0);

  const [subtitleIdx, setSubtitleIdx] = useState(0);
  const [subtitleKey, setSubtitleKey] = useState(0);
  const magnetRef = useMagnet<HTMLButtonElement>(0.28, 95);

  useEffect(() => {
    const id = setInterval(() => {
      setSubtitleIdx(i => (i + 1) % SUBTITLES.length);
      setSubtitleKey(k => k + 1);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  // Ticker scroll via RAF
  useEffect(() => {
    const el = tickerScrollRef.current;
    if (!el) return;
    const speed = 0.7;
    const animate = () => {
      tickerPosRef.current += speed;
      if (tickerPosRef.current >= el.scrollWidth / 2) tickerPosRef.current = 0;
      el.scrollLeft = tickerPosRef.current;
      tickerAnimRef.current = requestAnimationFrame(animate);
    };
    tickerAnimRef.current = requestAnimationFrame(animate);
    return () => { if (tickerAnimRef.current) cancelAnimationFrame(tickerAnimRef.current); };
  }, []);

  // Set hidden states before paint
  useLayoutEffect(() => {
    const lines = lineRefs.current.filter(Boolean) as HTMLSpanElement[];
    gsap.set([...lines, subtitleRef.current, ctaRef.current], { opacity: 0, y: 32 });
    gsap.set(orbRef.current, { opacity: 0, x: -40 });
  }, []);

  // Entrance + exit animations
  useEffect(() => {
    const lines = lineRefs.current.filter(Boolean) as HTMLSpanElement[];

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });

      tl.to(orbRef.current,      { opacity: 1, x: 0, duration: 1.4, ease: 'power3.out' }, 0)
        .to(lines,               { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out' }, 0.4)
        .to(subtitleRef.current, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 1.1)
        .to(ctaRef.current,      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 1.3);

      // Orb parallax
      gsap.to(orbRef.current, {
        y: -180, scale: 0.88, ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      // Ribbon — draws itself on scroll down, retracts on scroll back up
      const ribbonPath = ribbonRef.current;
      if (ribbonPath) {
        const paths = [ribbonPath, ribbonGlowRef.current].filter(Boolean) as SVGPathElement[];
        const length = ribbonPath.getTotalLength();
        gsap.set(paths, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(paths, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="flex flex-col relative overflow-hidden"
      dir="rtl"
      style={{
        background: 'hsl(var(--background-secondary))',
        // Shrinks by the cookie banner's reserved space (0 once it's dismissed) so the
        // ticker/CTA at the bottom never ends up sitting directly under the banner on
        // first paint, before the user has scrolled at all.
        minHeight: 'calc(100vh - var(--cookie-banner-space, 0px))',
      }}
    >
      {/* Top ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/6 via-transparent to-transparent pointer-events-none" />

      {/* Ribbon — draws itself across the hero as the user scrolls, retracts on scroll-up */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroRibbonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(174,78%,43%)" />
            <stop offset="55%" stopColor="hsl(179,100%,44%)" />
            <stop offset="100%" stopColor="hsl(28,100%,56%)" />
          </linearGradient>
        </defs>
        <path
          ref={ribbonGlowRef}
          d="M 1300 60 C 1100 180 1250 320 950 380 C 700 430 850 560 550 600 C 320 630 400 780 120 820"
          fill="none"
          stroke="url(#heroRibbonGradient)"
          strokeWidth={14}
          strokeLinecap="round"
          opacity={0.18}
          style={{ filter: 'blur(10px)' }}
        />
        <path
          ref={ribbonRef}
          d="M 1300 60 C 1100 180 1250 320 950 380 C 700 430 850 560 550 600 C 320 630 400 780 120 820"
          fill="none"
          stroke="url(#heroRibbonGradient)"
          strokeWidth={3.5}
          strokeLinecap="round"
          opacity={0.65}
        />
      </svg>

      {/* Bottom bridge — dissolves the dark hero into the light section below
          it instead of cutting hard at the section boundary. */}
      <div
        className="absolute inset-x-0 bottom-0 h-40 md:h-56 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, hsl(var(--background)))' }}
      />

      {/* ── Main content ── */}
      <div className="container flex-1 flex items-center">
        <div className="w-full flex flex-col md:flex-row items-center gap-10 py-24 md:py-0 md:gap-0">

          {/* Text column — right in RTL */}
          <div className="flex-1 flex flex-col items-start text-right z-10">

            {/* Headline — line-by-line reveal */}
            <h1
              dir="rtl"
              className="text-background mb-10"
              style={{
                fontSize: 'clamp(3rem, 7.2vw, 6.6rem)',
                letterSpacing: '-0.01em',
                lineHeight: 1.0,
              }}
            >
              {LINES.map((line, i) => (
                <span
                  key={i}
                  className="block"
                  style={{ lineHeight: 1.08, paddingBottom: '0.04em' }}
                >
                  <span
                    ref={el => { lineRefs.current[i] = el; }}
                    className="block"
                    style={{ fontWeight: line.weight, color: line.color }}
                  >
                    {line.text}
                  </span>
                </span>
              ))}
            </h1>

            {/* Subtitle */}
            <div ref={subtitleRef} className="overflow-hidden mb-12" dir="rtl">
              <p
                key={subtitleKey}
                className="text-lg md:text-xl text-background/70 max-w-md leading-relaxed"
                style={{ animation: 'subtitle-reveal 0.55s cubic-bezier(0.22, 1, 0.36, 1) both' }}
              >
                {SUBTITLES[subtitleIdx]}
              </p>
            </div>

            {/* CTA */}
            <div ref={ctaRef}>
              <button ref={magnetRef} onClick={openPopup} className="cta-gradient group text-lg px-9 py-5">
                בדיקת התאמה לעסק
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Visual column — left in RTL (desktop only) */}
          <div
            ref={orbRef}
            className="hidden md:flex flex-none items-center justify-center relative"
            style={{
              width: 'min(44vw, 520px)',
              height: 'min(44vw, 520px)',
            }}
          >
            {/* Ambient glow behind orb */}
            <div style={{
              position: 'absolute',
              inset: -80,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(24,198,181,0.16) 0%, rgba(0,222,217,0.08) 40%, transparent 70%)',
              filter: 'blur(50px)',
              pointerEvents: 'none',
            }} />
            <HeroFloatingCards />

            {/* Brand signature accent — small orange square, per brand book (sparing accent, ~2% max) */}
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: '6%',
                left: '2%',
                width: 14,
                height: 14,
                background: 'hsl(var(--accent))',
                borderRadius: 3,
              }}
            />
          </div>

          {/* Mobile: cards behind text */}
          <div className="md:hidden absolute inset-0 flex items-center justify-center pointer-events-none" style={{ opacity: 0.3 }}>
            <div style={{ width: '92vmin', height: '92vmin' }}>
              <HeroFloatingCards mobile />
            </div>
          </div>

        </div>
      </div>

      {/* ── Ticker strip ── */}
      <div
        style={{
          borderTop: '1px solid hsl(174,40%,16%)',
          background: 'hsla(174,86%,5%,0.55)',
          backdropFilter: 'blur(8px)',
          padding: '11px 0',
          position: 'relative',
          zIndex: 10,
          flexShrink: 0,
        }}
      >
        <div
          ref={tickerScrollRef}
          style={{ overflow: 'hidden', direction: 'ltr' }}
        >
          <div style={{ display: 'flex', width: 'max-content' }}>
            {duplicatedTicker.map((item, i) => (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center' }}>
                <span
                  style={{
                    fontFamily: 'Assistant, monospace',
                    fontSize: '0.72rem',
                    fontWeight: 400,
                    letterSpacing: '0.1em',
                    color: 'hsl(174,15%,65%)',
                    whiteSpace: 'nowrap',
                    padding: '0 28px',
                    textTransform: 'uppercase',
                  }}
                >
                  {item}
                </span>
                <span style={{ color: 'hsl(174,78%,43%)', fontSize: '0.45rem', flexShrink: 0 }}>◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WEBSITE_CASES, CRM_CASES, SOCIAL_CASES } from '@/data/caseStudies';

gsap.registerPlugin(ScrollTrigger);

const STATEMENTS = [
  { tag: 'המחויבות שלנו', color: 'var(--lm-ink)', ink: '#fff', text: 'בונים מערכות שמביאות לקוחות ועובדות בשבילכם, לא רק נראות טוב.' },
  { tag: 'ראשית', color: 'var(--lm-green)', ink: '#141414', text: 'קודם מבינים את העסק. רק אחר כך בוחרים טכנולוגיה.' },
  { tag: 'ותמיד', color: 'var(--lm-pink)', ink: '#141414', text: 'מה שבנינו ממשיך להימדד ולהשתפר גם אחרי שעלה לאוויר.' },
];

// Pictures that drift around each statement. The last screen keeps them low, under the tag arc.
const FLOATS: { src: string; at: React.CSSProperties }[][] = [
  [
    { src: WEBSITE_CASES[0].image, at: { left: '6%', top: '14%' } },
    { src: WEBSITE_CASES[1].image, at: { right: '7%', top: '18%' } },
    { src: WEBSITE_CASES[2].image, at: { left: '20%', bottom: '8%' } },
    { src: SOCIAL_CASES[0].image, at: { right: '17%', bottom: '11%' } },
  ],
  [
    { src: CRM_CASES[0].image, at: { right: '5%', top: '13%' } },
    { src: CRM_CASES[1].image, at: { left: '9%', top: '22%' } },
    { src: CRM_CASES[2].image, at: { right: '22%', bottom: '7%' } },
    { src: SOCIAL_CASES[1].image, at: { left: '15%', bottom: '12%' } },
  ],
  [
    { src: SOCIAL_CASES[2].image, at: { left: '5%', bottom: '16%' } },
    { src: SOCIAL_CASES[1].image, at: { right: '6%', bottom: '19%' } },
    { src: WEBSITE_CASES[0].image, at: { left: '41%', bottom: '5%' } },
  ],
];

// Positions in vw/vh from centre — an arc that fans out above the last statement.
const TAGS = [
  { label: 'אינטואיטיבי', x: -30, y: -17, color: 'var(--lm-pink)' },
  { label: 'עיצוב חוויה', x: -22, y: -25, color: 'var(--lm-sky)' },
  { label: 'ממוקד', x: -12, y: -30, color: 'var(--lm-yellow)' },
  { label: 'בלי חיכוך', x: 0, y: -31, color: 'var(--lm-cyan)' },
  { label: 'מה שחשוב', x: 12, y: -28, color: 'var(--lm-yellow)' },
  { label: 'עם מטרה', x: 23, y: -23, color: '#ffb08a' },
  { label: 'פשוט', x: 31, y: -15, color: 'var(--lm-orange)' },
];

const LemaValues = () => {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('.lm-statement');
      const tags = gsap.utils.toArray<HTMLElement>('.lm-burst');
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom bottom', scrub: 0.4 } });

      items.forEach((item, i) => {
        if (i > 0) tl.fromTo(item, { opacity: 0, filter: 'blur(10px)', y: 24 }, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.5 }, i - 0.35);
        if (i < items.length - 1) tl.to(item, { opacity: 0, filter: 'blur(10px)', y: -24, duration: 0.4 }, i + 0.45);
      });
      tl.fromTo(
        tags,
        { x: 0, y: 0, opacity: 0, xPercent: -50, yPercent: -50 },
        {
          x: (i: number) => (TAGS[i].x * window.innerWidth) / 100,
          y: (i: number) => (TAGS[i].y * window.innerHeight) / 100,
          opacity: 1,
          xPercent: -50,
          yPercent: -50,
          stagger: 0.05,
          duration: 0.6,
          ease: 'power2.out',
        },
        2.1,
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="lm-values">
      <div className="lm-values-stage">
        {STATEMENTS.map((statement, i) => (
          <div key={statement.tag} className="lm-statement" style={{ opacity: i === 0 ? 1 : undefined }}>
            <span className="lm-tag" style={{ background: statement.color, color: statement.ink }}>{statement.tag}</span>
            <p>{statement.text}</p>
            {FLOATS[i].map((float, n) => (
              <img
                key={float.src}
                src={float.src}
                alt=""
                loading="lazy"
                className="lm-float"
                style={{ ...float.at, animationDelay: `${n * -1.6}s` }}
              />
            ))}
          </div>
        ))}
        {TAGS.map((tag) => (
          <span key={tag.label} className="lm-burst" style={{ background: tag.color, opacity: 0 }} aria-hidden="true">{tag.label}</span>
        ))}
      </div>
    </section>
  );
};

export default LemaValues;

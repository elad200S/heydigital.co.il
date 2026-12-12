import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORK } from '@/data/lemaWork';

gsap.registerPlugin(ScrollTrigger);

const STATEMENTS = [
  { tag: 'המחויבות שלנו', color: 'var(--lm-ink)', ink: '#fff', text: 'בונים מערכות שמביאות לקוחות ועובדות בשבילכם, לא רק נראות טוב.' },
  { tag: 'ראשית', color: 'var(--lm-green)', ink: '#141414', text: 'קודם מבינים את העסק. רק אחר כך בוחרים טכנולוגיה.' },
  { tag: 'ותמיד', color: 'var(--lm-pink)', ink: '#141414', text: 'מה שבנינו ממשיך להימדד ולהשתפר גם אחרי שעלה לאוויר.' },
];

// Pictures that drift around each statement. Each one is a tight crop of a mockup (cx, cy, cw in % of the 1000px source),
// with its own size, shape and tilt. The last screen keeps them low, under the tag arc.
type Float = { src: string; w: number; ratio: number; crop: [number, number, number]; rot: number; at: React.CSSProperties };
const [PRACHEI, PARQUETOP, ANTON, BOT, CRM, AUTOMATION] = WORK.map((w) => w.image as string);

const FLOATS: Float[][] = [
  [
    { src: ANTON, w: 17, ratio: 1.65, crop: [0, 31, 73], rot: -4, at: { left: '5%', top: '13%' } },
    { src: BOT, w: 9.5, ratio: 0.88, crop: [8, 32, 38], rot: 5, at: { right: '9%', top: '16%' } },
    { src: CRM, w: 14, ratio: 1.5, crop: [24, 39, 72], rot: 3, at: { left: '21%', bottom: '7%' } },
    { src: PARQUETOP, w: 11, ratio: 1.9, crop: [4, 33, 65], rot: -3, at: { right: '19%', bottom: '12%' } },
  ],
  [
    { src: AUTOMATION, w: 13, ratio: 1.3, crop: [17, 9, 66], rot: 4, at: { right: '5%', top: '12%' } },
    { src: PRACHEI, w: 15, ratio: 1.5, crop: [0, 31, 73], rot: -5, at: { left: '8%', top: '21%' } },
    { src: BOT, w: 8, ratio: 0.88, crop: [8, 32, 38], rot: -6, at: { right: '23%', bottom: '8%' } },
    { src: ANTON, w: 10, ratio: 1.9, crop: [4, 33, 65], rot: 3, at: { left: '17%', bottom: '12%' } },
  ],
  [
    { src: CRM, w: 15, ratio: 1.5, crop: [24, 39, 72], rot: -3, at: { left: '5%', bottom: '15%' } },
    { src: PRACHEI, w: 10.5, ratio: 1.9, crop: [4, 33, 65], rot: 4, at: { right: '6%', bottom: '19%' } },
    { src: PARQUETOP, w: 12.5, ratio: 1.65, crop: [0, 31, 73], rot: -2, at: { left: '39%', bottom: '4%' } },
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
              <figure
                key={n}
                className="lm-float"
                style={{ ...float.at, width: `clamp(84px, ${float.w}vw, ${float.w * 15}px)`, aspectRatio: String(float.ratio), rotate: `${float.rot}deg`, animationDelay: `${n * -1.6}s` }}
              >
                <img
                  src={float.src}
                  alt=""
                  loading="lazy"
                  style={{ width: `${10000 / float.crop[2]}%`, left: `${(-float.crop[0] * 100) / float.crop[2]}%`, top: `${(-float.crop[1] * 100) / (float.crop[2] / float.ratio)}%` }}
                />
              </figure>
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

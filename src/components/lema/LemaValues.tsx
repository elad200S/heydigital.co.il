import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORK } from '@/data/lemaWork';

gsap.registerPlugin(ScrollTrigger);

const STATEMENTS = [
  { tag: 'המחויבות שלנו', color: 'var(--lm-ink)', ink: '#fff', text: 'בונים מערכות שמביאות לקוחות ועובדות בשבילכם, לא רק נראות טוב.' },
  { tag: 'ראשית', color: 'var(--lm-green)', ink: '#000B10', text: 'קודם מבינים את העסק. רק אחר כך בוחרים טכנולוגיה.' },
  { tag: 'ותמיד', color: 'var(--lm-pink)', ink: '#000B10', text: 'מה שבנינו ממשיך להימדד ולהשתפר גם אחרי שעלה לאוויר.' },
];

// Pictures that drift around each statement. Every one is the screen itself (no coloured backdrop) in the same frame,
// at a similar size, and each statement gets the work that matches what it says.
// crop = [x, y, width] in % of the 1000px source.
type Float = { src: string; w: number; ratio: number; crop: [number, number, number]; rot: number; at: React.CSSProperties };
const [PRACHEI, PARQUETOP, ANTON, BOT, CRM, AUTOMATION] = WORK.map((w) => w.image as string);

const SITE = { ratio: 1.9, crop: [4, 33.8, 64] as [number, number, number] };
const LEADS = { src: CRM, ratio: 1.6, crop: [55, 46, 40] as [number, number, number] };
const DASH = { src: CRM, ratio: 1.9, crop: [3, 18, 58] as [number, number, number] };
const MAKE = { src: AUTOMATION, ratio: 1.35, crop: [17, 9, 66] as [number, number, number] };
const CHAT = { src: BOT, ratio: 0.86, crop: [9.5, 33.5, 34] as [number, number, number] };

const FLOATS: Float[][] = [
  // systems that bring customers and work for you
  [
    { ...LEADS, w: 21, rot: -3, at: { left: '3%', top: '8%' } },
    { ...CHAT, w: 12, rot: 4, at: { right: '5%', top: '9%' } },
    { ...MAKE, w: 18, rot: 3, at: { left: '5%', bottom: '5%' } },
    { ...DASH, w: 22, rot: -2, at: { right: '3%', bottom: '5%' } },
  ],
  // understand the business first: the sites we built
  [
    { src: ANTON, ...SITE, w: 22, rot: 3, at: { right: '3%', top: '8%' } },
    { src: PRACHEI, ...SITE, w: 21, rot: -4, at: { left: '3%', top: '9%' } },
    { src: PARQUETOP, ...SITE, w: 22, rot: 2, at: { right: '5%', bottom: '5%' } },
    { ...CHAT, w: 12, rot: -5, at: { left: '8%', bottom: '6%' } },
  ],
  // measured and improved after launch
  [
    { ...DASH, w: 23, rot: -3, at: { left: '3%', bottom: '5%' } },
    { ...LEADS, w: 21, rot: 3, at: { right: '3%', bottom: '6%' } },
    { ...MAKE, w: 17, rot: -2, at: { left: '41%', bottom: '3%' } },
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
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom bottom', scrub: 0.8 } });

      // Blurring big text blocks every scroll frame is too heavy for phones: they just fade.
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      const blur = coarse ? '0px' : '10px';
      items.forEach((item, i) => {
        if (i > 0) tl.fromTo(item, { opacity: 0, filter: `blur(${blur})`, y: 24 }, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.5 }, i - 0.35);
        if (i < items.length - 1) tl.to(item, { opacity: 0, filter: `blur(${blur})`, y: -24, duration: 0.4 }, i + 0.45);
        // The pictures arrive one after another, a little after the sentence, instead of all with it.
        const pics = item.querySelectorAll('.lm-float');
        if (pics.length) tl.fromTo(pics, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.35, stagger: 0.22, ease: 'power2.out' }, i === 0 ? 0.05 : i - 0.1);
      });
      // The pictures drift against the text, at different speeds.
      if (!coarse) gsap.utils.toArray<HTMLElement>('.lm-float').forEach((fig, i) => {
        gsap.to(fig, { y: (i % 2 ? -1 : 1) * (34 + (i % 3) * 14), ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom bottom', scrub: 0.5 } });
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
          stagger: 0.22,
          duration: 0.7,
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
                style={{ ...float.at, width: `clamp(84px, ${float.w}vw, ${float.w * 17}px)`, aspectRatio: String(float.ratio), rotate: `${float.rot}deg`, animationDelay: `${n * -1.6}s` }}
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
        <div className="lm-burst-group">
          {TAGS.map((tag) => (
            <span key={tag.label} className="lm-burst" style={{ background: tag.color, opacity: 0 }} aria-hidden="true">{tag.label}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LemaValues;

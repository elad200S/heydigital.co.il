import { useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const STEPS = [
  { title: 'הבנה של העסק', text: 'ממפים איפה הולכים לאיבוד לידים ואיפה מתבזבז זמן, לפני שנוגעים בקוד.', color: 'var(--lm-green)', art: 'radial-gradient(circle at 50% 35%,#ffb04a,#e0356b 30%,#3a1a7a 55%,#0a1030)' },
  { title: 'תכנון הפתרון', text: 'מגדירים מה צריך לקרות: אילו מערכות מתחברות, מה הזרימה ומה המטרה.', color: 'var(--lm-pink)', art: 'radial-gradient(ellipse at 55% 40%,#d9c6ff,#4a3cff 35%,#12064a 70%)' },
  { title: 'בנייה', text: 'מחברים בין המערכות, מגדירים זרימות ובודקים עד שהכל רץ חלק.', color: 'var(--lm-cyan)', art: 'radial-gradient(ellipse at 45% 45%,#ffcf5a,#ff4a1a 28%,#0a8a8f 60%,#04262b)' },
  { title: 'הטמעה ובדיקות', text: 'עלייה מבוקרת לאוויר, בדיקות בזמן אמת ותיקונים לפני שמגדילים נפח.', color: 'var(--lm-sky)', art: 'radial-gradient(circle at 40% 60%,#c6fff0,#16b8a0 30%,#07342f 70%)' },
  { title: 'מעקב ושיפור', text: 'לא נעלמים אחרי העלייה לאוויר. מעקב ביצועים ושדרוגים לפי הצורך.', color: 'var(--lm-yellow)', art: 'radial-gradient(circle at 60% 35%,#fff6c8,#ff9a1a 28%,#8a1a4a 62%,#1a0620)' },
];

/** How long each tile stays before the carousel advances on its own. */
const AUTOPLAY_MS = 3500;

const LemaProcess = () => {
  const [viewportRef, embla] = useEmblaCarousel({ direction: 'rtl', loop: true, align: 'start' });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!embla || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => embla.scrollNext(), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [embla, paused]);

  return (
    <section
      id="process"
      className="lm-process"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="lm-split lm-wrap">
        <div>
          <span className="lm-tag">[ בלי קופסה שחורה ]</span>
          <h2 className="lm-h" style={{ marginTop: 14 }}>איך אנחנו<br />עובדים יחד</h2>
        </div>
        <div>
          <p className="lm-lead">חמישה שלבים ברורים, מההבנה הראשונית ועד מעקב מתמשך. בכל שלב אתם יודעים בדיוק מה קורה.</p>
          <p className="lm-small hidden md:block" style={{ marginTop: 18, maxWidth: 420 }}>לא מבטיחים קסמים. מבטיחים עבודה מדידה ומסודרת שמשתפרת עם הזמן.</p>
          <div style={{ display: 'flex', gap: 8, marginTop: 22 }}>
            <button type="button" className="lm-btn" onClick={() => embla?.scrollPrev()} aria-label="הקודם">
              <ArrowRight size={16} />
            </button>
            <button type="button" className="lm-btn" onClick={() => embla?.scrollNext()} aria-label="הבא">
              <ArrowLeft size={16} />
            </button>
          </div>
        </div>
      </div>
      <div ref={viewportRef} className="lm-carousel">
        <div style={{ display: 'flex' }}>
          {STEPS.flatMap((step, i) => [
            <div key={step.title} className="lm-slide">
              <div className="lm-tile" style={{ background: step.color }}>
                <p style={{ fontSize: '1.15rem', lineHeight: 1.3 }}>{step.text}</p>
                <h3 style={{ fontSize: '1rem' }}>{String(i + 1).padStart(2, '0')} · {step.title}</h3>
              </div>
            </div>,
            <div key={`${step.title}-art`} className="lm-slide" aria-hidden="true">
              <div className="lm-tile" style={{ background: step.art }} />
            </div>,
          ])}
        </div>
      </div>
    </section>
  );
};

export default LemaProcess;

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { title: 'הבנה של העסק', text: 'ממפים איפה הולכים לאיבוד לידים ואיפה מתבזבז זמן, לפני שנוגעים בקוד.', color: 'var(--lm-green)', art: 'radial-gradient(circle at 50% 35%,#ffb04a,#e0356b 30%,#3a1a7a 55%,#0a1030)' },
  { title: 'תכנון הפתרון', text: 'מגדירים מה צריך לקרות: אילו מערכות מתחברות, מה הזרימה ומה המטרה.', color: 'var(--lm-pink)', art: 'radial-gradient(ellipse at 55% 40%,#d9c6ff,#4a3cff 35%,#12064a 70%)' },
  { title: 'בנייה', text: 'מחברים בין המערכות, מגדירים זרימות ובודקים עד שהכל רץ חלק.', color: 'var(--lm-cyan)', art: 'radial-gradient(ellipse at 45% 45%,#ffcf5a,#ff4a1a 28%,#0a8a8f 60%,#04262b)' },
  { title: 'הטמעה ובדיקות', text: 'עלייה מבוקרת לאוויר, בדיקות בזמן אמת ותיקונים לפני שמגדילים נפח.', color: 'var(--lm-sky)', art: 'radial-gradient(circle at 40% 60%,#c6fff0,#16b8a0 30%,#07342f 70%)' },
  { title: 'מעקב ושיפור', text: 'לא נעלמים אחרי העלייה לאוויר. מעקב ביצועים ושדרוגים לפי הצורך.', color: 'var(--lm-yellow)', art: 'radial-gradient(circle at 60% 35%,#fff6c8,#ff9a1a 28%,#8a1a4a 62%,#1a0620)' },
];

const LemaProcess = () => {
  const trackRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      const strip = stripRef.current!;
      // RTL strip starts flush right, so it travels rightwards to reveal the rest.
      gsap.to(strip, {
        x: () => Math.max(0, strip.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: { trigger: trackRef.current, start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true },
      });
    }, trackRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={trackRef} id="process" className="lm-strip-track">
      <div className="lm-strip-stage">
        <div className="lm-split lm-wrap">
          <div>
            <span className="lm-tag">[ בלי קופסה שחורה ]</span>
            <h2 className="lm-h" style={{ marginTop: 14 }}>איך אנחנו<br />עובדים יחד</h2>
          </div>
          <div>
            <p className="lm-lead">חמישה שלבים ברורים, מההבנה הראשונית ועד מעקב מתמשך. בכל שלב אתם יודעים בדיוק מה קורה.</p>
            <p className="lm-small hidden md:block" style={{ marginTop: 18, maxWidth: 420 }}>לא מבטיחים קסמים. מבטיחים עבודה מדידה ומסודרת שמשתפרת עם הזמן.</p>
          </div>
        </div>
        <div ref={stripRef} className="lm-strip">
          {STEPS.map((step, i) => (
            <div key={step.title} style={{ display: 'contents' }}>
              <div className="lm-tile" style={{ background: step.color }}>
                <p style={{ fontSize: '1.15rem', lineHeight: 1.3 }}>{step.text}</p>
                <h3 style={{ fontSize: '1rem' }}>{String(i + 1).padStart(2, '0')} · {step.title}</h3>
              </div>
              <div className="lm-tile" style={{ background: step.art }} aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LemaProcess;

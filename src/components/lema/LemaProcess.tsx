const STEPS = [
  { title: 'הבנה של העסק', text: 'ממפים איפה הולכים לאיבוד לידים ואיפה מתבזבז זמן, לפני שנוגעים בקוד.', color: 'var(--lm-green)', art: 'radial-gradient(circle at 72% 72%,rgba(255,90,31,.95),transparent 46%),radial-gradient(circle at 40% 35%,#B9FFFA,#00EDEB 30%,#00555B 60%,#000B10)' },
  { title: 'תכנון הפתרון', text: 'מגדירים מה צריך לקרות: אילו מערכות מתחברות, מה הזרימה ומה המטרה.', color: 'var(--lm-pink)', art: 'radial-gradient(ellipse at 55% 40%,#FFF4EE,#FF5A1F 32%,#3B1A22 68%,#000B10)' },
  { title: 'בנייה', text: 'מחברים בין המערכות, מגדירים זרימות ובודקים עד שהכל רץ חלק.', color: 'var(--lm-cyan)', art: 'radial-gradient(circle at 28% 70%,rgba(255,90,31,.9),transparent 44%),radial-gradient(ellipse at 50% 40%,#B9FFFA,#00EDEB 28%,#00555B 60%,#00383D)' },
  { title: 'הטמעה ובדיקות', text: 'עלייה מבוקרת לאוויר, בדיקות בזמן אמת ותיקונים לפני שמגדילים נפח.', color: 'var(--lm-sky)', art: 'radial-gradient(circle at 40% 60%,#FFFFFF,#FF5A1F 28%,#00383D 70%)' },
  { title: 'מעקב ושיפור', text: 'לא נעלמים אחרי העלייה לאוויר. מעקב ביצועים ושדרוגים לפי הצורך.', color: 'var(--lm-yellow)', art: 'radial-gradient(circle at 68% 30%,rgba(255,90,31,.9),transparent 42%),radial-gradient(circle at 40% 55%,#B9FFFA,#00EDEB 28%,#00555B 62%,#000B10)' },
];

const LemaProcess = () => (
  <section id="process" className="lm-process">
    <div className="lm-split lm-wrap">
      <h2 className="lm-h">מה קורה<br />אחרי הקליק?</h2>
      <div>
        <p className="lm-lead">חמישה שלבים, מהשיחה הראשונה ועד שהמערכת עובדת בשבילכם. בכל שלב אתם יודעים מה קורה.</p>
        <p className="lm-small hidden md:block" style={{ marginTop: 18, maxWidth: 420 }}>לא מבטיחים קסמים. מבטיחים עבודה מדידה ומסודרת שמשתפרת עם הזמן.</p>
      </div>
    </div>
    <div className="lm-marquee">
      <div className="lm-marquee-track">
        {/* Two identical runs make the loop seamless; the second is hidden from screen readers. */}
        {[0, 1].map((run) => (
          <div key={run} className="lm-marquee-run" aria-hidden={run === 1}>
            {STEPS.map((step, i) => (
              <div key={step.title} style={{ display: 'contents' }}>
                <div className="lm-tile" dir="rtl" style={{ background: step.color }}>
                  <p style={{ fontSize: '1.15rem', lineHeight: 1.3 }}>{step.text}</p>
                  <h3 style={{ fontSize: '1rem' }}>{String(i + 1).padStart(2, '0')} · {step.title}</h3>
                </div>
                <div className="lm-tile" style={{ background: step.art }} aria-hidden="true" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default LemaProcess;

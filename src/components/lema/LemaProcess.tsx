const STEPS = [
  { title: 'הבנה של העסק', text: 'ממפים איפה הולכים לאיבוד לידים ואיפה מתבזבז זמן, לפני שנוגעים בקוד.', color: 'var(--lm-green)', art: 'radial-gradient(circle at 50% 35%,#B9FFFA,#00EDEB 30%,#00555B 58%,#000B10)' },
  { title: 'תכנון הפתרון', text: 'מגדירים מה צריך לקרות: אילו מערכות מתחברות, מה הזרימה ומה המטרה.', color: 'var(--lm-pink)', art: 'radial-gradient(ellipse at 55% 40%,#F4F8F8,#00EDEB 35%,#00383D 70%)' },
  { title: 'בנייה', text: 'מחברים בין המערכות, מגדירים זרימות ובודקים עד שהכל רץ חלק.', color: 'var(--lm-cyan)', art: 'radial-gradient(ellipse at 45% 45%,#B9FFFA,#00EDEB 28%,#00555B 60%,#00383D)' },
  { title: 'הטמעה ובדיקות', text: 'עלייה מבוקרת לאוויר, בדיקות בזמן אמת ותיקונים לפני שמגדילים נפח.', color: 'var(--lm-sky)', art: 'radial-gradient(circle at 40% 60%,#FFFFFF,#00EDEB 30%,#00383D 70%)' },
  { title: 'מעקב ושיפור', text: 'לא נעלמים אחרי העלייה לאוויר. מעקב ביצועים ושדרוגים לפי הצורך.', color: 'var(--lm-yellow)', art: 'radial-gradient(circle at 60% 35%,#B9FFFA,#00EDEB 28%,#00555B 62%,#000B10)' },
];

const LemaProcess = () => (
  <section id="process" className="lm-process">
    <div className="lm-split lm-wrap">
      <h2 className="lm-h">איך אנחנו<br />עובדים יחד</h2>
      <div>
        <p className="lm-lead">חמישה שלבים ברורים, מההבנה הראשונית ועד מעקב מתמשך. בכל שלב אתם יודעים בדיוק מה קורה.</p>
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

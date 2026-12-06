import Section from '@/components/Section';
import { useScrollReveal } from '@/hooks/useScrollReveal';

// Placeholder shells only — no invented client results. Real projects are
// still pre-launch, so each card is honestly labeled "coming soon" instead
// of fake metrics, ready to be swapped for real case studies once sites go live.
const PLACEHOLDER_CASES = [
  { index: '01', hsl: '174,78%,32%' },
  { index: '02', hsl: '28,100%,38%' },
  { index: '03', hsl: '320,60%,40%' },
];

const CaseStudiesSection = () => {
  const { ref: titleRef, style: titleStyle } = useScrollReveal<HTMLHeadingElement>(0);
  const { ref: paraRef, style: paraStyle } = useScrollReveal<HTMLParagraphElement>(100);

  return (
    <Section id="case-studies">
      <div className="max-w-5xl mx-auto" dir="rtl">
        <span
          className="inline-block px-3 py-1 rounded-md text-[11px] font-bold tracking-wide mb-6"
          style={{ background: 'hsl(220,15%,9%)', color: 'hsl(43,28%,95%)' }}
        >
          [ פרויקטים נבחרים ]
        </span>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 mb-12">
          <h2
            ref={titleRef}
            style={{ ...titleStyle, letterSpacing: '-0.02em', lineHeight: 1.05 }}
            className="text-4xl md:text-5xl font-extrabold text-foreground"
          >
            פרויקטים בדרך<br />לעלות לאוויר
          </h2>
          <p ref={paraRef} style={paraStyle} className="text-muted-foreground leading-relaxed self-end">
            כמה מהפרויקטים הנוכחיים נמצאים בשלבי בנייה אחרונים. התוצאות האמיתיות יתפרסמו כאן ברגע
            שהאתרים עולים לאוויר — בלי מספרים מומצאים, רק נתונים אמיתיים.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {PLACEHOLDER_CASES.map((item) => (
            <div
              key={item.index}
              className="relative rounded-xl p-6 flex flex-col justify-between"
              style={{ background: 'hsl(var(--muted))', minHeight: 220 }}
            >
              <span className="absolute top-4 left-4 font-mono text-xs font-bold" style={{ color: `hsl(${item.hsl})` }}>
                {item.index}
              </span>
              <div
                className="w-full rounded-lg mb-4"
                style={{ height: 88, background: `hsl(${item.hsl},0.12)`, border: `1px dashed hsl(${item.hsl},0.35)` }}
              />
              <div>
                <p className="font-semibold text-foreground mb-1">פרויקט בבנייה</p>
                <p className="text-xs text-muted-foreground">התוצאות יתפרסמו כשהאתר עולה לאוויר</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default CaseStudiesSection;

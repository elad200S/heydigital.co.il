import Section from '@/components/Section';
import eladHeadshot from '@/assets/elad-headshot.png';
import RevealText from '@/components/RevealText';
import TagCloudReveal from '@/components/TagCloudReveal';
import { useScrollSkew } from '@/hooks/useScrollSkew';

const AboutSection = () => {
  const photoRef = useScrollSkew<HTMLDivElement>(5);
  return (
    <Section id="about" className="py-20 md:py-28">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center" dir="rtl">

          {/* ── Content side ── */}
          <div>
            <RevealText className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              מומחה אוטומציה לעסקים ישראליים
            </RevealText>

            <TagCloudReveal words={['פשטות', 'מהירות', 'יציבות', 'ליווי אישי', 'תוצאות']} />

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                מתמקד בבניית אוטומציות פרקטיות לעסקים שרוצים סדר, מעקב ושליטה אמיתית על התהליכים שלהם.
              </p>
              <p>
                לא בונה מערכות מסובכות סתם — אלא פתרונות פשוטים, ברורים ויציבים שבאמת משתמשים בהם ביום יום.
              </p>
              <p>
                המטרה היא להפוך תהליכים מורכבים לפשוטים, כך שהעסק יעבוד בצורה חלקה ויעילה יותר.
              </p>
            </div>
          </div>

          {/* ── Image side ── */}
          <div ref={photoRef} className="relative flex justify-center md:justify-start">

            {/* Ambient glow */}
            <div style={{
              position: 'absolute',
              inset: -40,
              borderRadius: '50%',
              background: 'radial-gradient(ellipse at center, hsl(160,84%,39%,0.10), transparent 65%)',
              filter: 'blur(30px)',
              pointerEvents: 'none',
            }} />

            {/* Offset decorative frame */}
            <div
              className="absolute rounded-2xl"
              style={{
                inset: 0,
                transform: 'translate(14px, 14px)',
                border: '1px solid hsl(160,84%,39%,0.22)',
                borderRadius: '16px',
                maxWidth: 340,
              }}
            />

            {/* Photo container */}
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                width: '100%',
                maxWidth: 340,
                aspectRatio: '1 / 1',
                border: '1px solid hsl(215,20%,22%)',
                boxShadow: '0 24px 64px rgba(0,0,0,0.5), 0 4px 16px rgba(0,0,0,0.3)',
              }}
            >
              <img
                src={eladHeadshot}
                alt="אלעד חנינה - HEY Digital"
                className="w-full h-full object-cover object-top"
                style={{ filter: 'grayscale(1) contrast(1.15) brightness(1.05)' }}
              />

              {/* Duotone tint — brand teal mapped onto the grayscale photo via
                  mix-blend-mode, the LE:MA duotone-portrait treatment, instead
                  of a flat desaturated photo. */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'hsl(174,70%,26%)', mixBlendMode: 'color', opacity: 0.88 }}
              />

              {/* Bottom fade */}
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, hsl(220,15%,9%) 0%, transparent 45%)' }}
              />

              {/* Name badge overlay */}
              <div className="absolute bottom-4 right-4 left-4">
                <div
                  className="rounded-xl px-4 py-2.5 border"
                  style={{
                    background: 'hsl(220,15%,9%,0.85)',
                    backdropFilter: 'blur(12px)',
                    borderColor: 'hsl(215,20%,22%)',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
                  }}
                >
                  <p className="text-sm font-semibold text-background">אלעד חנינה</p>
                  <p className="text-xs font-mono" style={{ color: 'hsl(160,84%,50%)' }}>
                    מייסד · HEY Digital
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Value quote cards — the LE:MA "team strip" adapted to a solo
            founder: flat solid-color statement cards instead of a multi-
            person carousel, since there's no team to show yet. */}
        <div className="grid sm:grid-cols-3 gap-4 mt-14" dir="rtl">
          {VALUE_QUOTES.map((quote) => (
            <div
              key={quote.text}
              className="rounded-xl p-6 flex items-end"
              style={{ background: `hsl(${quote.hsl})`, color: 'hsl(220,15%,9%)', minHeight: 140 }}
            >
              <p className="font-bold leading-snug">{quote.text}</p>
            </div>
          ))}
        </div>

      </div>
    </Section>
  );
};

const VALUE_QUOTES = [
  { text: 'פשטות לפני הכל. אם זה מסובך — זה עוד לא מוכן.', hsl: '174,78%,55%' },
  { text: 'כל אוטומציה נבדקת קודם על העסק שלי, לפני שהיא יוצאת ללקוח.', hsl: '28,100%,55%' },
  { text: 'אין תבניות. כל פתרון נבנה לפתור בעיה אמיתית אחת.', hsl: '320,60%,65%' },
];

export default AboutSection;

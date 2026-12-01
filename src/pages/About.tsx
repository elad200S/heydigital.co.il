import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useContactPopup } from '@/contexts/ContactPopupContext';
import { SEOHead, BreadcrumbSchema, PersonSchema } from '@/lib/seo';
import eladHeadshot from '@/assets/elad-headshot.png';
import Navbar from '@/components/Navbar';
import Footer from '@/components/sections/Footer';
import Section from '@/components/Section';
import { useScrollSkew } from '@/hooks/useScrollSkew';

const values = [
  {
    title: 'בנייה, לא מכירה',
    description: 'אנחנו לא מוכרים חלומות. אנחנו בונים מערכות שעובדות. כל פרויקט מתחיל מאפיון מדויק ומסתיים במערכת שאפשר למדוד.',
  },
  {
    title: 'פשטות לפני מורכבות',
    description: 'הפתרון הטוב ביותר הוא הפשוט ביותר שעובד. אנחנו לא מוסיפים שכבות מיותרות – רק מה שהעסק באמת צריך.',
  },
  {
    title: 'שקיפות מלאה',
    description: 'אתם יודעים מה נבנה, למה, ובכמה. אין הפתעות, אין עלויות נסתרות, אין הבטחות שלא ניתן לעמוד בהן.',
  },
  {
    title: 'תוצאות מדידות',
    description: 'כל מערכת שאנחנו בונים צריכה להראות תוצאות. אם זה לא חוסך זמן או כסף – משהו לא עובד.',
  },
];

const highlights = [
  'בונה ומקדם אתרים לעסקים — מהתכנון ועד קידום אורגני',
  'מתמחה גם באוטומציה עסקית ובינה מלאכותית',
  'עובד עם עסקים B2B, סוכנויות ויועצים',
  'מלווה מאפיון ועד הטמעה בבהירות מלאה',
  'בונה פתרונות מותאמים, לא תבניות גנריות',
];

const About = () => {
  const { openPopup } = useContactPopup();
  const photoRef = useScrollSkew<HTMLDivElement>(5);
  return (
    <>
      <SEOHead
        title="אודות HEY Digital | בניית וקידום אתרים, אוטומציה עסקית"
        description="הכירו את HEY Digital – סטודיו לבניית וקידום אתרים, אוטומציה עסקית ובינה מלאכותית. בונים אתרים, מקדמים אותם אורגנית, ובונים מערכות שחוסכות זמן ומגדילות הכנסות לעסקים ישראלים."
        path="/about"
      />
      <BreadcrumbSchema items={[
        { name: 'בית', path: '/' },
        { name: 'אודות', path: '/about' },
      ]} />
      <PersonSchema />

      <Navbar />

      <main className="bg-background min-h-screen pt-16">
        <section className="pt-8 pb-20 md:py-28 relative overflow-hidden bg-gradient-to-b from-primary-light/50 to-background">
          <div className="container relative z-10">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-primary mb-3">אודות</p>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                סטודיו לבניית וקידום אתרים, אוטומציה ובינה מלאכותית
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                עסק צריך אתר שעובד, נראות אורגנית בגוגל, ומערכות שלא נשענות על עבודה ידנית. HEY Digital בונה אתרים, מקדמת אותם אורגנית, ובונה אוטומציות חכמות שמפנות לכם זמן למה שבאמת מביא כסף
              </p>
            </div>
          </div>
        </section>

        <Section id="founder">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="order-1">
                <p className="font-medium text-primary mb-2 text-center text-xl font-serif">מייסד</p>
                <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6 font-serif text-center">אלעד חנינה</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  בונה ומקדם אתרים לעסקים, ופועל בעולמות ה-B2B כדי לעזור להם לבנות תשתית דיגיטלית יציבה.
                  הגישה פשוטה: לבנות אתר שעובד, לקדם אותו אורגנית כדי שיביא תנועה בלי תלות בפרסום,
                  ולבנות אוטומציות חכמות שמחליפות תהליכים ידניים וחוסכות זמן וכסף.
                </p>
                <ul className="space-y-3 text-center">
                  {highlights.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground/90">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="order-2">
                <div ref={photoRef} className="relative">
                  <div className="relative aspect-square max-w-[320px] mx-auto rounded-2xl bg-muted border border-border overflow-hidden shadow-lg">
                    <img
                      src={eladHeadshot}
                      alt="אלעד חנינה - מייסד HEY Digital, בונה ומקדם אתרים וסטודיו לאוטומציה עסקית"
                      className="w-full h-full object-cover object-top"
                      style={{ filter: 'grayscale(1) contrast(1.15) brightness(0.92)' }}
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute -bottom-3 -left-3 w-full h-full rounded-2xl border border-primary/20 -z-10" />
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section id="brand">
          <div className="max-w-4xl mx-auto">
            <div className="rounded-2xl overflow-hidden border border-primary/20 shadow-lg">
              <img
                src="/hey-cover.png"
                alt="HEY Digital — Automate. Grow. Succeed. פתרונות דיגיטליים שמביאים תוצאות"
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>
        </Section>

        <Section id="values" className="bg-muted/30">
          <div className="max-w-4xl">
            <p className="text-sm font-medium text-primary mb-2">הגישה שלנו</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-10">עקרונות עבודה</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div key={index} className="p-6 bg-card rounded-xl border border-border">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <span className="font-mono text-sm font-bold text-primary">0{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-medium text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Cross-links */}
        <Section id="explore">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-semibold text-foreground mb-6">גלו עוד</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link to="/solutions" className="p-5 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 text-center">
                <h3 className="font-medium text-foreground mb-1">פתרונות</h3>
                <p className="text-xs text-muted-foreground">סוכני AI, אוטומציה, CRM</p>
              </Link>
              <Link to="/blog" className="p-5 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 text-center">
                <h3 className="font-medium text-foreground mb-1">בלוג</h3>
                <p className="text-xs text-muted-foreground">תובנות ומדריכים</p>
              </Link>
            </div>
          </div>
        </Section>

        <section className="py-20 bg-gradient-to-b from-background to-primary-light/30">
          <div className="container text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">מוכנים לדבר?</h2>
            <p className="text-muted-foreground mb-8">שיחת אפיון ראשונית ללא עלות. נבין מה העסק צריך ונראה אם אנחנו הכתובת הנכונה.</p>
            <button onClick={openPopup} className="cta-gradient group">
              שיחת אסטרטגיה
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </button>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default About;

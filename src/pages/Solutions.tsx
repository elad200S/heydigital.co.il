import { Link } from 'react-router-dom';
import { useLayoutEffect, useRef } from 'react';
import { ArrowLeft, Bot, Zap, MessageCircle, GitBranch, Workflow, Globe, Search, Clapperboard } from 'lucide-react';
import { useContactPopup } from '@/contexts/ContactPopupContext';
import { SEOHead, BreadcrumbSchema } from '@/lib/seo';
import Navbar from '@/components/Navbar';
import Footer from '@/components/sections/Footer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WordSpan = ({ text }: { text: string }) => (
  <>
    {text.split(' ').map((word, i, arr) => (
      <span key={i} className="word inline-block">
        {word}
        {i < arr.length - 1 ? ' ' : ''}
      </span>
    ))}
  </>
);

// Three pillars. Grouping items under headings — instead of one flat list of
// near-identical cards — is the point: the automation items are five facets
// of one offering, not five separate ones competing for attention.
const pillars = [
  {
    id: 'websites',
    name: 'אתרים ונוכחות דיגיטלית',
    tagline: 'מהתכנון ועד השקה שמביאה לידים — ונשארת למצוא בגוגל אחרי זה.',
    items: [
      {
        icon: Globe,
        title: 'בניית אתרים',
        description: 'אתרים מודרניים, מהירים ומותאמים לעסק — מהתכנון ועד ההשקה, מחוברים לאוטומציות מהיום הראשון.',
        href: '/solutions/web-development',
        audiences: ['עסקים בלי אתר', 'מיתוג מחדש', 'חנויות אונליין'],
      },
      {
        icon: Search,
        title: 'קידום אתרים (SEO)',
        description: 'קידום אורגני שמביא לידים בלי תלות בפרסום — מחקר מילות מפתח, תוכן, קידום מקומי ונראות במנועי AI.',
        href: '/solutions/seo-marketing',
        audiences: ['עסקים תלויים בפרסום ממומן', 'עסקים מקומיים', 'אתרי תוכן ובלוגים'],
      },
    ],
  },
  {
    id: 'automation',
    name: 'אוטומציות למערכת CRM',
    tagline: 'חמש יכולות שעובדות כמערכת אחת: שום ליד לא נופל, שום משימה לא נשכחת.',
    items: [
      {
        icon: GitBranch,
        title: 'אוטומציית CRM',
        description: 'בנייה והטמעה של תהליכי CRM אוטומטיים – מעקב לידים, משפכי מכירות ותקשורת לקוחות ללא מאמץ ידני.',
        href: '/solutions/crm-automation',
        audiences: ['צוותי מכירות', 'ניהול לקוחות', 'יועצים'],
      },
      {
        icon: Bot,
        title: 'סוכני AI חכמים',
        description: 'בוטים חכמים מבוססי בינה מלאכותית שמנהלים שיחות, עונים ללקוחות ומבצעים פעולות אוטומטיות – 24 שעות ביממה.',
        href: '/solutions/ai-agents',
        audiences: ['עסקי שירות', 'חנויות אונליין', 'סוכנויות'],
      },
      {
        icon: MessageCircle,
        title: 'אוטומציית WhatsApp',
        description: 'מערכת WhatsApp אוטומטית שמנהלת לידים, שולחת תזכורות, עוקבת אחרי לקוחות ומספקת מענה מיידי.',
        href: '/solutions/whatsapp-automation',
        audiences: ['עסקים עם לידים', 'שירותי לקוחות', 'מכירות'],
      },
      {
        icon: Workflow,
        title: 'אוטומציית תהליכי עבודה',
        description: 'מיפוי ואוטומציה של תהליכים פנימיים – דוחות, אישורים, הקצאת משימות ועדכוני סטטוס אוטומטיים.',
        href: '/solutions/workflow-automation',
        audiences: ['צוותים פנימיים', 'מנהלי פרויקטים', 'חברות שירות'],
      },
      {
        icon: Zap,
        title: 'אוטומציה עסקית',
        description: 'חיבור מערכות, ייעול תהליכים ובניית זרימות עבודה אוטומטיות שמחליפות עשרות שעות של עבודה ידנית בשבוע.',
        href: '/solutions/business-automation',
        audiences: ['עסקים קטנים', 'סטארטאפים', 'צוותי תפעול'],
      },
    ],
  },
  {
    id: 'video-social',
    name: 'סרטוני AI וסושיאל',
    tagline: 'תוכן קבוע לרשתות החברתיות, מופק בעזרת בינה מלאכותית — בלי צוות צילום בשטח.',
    items: [
      {
        icon: Clapperboard,
        title: 'סרטוני AI וסושיאל',
        description: 'הפקת סרטונים קצרים מבוססי בינה מלאכותית ותוכן שוטף לאינסטגרם, טיקטוק ופייסבוק, לפי לוח פרסום קבוע.',
        href: '/solutions/ai-video-social',
        audiences: ['עסקים בלי צוות תוכן', 'מותגים שרוצים נוכחות סדירה', 'עסקים עם אתר ואוטומציות'],
      },
    ],
  },
];

const Solutions = () => {
  const { openPopup } = useContactPopup();
  const heroRef = useRef<HTMLElement>(null);
  const pillarRefs = useRef<(HTMLElement | null)[]>([]);
  const ctaRef = useRef<HTMLElement>(null);

  // Hero: single one-time entrance, no scroll-linked motion — matches the home hero.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-enter]', {
        opacity: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  // Each pillar: its own word-stagger heading reveal + a staggered card rise-in,
  // scoped per section so selectors never bleed across pillars.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      pillarRefs.current.forEach((el) => {
        if (!el) return;
        gsap.set(el.querySelectorAll('.word'), { opacity: 0, y: '0.3em' });
        gsap.to(el.querySelectorAll('.word'), {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.03,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 75%' },
        });

        gsap.set(el.querySelectorAll('.solution-card'), { opacity: 0, y: 32 });
        gsap.to(el.querySelectorAll('.solution-card'), {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 65%' },
        });
      });
    });
    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.word', { opacity: 0, y: '0.3em' });
      gsap.to('.word', {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.03,
        ease: 'power3.out',
        scrollTrigger: { trigger: ctaRef.current, start: 'top 80%' },
      });
    }, ctaRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <SEOHead
        title="בניית אתרים, קידום אתרים ואוטומציה עסקית | HEY Digital"
        description="פתרונות בניית אתרים, קידום אתרים אורגני (SEO) ואוטומציה עסקית ובינה מלאכותית: אתרים, SEO/GEO, סוכני AI, אוטומציית WhatsApp, CRM ותהליכי עבודה מותאמים."
        path="/solutions"
      />
      <BreadcrumbSchema items={[
        { name: 'בית', path: '/' },
        { name: 'פתרונות', path: '/solutions' },
      ]} />

      <Navbar />

      <main className="bg-background min-h-screen pt-16">
        {/* Hero */}
        <section ref={heroRef} className="pt-16 pb-20 md:pt-24 md:pb-28 bg-background" dir="rtl">
          <div className="container">
            <div className="max-w-3xl">
              <span data-enter className="tag-hover mb-6 inline-block text-xs font-semibold tracking-widest" style={{ padding: '0.4em 0.9em' }}>
                · פתרונות ·
              </span>
              <h1
                data-enter
                className="text-foreground mb-6"
                style={{ fontSize: 'clamp(2.25rem, 5.4vw, 4.2rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.05 }}
              >
                אתרים, קידום אורגני ומערכות שעובדות בשבילכם
              </h1>
              <p data-enter className="text-lg md:text-xl text-foreground-muted leading-relaxed max-w-2xl">
                כל פתרון מותאם אישית לעסק שלכם. אנחנו בונים אתרים, מקדמים אותם אורגנית בגוגל ובמנועי AI, ובונים מערכות חכמות שמחליפות תהליכים ידניים ומאפשרות צמיחה.
              </p>
            </div>
          </div>
        </section>

        {/* Two pillars, each its own labeled cluster — not one flat list of
            seven equal-weight cards (that read as "a dozen unrelated
            services" rather than two coherent offerings). */}
        {pillars.map((pillar, pi) => (
          <section
            key={pillar.id}
            ref={(el) => (pillarRefs.current[pi] = el)}
            className="py-16 md:py-20 bg-background"
            dir="rtl"
          >
            <div className="container">
              <div className="max-w-5xl">
                <div className="mb-10 max-w-2xl">
                  <h2
                    className="mb-3"
                    style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.6rem)', fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.1, color: 'hsl(var(--accent))' }}
                  >
                    <WordSpan text={pillar.name} />
                  </h2>
                  <p className="text-foreground-muted leading-relaxed">{pillar.tagline}</p>
                </div>
                <div className="space-y-5">
                  {pillar.items.map((solution, index) => (
                    <Link
                      key={index}
                      to={solution.href}
                      className="solution-card group block p-6 md:p-8 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className="flex flex-col md:flex-row md:items-start gap-6">
                        <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110">
                          <solution.icon className="w-7 h-7" style={{ color: 'hsl(var(--primary-foreground))' }} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                              {solution.title}
                            </h3>
                            <ArrowLeft className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:-translate-x-1 transition-all" />
                          </div>
                          <p className="text-foreground-muted leading-relaxed mb-4">{solution.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {solution.audiences.map((a, i) => (
                              <span key={i} className="px-3 py-1 rounded-full bg-muted text-xs font-medium text-muted-foreground">
                                {a}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            {pi < pillars.length - 1 && (
              <div className="container mt-16 md:mt-20">
                <div className="section-separator" />
              </div>
            )}
          </section>
        ))}

        {/* CTA */}
        <section ref={ctaRef} className="py-20 md:py-24" style={{ background: 'hsl(var(--accent-light))' }} dir="rtl">
          <div className="container text-center">
            <span className="tag-hover mb-6 inline-block text-xs font-semibold tracking-widest" style={{ padding: '0.4em 0.9em' }}>
              · עדיין מתלבטים? ·
            </span>
            <h2
              className="text-foreground mb-4"
              style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.75rem)', fontWeight: 800, letterSpacing: '-0.02em' }}
            >
              <WordSpan text="לא בטוחים מה מתאים לכם?" />
            </h2>
            <p className="text-foreground-muted mb-8 max-w-xl mx-auto">בשיחת אפיון קצרה נבין מה העסק צריך ונתאים את הפתרון המדויק.</p>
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

export default Solutions;

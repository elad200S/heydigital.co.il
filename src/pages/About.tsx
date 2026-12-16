import { Link } from 'react-router-dom';
import { useLayoutEffect, useRef } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useContactPopup } from '@/contexts/ContactPopupContext';
import { SEOHead, BreadcrumbSchema, PersonSchema } from '@/lib/seo';
import LemaInk from '@/components/lema/LemaInk';
import { usePageMotion } from '@/components/lema/usePageMotion';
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

  const mainRef = useRef<HTMLElement>(null);
  usePageMotion(mainRef, { reveals: false });
  const heroRef = useRef<HTMLElement>(null);
  const founderRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLElement>(null);
  const valuesRef = useRef<HTMLElement>(null);
  const exploreRef = useRef<HTMLElement>(null);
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

  // Founder: name + bio rise in together as one block.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.word', { opacity: 0, y: '0.3em' });
      gsap.to('.word', {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.03, ease: 'power3.out',
        scrollTrigger: { trigger: founderRef.current, start: 'top 75%' },
      });
      gsap.set('.founder-copy', { opacity: 0, y: 24 });
      gsap.to('.founder-copy', {
        opacity: 1, y: 0, duration: 0.7, delay: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: founderRef.current, start: 'top 75%' },
      });
    }, founderRef);
    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.brand-cover', { opacity: 0, y: 32 });
      gsap.to('.brand-cover', {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: brandRef.current, start: 'top 80%' },
      });
    }, brandRef);
    return () => ctx.revert();
  }, []);

  // Values: word-stagger heading + staggered card rise-in.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.word', { opacity: 0, y: '0.3em' });
      gsap.to('.word', {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.03, ease: 'power3.out',
        scrollTrigger: { trigger: valuesRef.current, start: 'top 75%' },
      });
      gsap.set('.value-card', { opacity: 0, y: 28 });
      gsap.to('.value-card', {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: valuesRef.current, start: 'top 65%' },
      });
    }, valuesRef);
    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.explore-block', { opacity: 0, y: 24 });
      gsap.to('.explore-block', {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: exploreRef.current, start: 'top 80%' },
      });
    }, exploreRef);
    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.word', { opacity: 0, y: '0.3em' });
      gsap.to('.word', {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.03, ease: 'power3.out',
        scrollTrigger: { trigger: ctaRef.current, start: 'top 80%' },
      });
    }, ctaRef);
    return () => ctx.revert();
  }, []);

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
      <LemaInk />

      <main ref={mainRef} className="bg-background min-h-screen pt-16">
        <section ref={heroRef} className="pt-16 pb-20 md:pt-24 md:pb-28 bg-background" dir="rtl">
          <div className="container">
            <div className="max-w-3xl">
              <span data-enter className="tag-hover mb-6 inline-block text-xs font-semibold tracking-widest" style={{ padding: '0.4em 0.9em' }}>
                · אודות ·
              </span>
              <h1
                data-enter
                className="text-foreground mb-6"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.08 }}
              >
                סטודיו לבניית וקידום אתרים, אוטומציה ובינה מלאכותית
              </h1>
              <p data-enter className="text-lg md:text-xl text-foreground-muted leading-relaxed max-w-2xl">
                עסק צריך אתר שעובד, נראות אורגנית בגוגל, ומערכות שלא נשענות על עבודה ידנית. HEY Digital בונה אתרים, מקדמת אותם אורגנית, ובונה אוטומציות חכמות שמפנות לכם זמן למה שבאמת מביא כסף.
              </p>
            </div>
          </div>
        </section>

        <section ref={founderRef} className="py-16 md:py-20 bg-background" dir="rtl">
          <div className="container">
            <div className="max-w-2xl mx-auto founder-copy text-center">
              <p className="font-medium mb-2 text-xl font-serif" style={{ color: 'hsl(var(--accent))' }}>מייסד</p>
              <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6 font-serif">
                <WordSpan text="אלעד חנינה" />
              </h2>
              <p className="text-foreground-muted mb-6 leading-relaxed">
                בונה ומקדם אתרים לעסקים, ופועל בעולמות ה-B2B כדי לעזור להם לבנות תשתית דיגיטלית יציבה.
                הגישה פשוטה: לבנות אתר שעובד, לקדם אותו אורגנית כדי שיביא תנועה בלי תלות בפרסום,
                ולבנות אוטומציות חכמות שמחליפות תהליכים ידניים וחוסכות זמן וכסף.
              </p>
              <ul className="space-y-3">
                {highlights.map((item, index) => (
                  <li key={index} className="flex items-start justify-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/90">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section ref={brandRef} className="py-10 md:py-14 bg-background" dir="rtl">
          <div className="container">
            <div className="max-w-4xl mx-auto brand-cover">
              <div className="rounded-2xl overflow-hidden border border-primary/20 shadow-lg">
                <img
                  src="/hey-cover.png"
                  alt="HEY Digital — Automate. Grow. Succeed. פתרונות דיגיטליים שמביאים תוצאות"
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        <section ref={valuesRef} className="py-16 md:py-20" style={{ background: 'hsl(var(--muted) / 0.3)' }} dir="rtl">
          <div className="container">
            <div className="max-w-4xl">
              <span className="tag-hover mb-6 inline-block text-xs font-semibold tracking-widest" style={{ padding: '0.4em 0.9em' }}>
                · הגישה שלנו ·
              </span>
              <h2
                className="text-foreground mb-10"
                style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.75rem)', fontWeight: 700, letterSpacing: '-0.01em' }}
              >
                <WordSpan text="עקרונות עבודה" />
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {values.map((value, index) => (
                  <div key={index} className="value-card p-6 bg-card rounded-xl border border-border">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <span className="font-mono text-sm font-bold text-primary">0{index + 1}</span>
                    </div>
                    <h3 className="text-lg font-medium text-foreground mb-2">{value.title}</h3>
                    <p className="text-sm text-foreground-muted leading-relaxed">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Cross-links */}
        <section ref={exploreRef} className="py-16 md:py-20 bg-background" dir="rtl">
          <div className="container">
            <div className="max-w-4xl explore-block">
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
          </div>
        </section>

        <section ref={ctaRef} className="py-20 md:py-24" style={{ background: 'hsl(var(--accent-light))' }} dir="rtl">
          <div className="container text-center">
            <h2
              className="text-foreground mb-4"
              style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.75rem)', fontWeight: 800, letterSpacing: '-0.02em' }}
            >
              <WordSpan text="מוכנים לדבר?" />
            </h2>
            <p className="text-foreground-muted mb-8 max-w-xl mx-auto">שיחת אפיון ראשונית ללא עלות. נבין מה העסק צריך ונראה אם אנחנו הכתובת הנכונה.</p>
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

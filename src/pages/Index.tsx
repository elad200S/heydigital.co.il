import { useEffect } from 'react';
import { SEOHead, OrganizationSchema } from '@/lib/seo';
import LemaHeader from '@/components/lema/LemaHeader';
import LemaReel from '@/components/lema/LemaReel';
import LemaServices from '@/components/lema/LemaServices';
import LemaProcess from '@/components/lema/LemaProcess';
import LemaValues from '@/components/lema/LemaValues';
import LemaBeforeAfter from '@/components/lema/LemaBeforeAfter';
import LemaFaq from '@/components/lema/LemaFaq';
import LemaFooter from '@/components/lema/LemaFooter';
import LemaLine from '@/components/lema/LemaLine';
import LemaInk from '@/components/lema/LemaInk';
import { useReveal } from '@/components/lema/useReveal';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '@/components/lema/lema.css';

const Index = () => {
  useReveal();

  // Coming back from a page opened out of the reel: return to the same spot.
  useEffect(() => {
    const saved = sessionStorage.getItem('lm-reel-scroll');
    if (saved === null) return;
    sessionStorage.removeItem('lm-reel-scroll');
    const t = window.setTimeout(() => {
      ScrollTrigger.refresh();
      window.scrollTo(0, Number(saved));
    }, 150);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <SEOHead
        title="HEY Digital | אוטומציה, בינה מלאכותית ובניית אתרים לעסקים"
        description="בניית אתרים, אוטומציה עסקית וסוכני AI לעסקים בישראל. מערכות שחוסכות זמן, מטפלות בלידים ועובדות גם כשאתם לא. פגישת ייעוץ חינם."
        path="/"
      />
      <OrganizationSchema />

      <div className="lm relative z-10" dir="rtl">
        <LemaHeader />
        <LemaInk />
        <main>
          <LemaReel />
          <div className="lm-after">
            <div className="lm-fade lm-fade-in" aria-hidden="true" />
            <LemaLine />
            <LemaServices />
            <LemaProcess />
            <LemaValues />
            <LemaBeforeAfter />
            <LemaFaq />
            <div className="lm-fade lm-fade-out" aria-hidden="true" />
          </div>
        </main>
        <LemaFooter />
      </div>
    </>
  );
};

export default Index;

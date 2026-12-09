import { SEOHead, OrganizationSchema } from '@/lib/seo';
import LemaHeader from '@/components/lema/LemaHeader';
import LemaReel from '@/components/lema/LemaReel';
import LemaServices from '@/components/lema/LemaServices';
import LemaProcess from '@/components/lema/LemaProcess';
import LemaValues from '@/components/lema/LemaValues';
import LemaBeforeAfter from '@/components/lema/LemaBeforeAfter';
import LemaFaq from '@/components/lema/LemaFaq';
import LemaFooter from '@/components/lema/LemaFooter';
import '@/components/lema/lema.css';

const Index = () => {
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
        <main>
          <LemaReel />
          <LemaServices />
          <LemaProcess />
          <LemaValues />
          <LemaBeforeAfter />
          <LemaFaq />
        </main>
        <LemaFooter />
      </div>
    </>
  );
};

export default Index;

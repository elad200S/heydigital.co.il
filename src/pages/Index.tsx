import { lazy, Suspense } from 'react';
import { SEOHead, OrganizationSchema } from '@/lib/seo';
import HeroSection from '@/components/sections/HeroSection';
import { WEBSITE_CASES, CRM_CASES, SOCIAL_CASES } from '@/data/caseStudies';

const LogoWallSection = lazy(() => import('@/components/sections/LogoWallSection'));
const CaseStudyReel = lazy(() => import('@/components/sections/CaseStudyReel'));
const ServicesCarouselSection = lazy(() => import('@/components/sections/ServicesCarouselSection'));
const TestimonialsCarouselSection = lazy(() => import('@/components/sections/TestimonialsCarouselSection'));
const OrangeCtaSection = lazy(() => import('@/components/sections/OrangeCtaSection'));
const Footer = lazy(() => import('@/components/sections/Footer'));

const Index = () => {
  return (
    <>
      <SEOHead
        title="HEY Digital | אוטומציה, בינה מלאכותית ובניית אתרים לעסקים"
        description="בניית אתרים, אוטומציה עסקית וסוכני AI לעסקים בישראל. מערכות שחוסכות זמן, מטפלות בלידים ועובדות גם כשאתם לא. פגישת ייעוץ חינם."
        path="/"
      />
      <OrganizationSchema />

      <main className="relative z-10 bg-transparent min-h-screen">

        {/* Hero — has its own one-time entrance animation, no scroll-linked motion */}
        <HeroSection />

        <Suspense fallback={null}>
          <LogoWallSection />
          <CaseStudyReel
            id="case-studies-websites"
            badge="01"
            tag="· אתרים ·"
            heading="אתרים שעובדים בשבילכם"
            description="כל אתר בנוי למטרה אחת — להפוך מבקר באתר ללקוח, בלי מאמץ מצדכם."
            projects={WEBSITE_CASES}
            tint="default"
          />
          <CaseStudyReel
            id="case-studies-crm"
            badge="02"
            tag="· CRM וסדר בעסק ·"
            heading="סדר בעסק, לא בראש שלכם"
            description="כל פנייה נכנסת למקום אחד, מסווגת ומשובצת אוטומטית — בלי אקסלים ובלי לידים שנעלמים."
            projects={CRM_CASES}
            tint="primary"
            reverse
          />
          <CaseStudyReel
            id="case-studies-social"
            badge="03"
            tag="· סושיאל וסרטוני AI ·"
            heading="תוכן שיוצא לבד, כל שבוע"
            description="סרטונים ותמונות שנוצרים ב-AI ועולים לפי לוח קבוע — בלי צלם, בלי עריכה, בלי לשבת ולהעלות כל יום."
            projects={SOCIAL_CASES}
            tint="accent"
          />
          <ServicesCarouselSection />
          <TestimonialsCarouselSection />
          <OrangeCtaSection />
          <Footer />
        </Suspense>

      </main>
    </>
  );
};

export default Index;

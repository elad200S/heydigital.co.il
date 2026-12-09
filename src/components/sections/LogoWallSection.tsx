import { useRef } from 'react';
import { useSectionReveal } from '@/hooks/useSectionReveal';

const CLIENTS = [
  'סטודיו יוגה נשימה',
  'מאפיית הכפר',
  'סטודיו צילום אור וצל',
  'סוכנות ביטוח כהן',
  'נדל"ן גבעתי',
  'שיפוצים דורון בוני',
  'בוטיק אופנה לה פאם',
  'מסעדת שף הבית',
  'חדר כושר פאוור זון',
];
const doubled = [...CLIENTS, ...CLIENTS, ...CLIENTS];

const LogoWallSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} className="relative bg-background pt-6 pb-14 md:pb-16" dir="rtl">
      <div data-reveal className="container flex items-center gap-6">
        <span className="hidden sm:block flex-shrink-0 text-xs font-semibold tracking-widest text-muted-foreground whitespace-nowrap">
          לקוחות שעובדים איתנו
        </span>

        <div
          className="relative flex-1 overflow-hidden"
          style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}
        >
          <div className="flex items-center gap-12 w-max animate-logo-marquee">
            {doubled.map((name, i) => (
              <span
                key={i}
                className="whitespace-nowrap text-xl md:text-2xl font-bold text-muted-foreground/50"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoWallSection;

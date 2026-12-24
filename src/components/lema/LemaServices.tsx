import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import seoPhoto from '@/assets/services/service-seo.jpg';
import whatsappPhoto from '@/assets/services/service-whatsapp.jpg';
import videoPhoto from '@/assets/services/service-video.jpg';

import { WORK } from '@/data/lemaWork';

gsap.registerPlugin(ScrollTrigger);

const [PRACHEI, , , BOT, CRM, AUTOMATION] = WORK.map((w) => w.image as string);
// Our own work where we have it: the screen cropped from the 1000px mockup, [x, y, width] in % at a 4:3 frame.
type Shot = { src: string; crop: [number, number, number] };

const SERVICES: { title: string; text: string; href: string; shot?: Shot; photo?: string }[] = [
  { title: 'אתרים ודפי נחיתה', text: 'אתר בנוי להמיר, מהביקור הראשון ועד קביעת הפגישה.', href: '/solutions/web-development', shot: { src: PRACHEI, crop: [28, 33.8, 40] } },
  { title: 'קידום בגוגל', text: 'SEO ו-GEO, כדי שימצאו אתכם גם בגוגל וגם בתשובות של AI.', href: '/solutions/seo-marketing', photo: seoPhoto },
  { title: 'אוטומציית CRM', text: 'כל פנייה מהאתר מגיעה ישר לרשימת הלקוחות שלכם.', href: '/solutions/crm-automation', shot: { src: CRM, crop: [3, 17, 44] } },
  { title: 'סוכני AI', text: 'סוכן שעונה, מסנן ומתאם גם כשאתם לא זמינים.', href: '/solutions/ai-agents', shot: { src: BOT, crop: [9, 40, 34] } },
  { title: 'אוטומציית WhatsApp', text: 'מענה, תזכורות ותיאום תורים ישר בוואטסאפ.', href: '/solutions/whatsapp-automation', photo: whatsappPhoto },
  { title: 'תהליכי עבודה', text: 'חיבור בין המערכות שלכם, בלי להעתיק נתונים ביד.', href: '/solutions/workflow-automation', shot: { src: AUTOMATION, crop: [17, 9, 66] } },
  { title: 'סרטוני AI וסושיאל', text: 'תוכן שנוצר ועולה לפי לוח קבוע, בלי צלם.', href: '/solutions/ai-video-social', photo: videoPhoto },
];

/** Seconds between neighbouring cards in a row. */
const STAGGER = 0.5;

const LemaServices = () => {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const mm = gsap.matchMedia(ref);
    // Cards unroll from the top, one after another; each row waits for its own scroll position.
    const reveal = (cells: HTMLElement[], gap: number) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: cells[0], start: 'top 75%', once: true } });
      cells.forEach((cell, i) => {
        const at = i * gap;
        tl.fromTo(cell, { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 }, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.9, ease: 'power3.out' }, at)
          .fromTo(cell.children, { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.2, ease: 'power1.out' }, at + 0.25);
      });
    };

    mm.add('(min-width: 901px)', () => {
      const [intro, ...cards] = gsap.utils.toArray<HTMLElement>('.lm-grid > *');
      // The intro note comes in together with the first card of row one.
      reveal([intro], 0);
      reveal(cards.slice(0, 3), STAGGER);
      reveal(cards.slice(3), STAGGER);
    });
    // On phones the grid wraps, so every card reveals as it reaches the screen.
    mm.add('(max-width: 900px)', () => {
      gsap.utils.toArray<HTMLElement>('.lm-grid > *').forEach((cell) => reveal([cell], 0));
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} id="services" className="lm-wrap">
      <div style={{ paddingBlock: '110px 90px' }}>
        <div className="lm-split">
          <h2 className="lm-h">מהקליק הראשון<br />ועד לשיחה עם הלקוח</h2>
          <div>
            <p className="lm-lead">יש עסקים שצריכים אתר שמביא פניות, ויש כאלה שצריכים שכל פנייה תגיע ישר ללקוח. אנחנו בונים את החלק שחסר לכם.</p>
            <p className="lm-lead" style={{ marginTop: 20 }}>אתר אחד או מערכת שלמה: אנחנו בונים את מה שהעסק שלכם צריך, לא יותר ולא פחות.</p>
          </div>
        </div>
        <div className="lm-grid">
          <div style={{ borderTop: '1px solid rgba(0,11,16,.2)', paddingTop: 10 }}>
            <p className="lm-small">הופכים את העסק לעסק דיגיטלי</p>
            <p className="lm-small" style={{ marginTop: 24 }}>ממוקדים בפתרון הבעיה העסקית שלכם, לא משנה מה היא דורשת.</p>
          </div>
          {SERVICES.map((service, i) => (
            <Link key={service.href} to={service.href} className="lm-service">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <h3>{service.title}</h3>
                <span className="lm-small">{String(i + 1).padStart(2, '0')}</span>
              </div>
              {service.shot ? (
                <figure className="lm-photo lm-shot-frame">
                  <img
                    src={service.shot.src}
                    alt=""
                    loading="lazy"
                    style={{ width: `${10000 / service.shot.crop[2]}%`, left: `${(-service.shot.crop[0] * 100) / service.shot.crop[2]}%`, top: `${(-service.shot.crop[1] * 100) / (service.shot.crop[2] / (4 / 3))}%` }}
                  />
                </figure>
              ) : (
                <figure className="lm-photo lm-duo">
                  <img src={service.photo} alt="" loading="lazy" />
                </figure>
              )}
              <p className="lm-small">{service.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LemaServices;

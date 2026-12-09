import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  { title: 'אתרים ודפי נחיתה', text: 'אתר בנוי להמיר, מהביקור הראשון ועד קביעת הפגישה.', href: '/solutions/web-development', fill: 'repeating-linear-gradient(45deg,#2433d6 0 7px,#4f8bff 7px 14px)', radius: '4%' },
  { title: 'קידום בגוגל', text: 'SEO ו-GEO, כדי שימצאו אתכם גם בגוגל וגם בתשובות של AI.', href: '/solutions/seo-marketing', fill: 'linear-gradient(135deg,#fff3a0,#c8960a 55%,#6b4d00)', radius: '18%' },
  { title: 'אוטומציית CRM', text: 'כל פנייה נכנסת למקום אחד, מסווגת ומקבלת מעקב.', href: '/solutions/crm-automation', fill: 'conic-gradient(from 90deg,#0e7c6e,#7ff0dd,#0e7c6e)', radius: '50%' },
  { title: 'סוכני AI', text: 'סוכן שעונה, מסנן ומתאם גם כשאתם לא זמינים.', href: '/solutions/ai-agents', fill: 'radial-gradient(circle at 30% 30%,#ffd1f0,#a13bd1 55%,#2a0a4a)', radius: '50% 50% 8% 50%' },
  { title: 'אוטומציית WhatsApp', text: 'מענה, תזכורות ותיאום תורים ישר בוואטסאפ.', href: '/solutions/whatsapp-automation', fill: 'linear-gradient(160deg,#c9ffb0,#25d366 50%,#0b6b34)', radius: '50% 50% 50% 4%' },
  { title: 'תהליכי עבודה', text: 'חיבור בין המערכות שלכם, בלי להעתיק נתונים ביד.', href: '/solutions/workflow-automation', fill: 'linear-gradient(90deg,#ff7a1a 0 33%,#ffe14d 33% 66%,#ff7bc1 66%)', radius: '10%' },
  { title: 'סרטוני AI וסושיאל', text: 'תוכן שנוצר ועולה לפי לוח קבוע, בלי צלם.', href: '/solutions/ai-video-social', fill: 'linear-gradient(200deg,#ff5c3a,#7a2bff 55%,#06131f)', radius: '30%' },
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
          <h2 className="lm-h">שותף דיגיטלי<br />מקצה לקצה</h2>
          <div>
            <p className="lm-lead">שינוי אמיתי קורה כשמחברים כוחות. יש פרויקטים שדורשים חיבור עמוק וזמן, ויש כאלה שדורשים את הפתרון הנכון ברגע הנכון.</p>
            <p className="lm-lead" style={{ marginTop: 20 }}>אתר אחד או מערכת שלמה, HEY Digital מתאימה את עצמה לאתגר שלכם.</p>
          </div>
        </div>
        <div className="lm-grid">
          <div style={{ borderTop: '1px solid rgba(20,20,20,.2)', paddingTop: 10 }}>
            <p className="lm-small">הופכים את העסק לעסק דיגיטלי</p>
            <p className="lm-small" style={{ marginTop: 24 }}>ממוקדים בפתרון הבעיה העסקית שלכם, לא משנה מה היא דורשת.</p>
          </div>
          {SERVICES.map((service, i) => (
            <Link key={service.href} to={service.href} className="lm-service">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <h3>{service.title}</h3>
                <span className="lm-small">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <span className="lm-object" style={{ background: service.fill, borderRadius: service.radius }} aria-hidden="true" />
              <p className="lm-small">{service.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LemaServices;

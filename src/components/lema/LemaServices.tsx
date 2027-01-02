import { useEffect, useLayoutEffect, useRef, useState } from 'react';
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
  const railRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Phone carousel: it turns by itself every few seconds, pauses while the visitor touches it, and loops.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const phone = window.matchMedia('(max-width: 900px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards = Array.from(rail.children) as HTMLElement[];
    const centerOf = (r: DOMRect) => r.left + r.width / 2;
    const nearest = () => {
      const c = centerOf(rail.getBoundingClientRect());
      let best = 0;
      cards.forEach((card, i) => {
        if (Math.abs(centerOf(card.getBoundingClientRect()) - c) < Math.abs(centerOf(cards[best].getBoundingClientRect()) - c)) best = i;
      });
      return best;
    };
    const go = (i: number) => {
      const delta = centerOf(cards[i].getBoundingClientRect()) - centerOf(rail.getBoundingClientRect());
      rail.scrollBy({ left: delta, behavior: 'smooth' });
    };
    const onScroll = () => setActive(nearest());
    let pausedUntil = 0;
    const pause = () => { pausedUntil = Date.now() + 6000; };
    let visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.5 });
    io.observe(rail);
    const timer = window.setInterval(() => {
      if (reduce || !phone.matches || !visible || Date.now() < pausedUntil || document.hidden) return;
      go((nearest() + 1) % cards.length);
    }, 4000);
    rail.addEventListener('scroll', onScroll, { passive: true });
    ['pointerdown', 'touchstart', 'wheel'].forEach((ev) => rail.addEventListener(ev, pause, { passive: true }));
    return () => {
      window.clearInterval(timer);
      io.disconnect();
      rail.removeEventListener('scroll', onScroll);
      ['pointerdown', 'touchstart', 'wheel'].forEach((ev) => rail.removeEventListener(ev, pause));
    };
  }, []);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const mm = gsap.matchMedia(ref);
    // Cards unroll from the top, one after another; each row waits for its own scroll position.
    const reveal = (cells: HTMLElement[], gap: number) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: cells[0], start: 'top 75%', end: 'bottom top', toggleActions: 'restart reset restart reset' } });
      cells.forEach((cell, i) => {
        const at = i * gap;
        tl.fromTo(cell, { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 }, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.9, ease: 'power3.out' }, at)
          .fromTo(cell.children, { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.2, ease: 'power1.out' }, at + 0.25);
      });
    };

    mm.add('(min-width: 901px)', () => {
      const intro = gsap.utils.toArray<HTMLElement>('.lm-grid > .lm-intro-note')[0];
      const cards = gsap.utils.toArray<HTMLElement>('.lm-grid .lm-service');
      // The intro note comes in together with the first card of row one.
      reveal([intro], 0);
      reveal(cards.slice(0, 3), STAGGER);
      reveal(cards.slice(3), STAGGER);
    });
    // On phones the cards form a carousel: the note and the carousel reveal as they reach the screen.
    mm.add('(max-width: 900px)', () => {
      gsap.utils.toArray<HTMLElement>('.lm-grid > .lm-intro-note, .lm-grid > .lm-rail').forEach((cell) => reveal([cell], 0));
    });
    // Gentle parallax: each card's picture drifts a little against its card as the page scrolls.
    mm.add('(min-width: 0px)', () => {
      gsap.utils.toArray<HTMLElement>('.lm-service .lm-photo').forEach((photo) => {
        gsap.fromTo(photo, { y: 14 }, { y: -14, ease: 'none', scrollTrigger: { trigger: photo, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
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
          <div className="lm-intro-note" style={{ borderTop: '1px solid rgba(0,11,16,.2)', paddingTop: 10 }}>
            <p className="lm-small">הופכים את העסק לעסק דיגיטלי</p>
            <p className="lm-small" style={{ marginTop: 24 }}>ממוקדים בפתרון הבעיה העסקית שלכם, לא משנה מה היא דורשת.</p>
          </div>
          <div className="lm-rail" ref={railRef}>
          {SERVICES.map((service) => (
            <Link key={service.href} to={service.href} className="lm-service">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <h3>{service.title}</h3>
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
          <div className="lm-dots" aria-hidden="true">
            {SERVICES.map((service, i) => <span key={service.href} className={i === active ? 'on' : ''} />)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LemaServices;

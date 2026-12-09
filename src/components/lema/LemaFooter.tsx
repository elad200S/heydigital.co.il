import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useContactPopup } from '@/contexts/ContactPopupContext';

gsap.registerPlugin(ScrollTrigger);

const NEWSLETTER_WEBHOOK = 'https://script.google.com/macros/s/AKfycbzKNGnoiCqfq7qBFTS1QvNbbSxROFKEjFtfX-aZ-qaudOa34Ov0PUwgw5asEa1yUWUoyg/exec';

const SOLUTIONS = [
  { label: 'בניית אתרים', href: '/solutions/web-development' },
  { label: 'קידום אתרים (SEO)', href: '/solutions/seo-marketing' },
  { label: 'אוטומציית CRM', href: '/solutions/crm-automation' },
  { label: 'סוכני AI חכמים', href: '/solutions/ai-agents' },
  { label: 'אוטומציית WhatsApp', href: '/solutions/whatsapp-automation' },
  { label: 'אוטומציית תהליכי עבודה', href: '/solutions/workflow-automation' },
  { label: 'אוטומציה עסקית', href: '/solutions/business-automation' },
  { label: 'סרטוני AI וסושיאל', href: '/solutions/ai-video-social' },
];

const COMPANY = [
  { label: 'אודות', href: '/about' },
  { label: 'בלוג', href: '/blog' },
  { label: 'תעשיות', href: '/industries' },
  { label: 'צור קשר', href: '/contact' },
  { label: 'מדיניות פרטיות', href: '/privacy' },
  { label: 'מדיניות Cookies', href: '/cookies' },
];

const SOCIAL = [
  { label: 'Facebook', icon: <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99C18.34 21.13 22 16.99 22 12z" />, href: 'https://www.facebook.com/share/1BzC7fVZH5/?mibextid=wwXIfr' },
  { label: 'LinkedIn', icon: <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45z" />, href: 'https://www.linkedin.com/company/elad-automation' },
  { label: 'Instagram', icon: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r=".6" />
    </g>
  ), href: 'https://www.instagram.com/elad.archive?igsh=czhjYWgzZDJpdXgx&utm_source=qr' },
];

const LemaFooter = () => {
  const { openPopup } = useContactPopup();
  const footerRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      // Orange, then purple, rise over the cyan footer as the page runs out.
      gsap.timeline({ scrollTrigger: { trigger: footerRef.current, start: 'top 40%', end: 'bottom bottom', scrub: 0.4 } })
        .to('.lm-layer-orange', { yPercent: -50, ease: 'none' })
        .to('.lm-layer-purple', { yPercent: -28, ease: 'none' });
    });
    return () => ctx.revert();
  }, []);

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const name = (email.split('@')[0] || '').replace(/[._\-+]/g, ' ').trim();
    await fetch(NEWSLETTER_WEBHOOK, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ email, phone, name }).toString(),
    }).catch(() => {});
    setStatus('done');
  };

  return (
    <>
      <section className="lm-dial lm-wrap">
        <p className="lm-lead">יש לכם רעיון<br />או כאב ראש בעסק?</p>
        <div className="lm-disc">
          <span className="lm-disc-shine" aria-hidden="true" />
          <button type="button" onClick={openPopup} style={{ position: 'relative' }}>דברו איתנו</button>
        </div>
        <p className="lm-lead">שיחת אפיון קצרה,<br />בחינם.</p>
      </section>

      <footer ref={footerRef} className="lm-footer">
        <div className="lm-layer lm-layer-orange" style={{ background: 'var(--lm-orange)' }} aria-hidden="true" />
        <div className="lm-layer lm-layer-purple" style={{ background: 'var(--lm-purple)' }} aria-hidden="true" />
        <div className="lm-footer-content lm-wrap">
          <div className="lm-cols">
            <ul>
              <li><strong>פתרונות</strong></li>
              {SOLUTIONS.map((l) => <li key={l.href}><Link to={l.href}>{l.label}</Link></li>)}
            </ul>
            <ul>
              <li><strong>החברה</strong></li>
              {COMPANY.map((l) => <li key={l.href}><Link to={l.href}>{l.label}</Link></li>)}
            </ul>
            <ul>
              <li><strong>HEY Digital</strong></li>
              <li><a href="https://maps.app.goo.gl/tLz26QNqvV2kMKsG8" target="_blank" rel="noopener noreferrer">חיים לסקוב 22, נתניה</a></li>
              <li><a href="tel:0547108219" dir="ltr">054-710-8219</a></li>
              <li><a href="mailto:eladauto66@gmail.com">eladauto66@gmail.com</a></li>
              <li style={{ display: 'flex', gap: 10, marginTop: 10 }}>
                {SOCIAL.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="lm-social">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{s.icon}</svg>
                  </a>
                ))}
              </li>
            </ul>
            <div>
              <strong>ניוזלטר</strong>
              {status === 'done' ? (
                <p style={{ marginTop: 10 }}>נרשמתם, ברוכים הבאים.</p>
              ) : (
                <form onSubmit={subscribe} style={{ display: 'grid', gap: 8, marginTop: 6 }}>
                  <input className="lm-input" type="email" required placeholder="כתובת אימייל" aria-label="כתובת אימייל" value={email} onChange={(e) => setEmail(e.target.value)} />
                  <input className="lm-input" type="tel" required placeholder="מספר טלפון" aria-label="מספר טלפון" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  <button type="submit" className="lm-btn" style={{ justifySelf: 'start' }} disabled={status === 'sending'}>↲ להרשמה</button>
                </form>
              )}
            </div>
          </div>
          <div>
            <p className="lm-small" style={{ marginBottom: 16 }}>© {new Date().getFullYear()} HEY Digital. כל הזכויות שמורות. תמונות לדוגמה: Wikimedia Commons / Flickr (CC).</p>
            <div className="lm-wordmark" aria-hidden="true">HEY DIGITAL</div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default LemaFooter;

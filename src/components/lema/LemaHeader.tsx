import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ChevronDown, X } from 'lucide-react';
import { useContactPopup } from '@/contexts/ContactPopupContext';
import './lema.css';
import { startMagnet } from './magnet';

const LINKS = [
  { label: 'פתרונות', href: '/solutions' },
  { label: 'אודות', href: '/about' },
  { label: 'בלוג', href: '/blog' },
  { label: 'צור קשר', href: '/contact' },
  { label: 'כניסת לקוחות', href: '/login' },
];

// The three solution areas and the solutions inside each (same grouping as the /solutions page).
const SOLUTION_MENU = [
  { name: 'אתרים ונוכחות דיגיטלית', items: [
    { label: 'בניית אתרים', href: '/solutions/web-development' },
    { label: 'קידום אתרים (SEO)', href: '/solutions/seo-marketing' },
  ] },
  { name: 'אוטומציות למערכת CRM', items: [
    { label: 'אוטומציית CRM', href: '/solutions/crm-automation' },
    { label: 'סוכני AI חכמים', href: '/solutions/ai-agents' },
    { label: 'אוטומציית WhatsApp', href: '/solutions/whatsapp-automation' },
    { label: 'אוטומציית תהליכי עבודה', href: '/solutions/workflow-automation' },
    { label: 'אוטומציה עסקית', href: '/solutions/business-automation' },
  ] },
  { name: 'סרטוני AI וסושיאל', items: [
    { label: 'סרטוני AI וסושיאל', href: '/solutions/ai-video-social' },
  ] },
];

// "פתרונות" dropdown: opens on hover or click; pointing at / clicking an area shows its solutions beside it.
const SolutionsMenu = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const hoverIn = (e: React.PointerEvent) => { if (e.pointerType !== 'mouse') return; clearTimeout(timer.current); setOpen(true); };
  const hoverOut = (e: React.PointerEvent) => { if (e.pointerType !== 'mouse') return; timer.current = setTimeout(() => setOpen(false), 180); };

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); };
  }, [open]);

  return (
    <div className="lm-dd" ref={root} onPointerEnter={hoverIn} onPointerLeave={hoverOut}>
      <button type="button" className="lm-chip lm-dd-btn" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((o) => !o)}>
        פתרונות <ChevronDown size={12} className={open ? 'lm-dd-open' : ''} />
      </button>
      {open && (
        <div className="lm-dd-panel" role="menu">
          <ul className="lm-dd-areas">
            {SOLUTION_MENU.map((area, i) => (
              <li key={area.name}>
                <button type="button" className={i === active ? 'is-active' : ''} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i); }} onClick={() => setActive(i)} onFocus={() => setActive(i)}>
                  {area.name}
                </button>
              </li>
            ))}
            <li><Link to="/solutions" className="lm-dd-all" onClick={() => setOpen(false)}>לכל הפתרונות ↲</Link></li>
          </ul>
          <ul className="lm-dd-items">
            {SOLUTION_MENU[active].items.map((item) => (
              <li key={item.href}><Link to={item.href} onClick={() => setOpen(false)}>{item.label}</Link></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const LemaHeader = () => {
  const { openPopup } = useContactPopup();
  const [open, setOpen] = useState(false);

  useEffect(() => startMagnet(), []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className="lm-header lm-wrap">
        <Link to="/" className="lm-chip lm-logo-chip">
          <img src="/logo-hey-new.png" alt="HEY Digital" width={640} height={348} />
        </Link>
        <nav aria-label="ניווט ראשי">
          {LINKS.map((link) => (link.href === '/solutions'
            ? <SolutionsMenu key={link.href} />
            : <Link key={link.href} to={link.href} className="lm-chip">{link.label}</Link>))}
        </nav>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="lm-btn cta-gradient" onClick={openPopup}>
            <span><span className="lm-return" aria-hidden="true">↲ </span>דברו איתנו</span>
          </button>
          <button type="button" className="lm-burger lg:!hidden" onClick={() => setOpen(true)} aria-label="פתיחת תפריט">
            <span /><span /><span />
          </button>
        </div>
      </header>

      {open && createPortal(
        <div className="lm"><div className="lm-menu">
          <button type="button" className="lm-btn" style={{ alignSelf: 'flex-end' }} onClick={() => setOpen(false)} aria-label="סגירת תפריט">
            <X size={16} />
          </button>
          {LINKS.map((link) => (
            <div key={link.href}>
              <Link to={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
              {link.href === '/solutions' && SOLUTION_MENU.map((area) => (
                <div key={area.name} className="lm-menu-area">
                  <span>{area.name}</span>
                  {area.items.map((item) => (
                    <Link key={item.href} to={item.href} onClick={() => setOpen(false)}>{item.label}</Link>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div></div>,
        document.body
      )}
    </>
  );
};

export default LemaHeader;

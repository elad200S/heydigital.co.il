import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useContactPopup } from '@/contexts/ContactPopupContext';

const LINKS = [
  { label: 'פתרונות', href: '/solutions' },
  { label: 'אודות', href: '/about' },
  { label: 'בלוג', href: '/blog' },
  { label: 'צור קשר', href: '/contact' },
  { label: 'כניסת לקוחות', href: '/login' },
];

const time = () => new Date().toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });

const LemaHeader = () => {
  const { openPopup } = useContactPopup();
  const [clock, setClock] = useState(time);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setClock(time()), 15000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className="lm-header lm-wrap">
        <Link to="/" className="lm-chip">
          <img src="/logo-hey.png" alt="HEY Digital" style={{ height: 24, width: 'auto' }} />
        </Link>
        <span className="lm-chip lm-clock">{clock} · נתניה</span>
        <nav aria-label="ניווט ראשי">
          {LINKS.map((link) => (
            <Link key={link.href} to={link.href} className="lm-chip">{link.label}</Link>
          ))}
        </nav>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="lm-btn" onClick={openPopup}>↲ דברו איתנו</button>
          <button type="button" className="lm-btn lg:!hidden" onClick={() => setOpen(true)} aria-label="פתיחת תפריט">
            <Menu size={16} />
          </button>
        </div>
      </header>

      {open && (
        <div className="lm-menu">
          <button type="button" className="lm-btn" style={{ alignSelf: 'flex-end' }} onClick={() => setOpen(false)} aria-label="סגירת תפריט">
            <X size={16} />
          </button>
          {LINKS.map((link) => (
            <Link key={link.href} to={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
          ))}
        </div>
      )}
    </>
  );
};

export default LemaHeader;

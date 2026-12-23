import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useContactPopup } from '@/contexts/ContactPopupContext';
import './lema.css';

const LINKS = [
  { label: 'פתרונות', href: '/solutions' },
  { label: 'אודות', href: '/about' },
  { label: 'בלוג', href: '/blog' },
  { label: 'צור קשר', href: '/contact' },
  { label: 'כניסת לקוחות', href: '/login' },
];

const LemaHeader = () => {
  const { openPopup } = useContactPopup();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className="lm-header lm-wrap">
        <Link to="/" className="lm-chip lm-logo-chip">
          <img src="/logo-hey-new.png" alt="HEY Digital" width={296} height={108} />
        </Link>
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

      {open && createPortal(
        <div className="lm"><div className="lm-menu">
          <button type="button" className="lm-btn" style={{ alignSelf: 'flex-end' }} onClick={() => setOpen(false)} aria-label="סגירת תפריט">
            <X size={16} />
          </button>
          {LINKS.map((link) => (
            <Link key={link.href} to={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
          ))}
        </div></div>,
        document.body
      )}
    </>
  );
};

export default LemaHeader;

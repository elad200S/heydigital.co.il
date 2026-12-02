import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useContactPopup } from '@/contexts/ContactPopupContext';
import { motion } from 'framer-motion';

interface NavChild {
  label: string;
  href: string;
  group: string;
}

interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

// Three pillars. `group` clusters these under a shared label everywhere
// they render — see `groupChildren` below — instead of a flat list of
// near-identical items, which read as "a dozen unrelated services" rather
// than a few coherent offerings.
const PILLAR_WEB = 'אתרים ונוכחות דיגיטלית';
const PILLAR_AUTOMATION = 'אוטומציות למערכת CRM';
const PILLAR_VIDEO = 'סרטוני AI וסושיאל';

const solutions: NavChild[] = [
  { label: 'בניית אתרים', href: '/solutions/web-development', group: PILLAR_WEB },
  { label: 'קידום אתרים (SEO)', href: '/solutions/seo-marketing', group: PILLAR_WEB },
  { label: 'אוטומציית CRM', href: '/solutions/crm-automation', group: PILLAR_AUTOMATION },
  { label: 'סוכני AI חכמים', href: '/solutions/ai-agents', group: PILLAR_AUTOMATION },
  { label: 'אוטומציית WhatsApp', href: '/solutions/whatsapp-automation', group: PILLAR_AUTOMATION },
  { label: 'אוטומציית תהליכי עבודה', href: '/solutions/workflow-automation', group: PILLAR_AUTOMATION },
  { label: 'אוטומציה עסקית', href: '/solutions/business-automation', group: PILLAR_AUTOMATION },
  { label: 'סרטוני AI וסושיאל', href: '/solutions/ai-video-social', group: PILLAR_VIDEO },
];

/** Groups already-adjacent children by `group`, preserving first-seen order. */
const groupChildren = (children: NavChild[]) => {
  const order: string[] = [];
  const byGroup = new Map<string, NavChild[]>();
  for (const child of children) {
    if (!byGroup.has(child.group)) { byGroup.set(child.group, []); order.push(child.group); }
    byGroup.get(child.group)!.push(child);
  }
  return order.map((group) => ({ group, items: byGroup.get(group)! }));
};

const navItems: NavItem[] = [
  { label: 'בית', href: '/' },
  { label: 'פתרונות', href: '/solutions', children: solutions },
  { label: 'אודות', href: '/about' },
  { label: 'צור קשר', href: '/contact' },
];

const DesktopDropdownItem = ({ item, pathname }: { item: NavItem; pathname: string }) => {
  const [open, setOpen] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleEnter = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setOpen(true);
  };

  const handleLeave = () => {
    closeTimeoutRef.current = setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  return (
    <div className="relative" onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      <Link
        to={item.href}
        className={cn(
          'relative flex items-center gap-1 py-2 text-sm transition-colors duration-200 after:absolute after:bottom-0 after:right-0 after:h-px after:w-0 after:bg-primary after:transition-[width] after:duration-200 hover:after:w-full',
          pathname.startsWith(item.href) ? 'text-primary font-medium after:w-full' : 'text-muted-foreground hover:text-foreground'
        )}
      >
        {item.label}
        <ChevronDown className={cn('h-3.5 w-3.5 transition-transform duration-200', open && 'rotate-180')} />
      </Link>

      {open && item.children && (
        <div className="absolute top-full right-0 mt-1 w-64 rounded-lg border border-border bg-popover py-2 shadow-lg animate-fade-in">
          <Link
            to={item.href}
            className="mb-1 block border-b border-border px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-muted"
          >
            כל ה{item.label}
          </Link>
          {groupChildren(item.children).map(({ group, items }, gi) => (
            <div key={group} className={cn(gi > 0 && 'mt-1 border-t border-border/60 pt-1')}>
              <div className="px-4 pb-1 pt-2 text-xs font-medium text-muted-foreground/70">{group}</div>
              {items.map((child) => (
                <Link
                  key={child.href}
                  to={child.href}
                  className={cn(
                    'block px-4 py-2.5 text-sm transition-colors hover:bg-muted',
                    pathname === child.href ? 'text-primary font-medium' : 'text-foreground'
                  )}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const MobileMenuPortal = ({
  mobileOpen,
  pathname,
  openDropdown,
  setOpenDropdown,
  onClose,
  onNavigate,
  onOpenPopup,
}: {
  mobileOpen: boolean;
  pathname: string;
  openDropdown: string | null;
  setOpenDropdown: Dispatch<SetStateAction<string | null>>;
  onClose: () => void;
  onNavigate: (href: string) => void;
  onOpenPopup: () => void;
}) => {
  if (!mobileOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-[10050] bg-background shadow-[0_0_60px_rgba(0,0,0,0.25)] lg:hidden" onClick={onClose}>
      <div className="flex h-full flex-col" onClick={e => e.stopPropagation()}>
        <div className="border-b border-border">
          <div className="container flex h-16 items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-foreground transition-colors active:bg-muted/50"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>

            <Link to="/" onClick={onClose} className="flex items-center">
              <img src="/logo-hey.png" alt="HEY Digital" className="h-10 w-auto" fetchpriority="high" />
            </Link>
          </div>
        </div>

        <div className="container flex-1 overflow-y-auto overscroll-contain py-4">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <div key={item.href}>
                {item.children ? (
                  <>
                    <div className="flex items-stretch rounded-xl border border-transparent">
                      <button
                        type="button"
                        onClick={() => onNavigate(item.href)}
                        className={cn(
                          'flex min-h-14 flex-1 items-center rounded-r-xl px-4 py-4 text-right text-base font-medium transition-colors active:bg-muted/50',
                          pathname.startsWith(item.href) ? 'text-primary' : 'text-foreground'
                        )}
                      >
                        {item.label}
                      </button>
                      <button
                        type="button"
                        onClick={() => setOpenDropdown((current) => (current === item.href ? null : item.href))}
                        className="flex h-14 w-14 items-center justify-center rounded-l-xl text-muted-foreground transition-colors active:bg-muted/50"
                        aria-label={`${openDropdown === item.href ? 'Close' : 'Open'} ${item.label} submenu`}
                        aria-expanded={openDropdown === item.href}
                      >
                        <ChevronDown className={cn('h-5 w-5 transition-transform duration-200', openDropdown === item.href && 'rotate-180')} />
                      </button>
                    </div>

                    {openDropdown === item.href && (
                      <div className="flex flex-col gap-1 pr-4 pb-2 pt-1">
                        {groupChildren(item.children).map(({ group, items }, gi) => (
                          <div key={group} className={cn(gi > 0 && 'mt-2 border-t border-border/60 pt-2')}>
                            <div className="px-4 pb-1 text-xs font-medium text-muted-foreground/70">{group}</div>
                            {items.map((child) => (
                              <button
                                key={child.href}
                                type="button"
                                onClick={() => onNavigate(child.href)}
                                className={cn(
                                  'flex min-h-12 w-full items-center rounded-lg px-4 py-3 text-right text-base transition-colors active:bg-muted/50',
                                  pathname === child.href ? 'font-medium text-primary' : 'text-muted-foreground'
                                )}
                              >
                                {child.label}
                              </button>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate(item.href)}
                    className={cn(
                      'flex min-h-14 w-full items-center rounded-xl px-4 py-4 text-right text-base transition-colors active:bg-muted/50',
                      pathname === item.href ? 'font-medium text-primary' : 'text-foreground'
                    )}
                  >
                    {item.label}
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={() => onNavigate('/login')}
              className="mt-3 flex min-h-14 items-center justify-center gap-2 rounded-xl border border-border px-4 py-4 text-base text-foreground transition-colors active:bg-muted/50"
            >
              <User className="h-5 w-5" />
              כניסת לקוחות
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenPopup();
              }}
              className="mt-2 rounded-full bg-primary px-4 py-4 text-base font-medium text-primary-foreground transition-transform active:scale-[0.97]"
            >
              שיחת אסטרטגיה →
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { openPopup } = useContactPopup();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);
      if (y < 60) {
        setHidden(false);
      } else if (y > lastScrollY.current + 40) {
        setHidden(true);
      } else if (y < lastScrollY.current - 20) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;

    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
    }

    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  const handleMobileNavigate = (href: string) => {
    closeMobileMenu();
    if (location.pathname !== href) navigate(href);
  };

  return (
    <>
      <nav
        ref={navRef}
        style={{ transform: 'none' }}
        className={cn(
          // Fixed + backdrop-blur behind it means the blur re-samples whatever's
          // scrolling underneath on every frame — this runs on every page, so a
          // heavy blur here is a sitewide scroll cost, not a one-section one.
          // Lighter blur (and a more opaque background to compensate) on mobile;
          // the heavier blur is desktop-only. `transition-all` is also replaced
          // with only the properties that actually change, so the browser isn't
          // watching every property for a transition on each scroll-triggered update.
          'fixed top-3 right-4 left-4 rounded-2xl border transition-[background-color,border-color,box-shadow,transform,opacity] duration-500',
          scrolled
            ? 'bg-background/90 backdrop-blur-md sm:bg-background/75 sm:backdrop-blur-2xl border-white/[0.08] shadow-[0_8px_40px_-8px_hsl(var(--primary)/0.22),0_1px_0_0_rgba(255,255,255,0.05)_inset]'
            : 'bg-transparent border-transparent',
          hidden && !mobileOpen ? '-translate-y-[calc(100%+1rem)] opacity-0' : 'translate-y-0 opacity-100',
          mobileOpen ? 'z-[10040]' : 'z-50'
        )}
      >
        <div className="container flex h-12 lg:h-16 items-center justify-between px-6">
          <Link to="/" className="flex items-center">
            <img src="/logo-hey.png" alt="HEY Digital" className="h-10 w-auto block" fetchpriority="high" />
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) =>
              item.children ? (
                <DesktopDropdownItem key={item.href} item={item} pathname={location.pathname} />
              ) : (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    'relative text-sm transition-colors duration-200 after:absolute after:bottom-0 after:right-0 after:h-px after:w-0 after:bg-primary after:transition-[width] after:duration-200 hover:after:w-full',
                    location.pathname === item.href ? 'font-medium text-primary after:w-full' : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {item.label}
                </Link>
              )
            )}

            <Link
              to="/login"
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <User className="h-4 w-4" />
              כניסת לקוחות
            </Link>

            <motion.div
              className="relative mr-2"
              whileHover="hover"
              initial="rest"
              animate="rest"
            >
              <motion.div
                className="absolute inset-0 rounded-full bg-primary blur-[18px]"
                variants={{ rest: { opacity: 0 }, hover: { opacity: 0.4 } }}
                transition={{ duration: 0.25 }}
              />
              <motion.button
                type="button"
                onClick={openPopup}
                className="relative flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground shadow-md shadow-primary/25"
                variants={{ rest: { y: 0, scale: 1 }, hover: { y: -2, scale: 1.03 } }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              >
                שיחת אסטרטגיה
                <span className="h-2 w-2 flex-shrink-0 rounded-full bg-primary-foreground/80" />
              </motion.button>
            </motion.div>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((current) => !current)}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-foreground transition-colors active:bg-muted/50 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <MobileMenuPortal
        mobileOpen={mobileOpen}
        pathname={location.pathname}
        openDropdown={openDropdown}
        setOpenDropdown={setOpenDropdown}
        onClose={closeMobileMenu}
        onNavigate={handleMobileNavigate}
        onOpenPopup={openPopup}
      />
    </>
  );
};

export default Navbar;

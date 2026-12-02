import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useContactPopup } from '@/contexts/ContactPopupContext';

// Desktop-only ambient CTA, shown after scrolling past the hero — the
// LE:MA "floating idea card" treatment, with its 4 colored corner squares.
// Kept off mobile: the chatbot bubble, accessibility button and cookie
// banner already compete for corner space there.
const CORNER_COLORS = ['174,78%,43%', '28,100%,50%', '320,70%,55%', '220,80%,60%'];

const FloatingIdeaWidget = () => {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) return;

    let pastHero = false;
    let inFooter = false;
    const update = () => setVisible(pastHero && !inFooter);

    const heroObserver = new IntersectionObserver(
      ([entry]) => { pastHero = !entry.isIntersecting; update(); },
      { threshold: 0 }
    );
    heroObserver.observe(hero);

    // The footer renders lazily, so it may not exist in the DOM yet — watch
    // for it to appear instead of querying once at mount.
    let footerObserver: IntersectionObserver | undefined;
    const attachFooterObserver = (footer: Element) => {
      footerObserver = new IntersectionObserver(
        ([entry]) => { inFooter = entry.isIntersecting; update(); },
        { threshold: 0 }
      );
      footerObserver.observe(footer);
    };

    const existingFooter = document.querySelector('footer');
    let mutationObserver: MutationObserver | undefined;
    if (existingFooter) {
      attachFooterObserver(existingFooter);
    } else {
      mutationObserver = new MutationObserver(() => {
        const footer = document.querySelector('footer');
        if (footer) {
          attachFooterObserver(footer);
          mutationObserver?.disconnect();
        }
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      heroObserver.disconnect();
      footerObserver?.disconnect();
      mutationObserver?.disconnect();
    };
  }, []);

  const { openPopup } = useContactPopup();

  if (dismissed) return null;

  return (
    <div
      ref={sentinelRef}
      className={`hidden md:block fixed bottom-8 left-6 z-40 transition-all duration-500 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
      dir="rtl"
    >
      <div className="relative">
        {CORNER_COLORS.map((hsl, i) => (
          <span
            key={i}
            className="absolute w-2.5 h-2.5 rounded-[2px]"
            style={{
              background: `hsl(${hsl})`,
              top: i < 2 ? -5 : undefined,
              bottom: i >= 2 ? -5 : undefined,
              left: i % 2 === 0 ? -5 : undefined,
              right: i % 2 === 1 ? -5 : undefined,
            }}
          />
        ))}
        <button
          onClick={openPopup}
          className="group relative flex items-center gap-3 rounded-xl px-5 py-3.5 text-sm font-medium transition-transform hover:-translate-y-0.5"
          style={{
            background: 'hsl(220,15%,9%)',
            color: 'hsl(43,28%,95%)',
            border: '1px solid hsl(215,20%,22%)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.45)',
          }}
        >
          יש לך רעיון? נהפוך אותו למציאות.
        </button>
        <button
          onClick={() => setDismissed(true)}
          aria-label="סגור"
          className="absolute -top-2 -left-2 w-5 h-5 rounded-full flex items-center justify-center"
          style={{ background: 'hsl(220,15%,9%)', border: '1px solid hsl(215,20%,22%)' }}
        >
          <X className="w-3 h-3" style={{ color: 'hsl(43,28%,95%,0.6)' }} />
        </button>
      </div>
    </div>
  );
};

export default FloatingIdeaWidget;

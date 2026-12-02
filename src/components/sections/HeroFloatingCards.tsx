import { useEffect, useRef } from 'react';
import { Globe, Zap, Bot } from 'lucide-react';
import gsap from 'gsap';

interface CardSpec {
  index: string;
  label: string;
  sublabel: string;
  icon: typeof Globe;
  top: string;
  left?: string;
  right?: string;
  width: number;
  rotate: number;
  parallax: number;
  floatDuration: number;
  floatDelay: number;
}

// One consistent accent (brand teal) across all three cards, identity carried
// by the mono index number instead of three competing hues — the LE:MA
// language of numbered, monochrome cards rather than a color-per-item system.
const CARD_ACCENT = 'hsl(174,78%,43%)';

const CARDS: CardSpec[] = [
  {
    index: '01',
    label: 'אתרים',
    sublabel: 'בנייה ועיצוב',
    icon: Globe,
    top: '6%',
    right: '4%',
    width: 176,
    rotate: -4,
    parallax: 7,
    floatDuration: 4.6,
    floatDelay: 0,
  },
  {
    index: '02',
    label: 'אוטומציה',
    sublabel: 'תהליכים חכמים',
    icon: Zap,
    top: '44%',
    left: '-4%',
    width: 168,
    rotate: 5,
    parallax: 14,
    floatDuration: 5.2,
    floatDelay: 0.5,
  },
  {
    index: '03',
    label: 'סוכני AI',
    sublabel: 'מענה 24/7',
    icon: Bot,
    top: '74%',
    right: '16%',
    width: 150,
    rotate: -3,
    parallax: 20,
    floatDuration: 4.1,
    floatDelay: 1,
  },
];

const HeroFloatingCards = ({ mobile = false }: { mobile?: boolean }) => {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (mobile) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const movers = CARDS.map((card, i) => {
      const el = cardRefs.current[i];
      if (!el) return null;
      return {
        x: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3' }),
        y: gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power3' }),
        parallax: card.parallax,
      };
    });

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      movers.forEach(m => {
        if (!m) return;
        m.x(nx * m.parallax);
        m.y(ny * m.parallax * 0.7);
      });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mobile]);

  return (
    <div
      className={mobile ? '' : 'hidden md:block'}
      aria-hidden="true"
      style={{ position: 'relative', width: '100%', height: '100%', pointerEvents: 'none' }}
    >
      {CARDS.map((card, i) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            ref={el => { cardRefs.current[i] = el; }}
            style={{
              position: 'absolute',
              top: card.top,
              left: card.left,
              right: card.right,
              width: card.width,
            }}
          >
            <div
              className="float-glow-card"
              style={{
                ['--rot' as string]: `${card.rotate}deg`,
                animationDuration: `${card.floatDuration}s`,
                animationDelay: `${card.floatDelay}s`,
              }}
            >
              <div
                className="rounded-2xl border backdrop-blur-md"
                style={{
                  background: 'hsla(220,15%,12%,0.55)',
                  borderColor: 'hsla(174,78%,43%,0.25)',
                  boxShadow: '0 12px 40px -8px hsla(174,78%,43%,0.35), 0 0 0 1px hsla(0,0%,100%,0.04)',
                  padding: '14px 16px',
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex-shrink-0 rounded-xl flex items-center justify-center"
                    style={{
                      width: 38,
                      height: 38,
                      background: 'hsla(174,78%,43%,0.14)',
                    }}
                  >
                    <Icon style={{ color: CARD_ACCENT, width: 18, height: 18 }} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="font-mono text-[10px] tracking-wide"
                        style={{ color: 'hsla(43,28%,95%,0.4)' }}
                      >
                        {card.index}
                      </span>
                      <p className="text-sm font-semibold text-background leading-tight">{card.label}</p>
                    </div>
                    <p className="text-[11px] text-background/50 leading-tight">{card.sublabel}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default HeroFloatingCards;

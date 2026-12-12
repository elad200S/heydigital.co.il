import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORK } from '@/data/lemaWork';

gsap.registerPlugin(ScrollTrigger);

const CARDS = WORK;

const THEMES = [
  { bg: '#7a1c2e', fg: '#ffffff' },
  { bg: '#5b3a29', fg: '#f4e9df' },
  { bg: '#0b0b0b', fg: '#cdf51b' },
  { bg: '#f4f1ea', fg: '#141c4a' },
  { bg: '#0f2a2a', fg: '#9ff5e4' },
  { bg: '#ff6a13', fg: '#141414' },
  { bg: '#bfe0ea', fg: '#0e3350' },
  { bg: '#8a4b12', fg: '#ffffff' },
  { bg: '#e8231d', fg: '#ffffff' },
];

const clamp = gsap.utils.clamp;

// The phone pops out of the card, grows to the centre of the screen, then the site opens.
const openSite = (card: (typeof CARDS)[number], el: HTMLElement, theme: { bg: string }) => {
  if (!card.url) return;
  const go = () => {
    const w = window.open(card.url!, '_blank');
    if (w) w.opener = null;
    else window.location.assign(card.url!);
  };
  const phone = el.querySelector<HTMLImageElement>('.lm-card-phone');
  if (!phone || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { go(); return; }

  const r = phone.getBoundingClientRect();
  const back = document.createElement('div');
  back.style.cssText = `position:fixed;inset:0;z-index:10060;background:${theme.bg};opacity:0;pointer-events:none`;
  const clone = phone.cloneNode() as HTMLImageElement;
  clone.className = '';
  clone.style.cssText = `position:fixed;z-index:10061;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;margin:0;transform:none;pointer-events:none;filter:drop-shadow(0 20px 30px rgba(0,0,0,.35))`;
  document.body.append(back, clone);
  phone.style.visibility = 'hidden';

  const dx = window.innerWidth / 2 - (r.left + r.width / 2);
  const dy = window.innerHeight / 2 - (r.top + r.height / 2);
  const scale = Math.min((window.innerHeight * 0.86) / r.height, (window.innerWidth * 0.8) / r.width);
  const tl = gsap.timeline({
    onComplete: () => {
      go();
      gsap.to([back, clone], { opacity: 0, duration: 0.5, delay: 0.5, onComplete: () => { back.remove(); clone.remove(); phone.style.visibility = ''; } });
    },
  });
  tl.to(back, { opacity: 0.94, duration: 0.45, ease: 'power2.out' }, 0)
    .to(clone, { scale: 1.18, rotation: -5, y: -26, duration: 0.18, ease: 'power2.out' }, 0)
    .to(clone, { x: dx, y: dy, scale, rotation: 0, duration: 0.7, ease: 'back.out(1.25)' }, 0.18)
    .to({}, { duration: 0.25 });
};

const LemaReel = () => {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const stage = stageRef.current!;
    const cards = Array.from(stage.querySelectorAll<HTMLElement>('.lm-card'));
    const last = cards.length - 1;

    // Two layouts blended by scroll: an even stack of strips, then a rolodex
    // where one card stands upright and its neighbours fold away.
    const render = (progress: number) => {
      const vh = stage.clientHeight;
      const cardH = cards[0].offsetHeight;
      const blend = gsap.parseEase('power2.inOut')(clamp(0, 1, progress / 0.18));
      // Linear, so cards glide continuously instead of stopping and jumping.
      const focus = clamp(0, 1, (progress - 0.16) / 0.8) * last;

      cards.forEach((card, i) => {
        const d = i - focus;
        const turn = clamp(-1, 1, d);
        const stackY = (i / last - 0.5) * vh * 0.68 + cardH * 0.32;
        // Cards still to come sit fully below the upright one, so layering never has to swap.
        const focusY = turn * cardH * (d > 0 ? 0.74 : 0.56) + d * vh * 0.028;
        card.dataset.active = blend > 0.9 && Math.abs(d) < 0.5 ? '1' : '';
        gsap.set(card, {
          y: gsap.utils.interpolate(stackY, focusY, blend),
          scale: gsap.utils.interpolate(0.68 + i * 0.052, 1 + clamp(-4, 4, d) * 0.065, blend),
          rotationX: gsap.utils.interpolate(-14, -turn * 60, blend),
          zIndex: i,
        });
      });

    };

    // The tween trails the scroll position slightly, which smooths out wheel steps.
    const state = { progress: 0 };
    const tween = gsap.to(state, {
      progress: 1,
      ease: 'none',
      scrollTrigger: { trigger: trackRef.current, start: 'top top', end: 'bottom bottom', scrub: 1.1, onRefresh: () => render(state.progress) },
      onUpdate: () => render(state.progress),
    });
    render(state.progress);
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section ref={trackRef} id="work" className="lm-reel" aria-label="עבודות נבחרות">
      <div ref={stageRef} className="lm-reel-stage">
        <h1
          className="lm-corner"
          style={{ top: 66, left: '50%', transform: 'translateX(-50%)', width: 'max-content', maxWidth: '92vw', background: 'inherit', textAlign: 'center', fontSize: 'clamp(.95rem, 1.5vw, 1.3rem)', padding: '2px 12px' }}
        >
          בניית אתרים, אוטומציה וסוכני AI לעסקים
        </h1>

        {CARDS.map((card, i) => (
          <article
            key={card.name}
            className="lm-card"
            style={{ background: THEMES[i].bg, color: THEMES[i].fg }}
            role={card.url ? 'link' : undefined}
            tabIndex={card.url ? 0 : undefined}
            aria-label={card.url ? `פתיחת האתר ${card.name}` : undefined}
            onClick={(e) => { if (e.currentTarget.dataset.active) openSite(card, e.currentTarget, THEMES[i]); }}
            onKeyDown={(e) => { if (e.key === 'Enter') openSite(card, e.currentTarget, THEMES[i]); }}
          >
            <div className="lm-card-bar">
              <strong>{card.name}</strong>
              <span dir="ltr">{card.domain ? `${card.domain} ↗` : ''}</span>
            </div>
            <div className="lm-card-body">
              <div className="lm-card-copy">
                <strong>{card.group}</strong>
                <p style={{ fontSize: '.78rem', lineHeight: 1.45 }}>{card.description}</p>
                {card.info.length > 0 && (
                  <ul className="lm-card-info">
                    {card.info.map((line) => <li key={line}>{line}</li>)}
                  </ul>
                )}
              </div>
              {card.image ? (
                <div className="lm-card-media">
                  <img className="lm-card-bg" src={card.image} alt={card.name} decoding="async" />
                  {card.phone && <img className="lm-card-phone" src={card.phone} alt="" decoding="async" />}
                </div>
              ) : <div className="lm-card-empty">תמונה תתווסף בקרוב</div>}
            </div>
          </article>
        ))}

        <div className="lm-corner lm-wrap" style={{ left: 0, bottom: 24 }}>
          <Link to="/solutions" className="lm-btn">↲ כל הפתרונות</Link>
        </div>
      </div>
    </section>
  );
};

export default LemaReel;

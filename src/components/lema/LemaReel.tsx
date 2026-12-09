import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WEBSITE_CASES, CRM_CASES, SOCIAL_CASES } from '@/data/caseStudies';

gsap.registerPlugin(ScrollTrigger);

// Illustrative examples only — not real clients, so no performance figures are shown.
const GROUPS = [
  { label: 'אתרים', items: WEBSITE_CASES },
  { label: 'CRM', items: CRM_CASES },
  { label: 'סושיאל ו-AI', items: SOCIAL_CASES },
];
const CARDS = GROUPS.flatMap((g) => g.items.map((p) => ({ ...p, group: g.label })));

const THEMES = [
  { bg: '#cdb6f5', fg: '#2a1650' },
  { bg: '#ffffff', fg: '#141414' },
  { bg: '#1c1c1c', fg: '#ffffff' },
  { bg: '#f4f1ea', fg: '#141c4a' },
  { bg: '#0f2a2a', fg: '#9ff5e4' },
  { bg: '#ff6a13', fg: '#141414' },
  { bg: '#bfe0ea', fg: '#0e3350' },
  { bg: '#8a4b12', fg: '#ffffff' },
  { bg: '#e8231d', fg: '#ffffff' },
];

const clamp = gsap.utils.clamp;

const LemaReel = () => {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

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
        gsap.set(card, {
          y: gsap.utils.interpolate(stackY, focusY, blend),
          scale: gsap.utils.interpolate(0.68 + i * 0.052, 1 + clamp(-4, 4, d) * 0.065, blend),
          rotationX: gsap.utils.interpolate(-14, -turn * 60, blend),
          zIndex: i,
        });
      });

      stage.classList.toggle('is-light', progress > 0.07);
      setActive(Math.round(focus));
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
    <section ref={trackRef} id="work" className="lm-reel" aria-label="דוגמאות להמחשה">
      <div ref={stageRef} className="lm-reel-stage">
        <h1
          className="lm-corner"
          style={{ top: 66, left: '50%', transform: 'translateX(-50%)', width: 'max-content', maxWidth: '92vw', background: 'inherit', textAlign: 'center', fontSize: 'clamp(.95rem, 1.5vw, 1.3rem)', padding: '2px 12px' }}
        >
          בניית אתרים, אוטומציה וסוכני AI לעסקים
        </h1>

        {CARDS.map((card, i) => (
          <article key={card.name} className="lm-card" style={{ background: THEMES[i].bg, color: THEMES[i].fg }}>
            <div className="lm-card-bar">
              <strong>{card.name}</strong>
              <span>דוגמה להמחשה</span>
            </div>
            <div className="lm-card-body">
              <div className="lm-card-copy">
                <strong>{card.group}</strong>
                <p style={{ fontSize: '.78rem', lineHeight: 1.45 }}>{card.description.split(' — ')[0]}</p>
              </div>
              <img src={card.image} alt="" decoding="async" />
            </div>
          </article>
        ))}

        <div className="lm-corner lm-wrap" style={{ right: 0, top: '50%' }}>
          <div className="lm-small">{String(active + 1).padStart(2, '0')}/{String(CARDS.length).padStart(2, '0')}</div>
          {CARDS[active].group}
        </div>
        <div className="lm-corner lm-wrap hidden md:block" style={{ left: 0, top: '50%' }}>{CARDS.length} דוגמאות</div>
        <div className="lm-corner lm-wrap lm-small hidden md:block" style={{ right: 0, bottom: 84, maxWidth: 200 }}>
          מסודר לפי סוג. הפרויקטים להמחשה בלבד.
        </div>
        <div className="lm-corner lm-wrap" style={{ left: 0, bottom: 24 }}>
          <Link to="/solutions" className="lm-btn">↲ כל הפתרונות</Link>
        </div>
      </div>
    </section>
  );
};

export default LemaReel;

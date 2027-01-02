import { type CSSProperties, type PointerEvent as ReactPointerEvent, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { WORK } from '@/data/lemaWork';
import ReelGhost from './ReelGhost';

const CARDS = WORK;
const RING = CARDS.filter((c) => c.image);

// One look for every card: deep navy with an orange edge.
const NEUTRAL = { bg: '#08181F', fg: '#ffffff' };

// Opening headline, drawn by the words below and by ReelGhost.
const INTRO_LINES = [['בניית', 'אתרים,'], ['אוטומציה'], ['וסוכני', 'AI', 'לעסקים']];

// Opening a site: colour floods out from the phone, the phone lifts, then the camera dives into its screen.
const SHADOW = 'drop-shadow(0 20px 30px rgba(0,0,0,.35))';
const preloaded = new Set<string>();
const preload = (src: string | null) => {
  if (!src || preloaded.has(src)) return;
  preloaded.add(src);
  new Image().src = src;
};

// Cards without a phone: the card picture itself grows to fill the screen.
const growImage = (card: (typeof CARDS)[number], el: HTMLElement, theme: { bg: string }, go: () => void) => {
  const media = el.querySelector<HTMLImageElement>('.lm-card-bg');
  if (!media) { go(); return; }
  const r = media.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  const back = document.createElement('div');
  back.style.cssText = `position:fixed;inset:0;z-index:10060;background:${theme.bg};pointer-events:none;clip-path:circle(0px at ${cx}px ${cy}px)`;
  const clone = media.cloneNode() as HTMLImageElement;
  clone.className = '';
  clone.style.cssText = `position:fixed;z-index:10061;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;object-fit:cover;pointer-events:none;filter:${SHADOW} blur(0px)`;
  document.body.append(back, clone);
  const cleanup = () => { back.remove(); clone.remove(); };
  gsap.timeline({ onComplete: () => { go(); gsap.to([back, clone], { opacity: 0, duration: 0.5, delay: 0.2, onComplete: cleanup }); } })
    .to(back, { clipPath: `circle(${Math.hypot(vw, vh)}px at ${cx}px ${cy}px)`, duration: 0.65, ease: 'power2.inOut' }, 0)
    .to(clone, { scale: 1.06, y: -14, duration: 0.2, ease: 'power2.out' }, 0)
    .to(clone, { x: vw / 2 - cx, y: vh / 2 - cy, scale: Math.max(vw / r.width, vh / r.height), duration: 0.8, ease: 'power3.inOut' }, 0.2)
    // Motion blur at peak speed, and a cloth-like wobble that settles as it lands.
    .to(clone, { filter: `${SHADOW} blur(7px)`, duration: 0.35, ease: 'power1.in' }, 0.3)
    .to(clone, { filter: `${SHADOW} blur(0px)`, duration: 0.35, ease: 'power1.out' }, 0.65)
    .to(clone, { skewX: -7, skewY: 2, duration: 0.3, ease: 'power2.out' }, 0.2)
    .to(clone, { skewX: 0, skewY: 0, duration: 0.6, ease: 'elastic.out(1,.45)' }, 0.5);
};

const openSite = (card: (typeof CARDS)[number], el: HTMLElement, theme: { bg: string }, navigate: (path: string, opts?: { state: { fromReel: boolean } }) => void) => {
  if (!card.url && !card.path) return;
  const go = () => {
    if (card.path) {
      sessionStorage.setItem('lm-reel-scroll', String(window.scrollY));
      navigate(card.path, { state: { fromReel: true } });
      return;
    }
    const w = window.open(card.url!, '_blank');
    if (w) w.opener = null;
    else window.location.assign(card.url!);
  };
  const phone = el.querySelector<HTMLImageElement>('.lm-card-phone');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { go(); return; }
  if (!phone || !card.screen) { growImage(card, el, theme, go); return; }

  // The phone image is 412 wide with a 56px margin around the screen (300 wide).
  const frameH = phone.naturalHeight * (412 / phone.naturalWidth);
  const r = phone.getBoundingClientRect();
  const k = r.width / 412;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;

  const back = document.createElement('div');
  back.style.cssText = `position:fixed;inset:0;z-index:10060;background:${theme.bg};pointer-events:none;clip-path:circle(0px at ${cx}px ${cy}px)`;
  const wrap = document.createElement('div');
  wrap.style.cssText = `position:fixed;z-index:10061;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;pointer-events:none;filter:${SHADOW} blur(0px);transform-origin:50% ${56 * k}px`;
  const frame = phone.cloneNode() as HTMLImageElement;
  frame.className = '';
  frame.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
  const screen = document.createElement('img');
  screen.src = card.screen;
  screen.alt = '';
  screen.style.cssText = `position:absolute;left:${(56 / 412) * 100}%;top:${(56 / frameH) * 100}%;width:${(300 / 412) * 100}%;height:${((frameH - 112) / frameH) * 100}%;object-fit:cover;border-radius:${32 * k}px`;
  wrap.append(frame, screen);
  document.body.append(back, wrap);
  phone.style.visibility = 'hidden';

  const diveScale = vw / (300 * k);
  const tl = gsap.timeline({
    onComplete: () => {
      go();
      // An external site opens in a new tab: play back when the visitor returns. An internal page just replaces this one.
      if (card.path) gsap.to([back, wrap], { opacity: 0, duration: 0.5, delay: 0.2, onComplete: () => { back.remove(); wrap.remove(); } });
      else gsap.delayedCall(0.5, () => tl.timeScale(1.7).reverse());
    },
    onReverseComplete: () => { back.remove(); wrap.remove(); phone.style.visibility = ''; },
  });
  tl.to(back, { clipPath: `circle(${Math.hypot(vw, vh)}px at ${cx}px ${cy}px)`, duration: 0.65, ease: 'power2.inOut' }, 0)
    .to(wrap, { scale: 1.1, rotation: -4, y: -22, duration: 0.22, ease: 'power2.out' }, 0)
    .to(wrap, { x: vw / 2 - cx, y: -(r.top + 56 * k) + vh * 0.04, scale: 1.35, rotation: 0, duration: 0.5, ease: 'power3.inOut' }, 0.22)
    .to(wrap, { y: -(r.top + 56 * k), scale: diveScale, duration: 0.6, ease: 'power3.in' }, 0.74)
    .to(wrap, { filter: `${SHADOW} blur(6px)`, duration: 0.25, ease: 'power1.in' }, 0.8)
    .to(wrap, { filter: `${SHADOW} blur(0px)`, duration: 0.3, ease: 'power1.out' }, 1.04);
};

const LemaReel = () => {
  const navigate = useNavigate();
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const drag = useRef({ id: -1, x: 0, start: 0, moved: false });

  // Shift the CSS rotation without restarting it. Leave taps on individual projects intact.
  const startDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || e.button !== 0) return;
    drag.current.moved = false;
    if (!window.matchMedia('(max-width: 700px)').matches) return;
    const start = parseFloat(getComputedStyle(e.currentTarget).getPropertyValue('--ring-start'));
    drag.current = { id: e.pointerId, x: e.clientX, start, moved: false };
  };
  const moveDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < 7) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      d.moved = true;
    }
    const angle = d.start + 160 * dx / e.currentTarget.clientWidth;
    e.currentTarget.style.setProperty('--swipe-angle', `${angle}deg`);
  };
  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (drag.current.id === e.pointerId) drag.current.id = -1;
  };

  // Letters of the opening headline are pushed away by the pointer and settle back.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const chars = Array.from(stage.querySelectorAll<HTMLElement>('.lm-ch'));
    const move = chars.map((c) => ({
      x: gsap.quickTo(c, 'x', { duration: 0.55, ease: 'power3.out' }),
      y: gsap.quickTo(c, 'y', { duration: 0.55, ease: 'power3.out' }),
    }));
    const RADIUS = 170;
    const PUSH = 34;
    let px = 0;
    let py = 0;
    let inside = false;
    let raf = 0;
    const apply = () => {
      raf = 0;
      chars.forEach((c, i) => {
        // Measure from where the letter rests, so its own push doesn't feed back into the distance.
        const r = c.getBoundingClientRect();
        const cx = r.left + r.width / 2 - Number(gsap.getProperty(c, 'x'));
        const cy = r.top + r.height / 2 - Number(gsap.getProperty(c, 'y'));
        const dx = cx - px;
        const dy = cy - py;
        const d = Math.hypot(dx, dy);
        if (inside && d > 0 && d < RADIUS) {
          const f = (1 - d / RADIUS) ** 2 * PUSH;
          move[i].x((dx / d) * f);
          move[i].y((dy / d) * f);
        } else {
          move[i].x(0);
          move[i].y(0);
        }
      });
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      inside = true;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      inside = false;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    stage.addEventListener('pointermove', onMove, { passive: true });
    stage.addEventListener('pointerleave', onLeave);
    return () => {
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
      gsap.killTweensOf(chars);
      gsap.set(chars, { clearProps: 'x,y' });
    };
  }, []);

  return (
    <section ref={trackRef} id="work" className="lm-reel" aria-label="עבודות נבחרות">
      <div ref={stageRef} className="lm-reel-stage">
        <h1
          className="lm-corner"
          style={{ top: 66, left: '50%', transform: 'translateX(-50%)', opacity: 0, width: 'max-content', maxWidth: '92vw', background: 'inherit', textAlign: 'center', fontSize: 'clamp(.95rem, 1.5vw, 1.3rem)', padding: '2px 12px' }}
        >
          בניית אתרים, אוטומציה וסוכני AI לעסקים
        </h1>

        <div className="lm-aurora" aria-hidden="true"><i /><i /><i /><i /></div>
        <div
          className="lm-ring"
          style={{ '--n': RING.length, '--rk': 0.5 / Math.tan(Math.PI / RING.length) } as CSSProperties}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={(e) => {
            if (drag.current.moved && e.detail > 0) e.stopPropagation();
          }}
        >
          <button
            type="button"
            className="lm-ring-toggle"
            aria-label="השהיית סיבוב הפרויקטים"
            aria-pressed={paused}
            onClick={() => setPaused((value) => !value)}
          />
          <div className="lm-ring-track">
            {RING.map((card, i) => (
              <article
                key={card.name}
                className="lm-ring-card"
                style={{ '--i': i } as CSSProperties}
                role={card.url || card.path ? 'link' : undefined}
                tabIndex={card.url || card.path ? 0 : undefined}
                aria-label={card.url || card.path ? `פתיחת ${card.name}` : card.name}
                onClick={(e) => openSite(card, e.currentTarget, NEUTRAL, navigate)}
                onKeyDown={(e) => { if (e.key === 'Enter') openSite(card, e.currentTarget, NEUTRAL, navigate); }}
              >
                <img className="lm-card-bg" src={card.image as string} alt={card.name} draggable={false} decoding="async" loading={i < 3 ? 'eager' : 'lazy'} />
                <span className="lm-ring-name">{card.name}</span>
              </article>
            ))}
          </div>
        </div>

        <ReelGhost />

        <div className="lm-intro" aria-hidden="true">
          {INTRO_LINES.map((line, li) => (
            <div key={line.join(' ')} className={li === INTRO_LINES.length - 1 ? 'lm-intro-line lm-intro-accent' : 'lm-intro-line'}>
              {line.map((word) => (
                <span key={word} className="lm-intro-word" style={/[A-Za-z]/.test(word) ? { direction: 'ltr' } : undefined}>
                  {Array.from(word).map((ch, i) => (
                    <span key={i} className="lm-ch" style={{ animationDelay: `-${((i * 7 + word.length * 3) % 10) / 14}s` }}>{ch}</span>
                  ))}
                </span>
              ))}
            </div>
          ))}
        </div>

        <div className="lm-corner lm-wrap" style={{ left: 0, bottom: 24 }}>
          <Link to="/solutions" className="lm-btn">
            <span><span className="lm-return" aria-hidden="true">↲ </span>כל הפתרונות</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LemaReel;

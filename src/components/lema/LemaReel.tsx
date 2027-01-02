import { type CSSProperties, useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORK } from '@/data/lemaWork';
import ReelGhost from './ReelGhost';

gsap.registerPlugin(ScrollTrigger);

const CARDS = WORK;

// One look for every card: deep navy with an orange edge.
const NEUTRAL = { bg: '#08181F', fg: '#ffffff' };
const THEMES = Array.from({ length: 9 }, () => NEUTRAL);

const clamp = gsap.utils.clamp;

// Opening headline: its words drift apart, then fly past the camera as the visitor starts to scroll.
const INTRO_LINES = [['בניית', 'אתרים,'], ['אוטומציה'], ['וסוכני', 'AI', 'לעסקים']];
/** Share of the reel's scroll used by the opening headline. */
const INTRO_END = 0.13;
/** The cards start to fold into the rolodex a little before the headline has fully gone. */
const CARDS_START = 0.02;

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

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const stage = stageRef.current!;
    const cards = Array.from(stage.querySelectorAll<HTMLElement>('.lm-card'));
    const last = cards.length - 1;
    const copy = cards.map(card => card.querySelector<HTMLElement>('.lm-card-copy')!);
    const words = Array.from(stage.querySelectorAll<HTMLElement>('.lm-intro-word'));
    const hint = stage.querySelector<HTMLElement>('.lm-intro-hint');
    const title = stage.querySelector<HTMLElement>('h1');
    // Each word's offset from the middle of the screen decides which way it flies.
    let base: { dx: number; dy: number }[] = [];
    let vh: number;
    let cardH: number;
    let cardWs: number[] = [];
    const measure = () => {
      vh = stage.clientHeight;
      cardH = cards[0].offsetHeight;
      cardWs = cards.map((c) => c.offsetWidth);
      gsap.set(words, { clearProps: 'transform,opacity' });
      const sr = stage.getBoundingClientRect();
      base = words.map((w) => {
        const r = w.getBoundingClientRect();
        return { dx: r.left + r.width / 2 - (sr.left + sr.width / 2), dy: r.top + r.height / 2 - (sr.top + sr.height / 2) };
      });
    };
    measure();

    // Two layouts blended by scroll: an even stack of strips, then a rolodex
    // where one card stands upright and its neighbours fold away.
    const render = (progress: number) => {
      const cp = clamp(0, 1, (progress - CARDS_START) / (1 - CARDS_START));
      const t = clamp(0, 1, progress / INTRO_END);
      // The headline holds still for a moment so it can be read, then flies.
      const fly = gsap.parseEase('power2.in')(clamp(0, 1, (t - 0.15) / 0.85));
      const vw = stage.clientWidth;
      const easeOut = gsap.parseEase('expo.out');
      words.forEach((w, i) => {
        const b = base[i];
        gsap.set(w, {
          x: b.dx * fly * 2.6,
          y: b.dy * fly * 2.6,
          scale: 1 + fly * fly * 9,
          opacity: 1 - clamp(0, 1, (t - 0.55) / 0.4),
        });
      });
      if (hint) hint.style.opacity = String(1 - clamp(0, 1, t / 0.3));
      if (title) title.style.opacity = String(clamp(0, 1, (t - 0.7) / 0.3));
      // One step per card, and one extra step so the last card parks as well.
      const position = clamp(0, 1, (cp - 0.12) / 0.8) * (last + 1);

      cards.forEach((card, i) => {
        // Each card has its own turn: it rises into view, is shown for a breath in the middle,
        // and carries straight on to its place at the side (the first three on the right, the last three
        // on the left). The next card only begins when it has landed.
        const q = clamp(0, 1, position - i);
        const exitDir = i < 3 ? 1 : -1;
        const cardW = cardWs[i];
        const slot = exitDir === 1 ? i : i - (cards.length - 3);
        const PARK = vw < 700 ? 0.36 : 0.3;
        const miniW = cardW * PARK;
        const miniH = cardH * PARK;
        const parkX = exitDir * (vw / 2 - 10 - miniW / 2);
        const parkY = -vh / 2 + 88 + miniH / 2 + Math.max(0, slot) * (miniH * 0.56);
        const mix = gsap.utils.interpolate;
        const out = gsap.parseEase('power2.out');
        const inOut = gsap.parseEase('power2.inOut');
        const SHOW = 0.42; // the share of the turn spent rising into view
        const a = out(clamp(0, 1, q / SHOW)); // rising
        const b = inOut(clamp(0, 1, (q - SHOW) / (1 - SHOW))); // carrying to the side
        card.dataset.parked = q >= 0.999 ? '1' : '';
        card.dataset.active = '';
        gsap.set(copy[i], { yPercent: 0, opacity: 1 });
        gsap.set(card, {
          x: mix(0, parkX, b),
          y: mix(mix(vh * 0.85, 0, a), parkY, b),
          z: 0,
          scale: mix(mix(0.82, 1.04, a), PARK, b),
          rotation: mix(mix(i % 2 ? 4 : -4, 0, a), 0, b),
          rotationX: mix(mix(-18, 0, a), 0, b),
          rotationY: 0,
          opacity: clamp(0, 1, q / 0.12),
          zIndex: q > 0 ? 40 + i : i,
        });
      });

    };

    // The tween trails the scroll position slightly, which smooths out wheel steps.
    const state = { progress: 0 };
    const tween = gsap.to(state, {
      progress: 1,
      ease: 'none',
      scrollTrigger: { trigger: trackRef.current, start: 'top top', end: 'bottom bottom', scrub: 1.1, onRefresh: () => { measure(); render(state.progress); } },
      onUpdate: () => render(state.progress),
    });
    render(state.progress);

    // One card per scroll: when scrolling stops, glide to the card the visitor was heading for —
    // never more than one card away from where the gesture began.
    const st = tween.scrollTrigger!;
    const cardPoint = (k: number) => CARDS_START + (0.12 + (0.8 * k) / (last + 1)) * (1 - CARDS_START);
    const yOf = (p: number) => st.start + p * (st.end - st.start);
    const rawIndex = (y: number) => {
      const p = (y - st.start) / (st.end - st.start);
      const cp = (p - CARDS_START) / (1 - CARDS_START);
      return ((cp - 0.12) / 0.8) * (last + 1);
    };
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    let idleTimer = 0;
    let gestureStart: number | null = null;
    let snapping = false;
    const settle = () => {
      const y = window.scrollY;
      const startY = gestureStart ?? y;
      gestureStart = null;
      const raw = rawIndex(y);
      const startRaw = rawIndex(startY);
      // Only inside the card section: from just before the first card to the last one.
      if (raw < -0.45 || raw > last + 1.04) return;
      const moved = y - startY;
      const startIdx = Math.round(clamp(0, last + 1, startRaw));
      let target: number;
      if (Math.abs(moved) < 12) target = Math.round(clamp(0, last + 1, raw));
      else {
        const wanted = moved > 0 ? Math.ceil(raw - 0.06) : Math.floor(raw + 0.06);
        target = clamp(startIdx - 1, startIdx + 1, wanted);
      }
      if (target < 0 || target > last + 1) return;
      const ty = yOf(cardPoint(target));
      if (Math.abs(ty - y) < 3) return;
      snapping = true;
      if (lenis) lenis.scrollTo(ty, { duration: 1.7, easing: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), lock: true, onComplete: () => { snapping = false; } });
      else window.scrollTo({ top: ty, behavior: 'smooth' });
      window.setTimeout(() => { snapping = false; }, 2000);
    };
    const onScroll = () => {
      if (snapping) return;
      if (gestureStart === null) gestureStart = window.scrollY;
      window.clearTimeout(idleTimer);
      // While a finger is on the screen never snap (it would fight the finger); wait for it to lift.
      if (!touching) idleTimer = window.setTimeout(settle, 140);
    };
    let touching = false;
    const onTouchStart = () => { touching = true; window.clearTimeout(idleTimer); };
    const onTouchEnd = () => {
      touching = false;
      window.clearTimeout(idleTimer);
      if (!snapping) idleTimer = window.setTimeout(settle, 160);
    };
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.clearTimeout(idleTimer);
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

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
          style={{ top: 66, left: '50%', transform: 'translateX(-50%)', width: 'max-content', maxWidth: '92vw', background: 'inherit', textAlign: 'center', fontSize: 'clamp(.95rem, 1.5vw, 1.3rem)', padding: '2px 12px' }}
        >
          בניית אתרים, אוטומציה וסוכני AI לעסקים
        </h1>

        <div className="lm-aurora" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="lm-glass" aria-hidden="true" />
        <ReelGhost />

        <div className="lm-intro" aria-hidden="true">
          {INTRO_LINES.map((line, li) => (
            <div key={line.join(' ')} className={li === INTRO_LINES.length - 1 ? 'lm-intro-line lm-intro-accent' : 'lm-intro-line'}>
              {line.map((word) => (
                <span key={word} className="lm-intro-word">
                  {Array.from(word).map((ch, i) => (
                    <span key={i} className="lm-ch" style={{ animationDelay: `-${((i * 7 + word.length * 3) % 10) / 14}s` }}>{ch}</span>
                  ))}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="lm-intro-hint" aria-hidden="true">גללו ↓</div>

        {CARDS.map((card, i) => (
          <article
            key={card.name}
            className="lm-card"
            style={{ '--card-color': THEMES[i].bg, color: THEMES[i].fg } as CSSProperties}
            role={card.url || card.path ? 'link' : undefined}
            tabIndex={card.url || card.path ? 0 : undefined}
            aria-label={card.url || card.path ? `פתיחת ${card.name}` : undefined}
            onPointerEnter={() => preload(card.screen)}
            onClick={(e) => { if (e.currentTarget.dataset.active || e.currentTarget.dataset.parked) openSite(card, e.currentTarget, THEMES[i], navigate); }}
            onKeyDown={(e) => { if (e.key === 'Enter') openSite(card, e.currentTarget, THEMES[i], navigate); }}
          >
            <div className="lm-card-bar">
              <strong>{(card.url || card.path) && <i className="lm-arrow" aria-hidden="true">←</i>}{card.name}</strong>
              <span dir="ltr" className="inline-flex items-center gap-1">
                {card.domain}
                {card.domain && <ArrowUpRight size="1em" aria-hidden="true" />}
              </span>
            </div>
            <div className="lm-card-body">
              <div className="lm-card-copy">
                <strong>{card.group}</strong>
                <p style={{ fontSize: '.78rem', lineHeight: 1.45 }}>{card.description}</p>
                {card.location && <p className="lm-card-loc">{card.location}</p>}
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

import { useEffect, useRef } from 'react';
import { prefersReducedMotion, runParticles, sampleTargets } from '@/lib/particles';

/** On load the hero headline gathers itself from particles, then the real text takes over. */
const ParticleHeadline = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const stage = canvas?.parentElement;
    const intro = stage?.querySelector<HTMLElement>('.lm-intro');
    if (!canvas || !stage || !intro || prefersReducedMotion()) return;

    let cancelled = false;
    let run: ReturnType<typeof runParticles> | null = null;
    let raf = 0;
    const started = performance.now();
    intro.style.opacity = '0';
    const reveal = () => {
      intro.style.transition = 'opacity .35s ease-out';
      intro.style.opacity = '1';
      canvas.style.opacity = '0';
      window.setTimeout(() => { intro.style.transition = ''; intro.style.opacity = ''; }, 450);
    };

    const go = () => {
      if (cancelled) return;
      // Wait for the logo intro (if any) to lift; give up waiting after 4s.
      const ready = document.querySelector('[data-app-ready="true"]');
      if (!ready && performance.now() - started < 4000) { raf = requestAnimationFrame(go); return; }
      const sr = stage.getBoundingClientRect();
      const w = Math.round(sr.width), h = Math.round(sr.height);
      const words = Array.from(stage.querySelectorAll<HTMLElement>('.lm-intro-word'));
      if (!w || !h || !words.length) { reveal(); return; }
      const targets = sampleTargets(
        w, h, w < 600 ? 3 : 4,
        (ctx) => {
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.direction = 'rtl';
          for (const el of words) {
            const r = el.getBoundingClientRect();
            const cs = getComputedStyle(el);
            ctx.font = `${cs.fontWeight} ${cs.fontSize} Heebo, sans-serif`;
            ctx.fillStyle = cs.color;
            ctx.fillText(el.textContent || '', r.left - sr.left + r.width / 2, r.top - sr.top + r.height / 2 + parseFloat(cs.fontSize) * 0.04);
          }
        },
        (r, g, b, a) => (a > 140 ? `rgb(${r},${g},${b})` : null),
      );
      if (!targets.length) { reveal(); return; }
      canvas.style.opacity = '1';
      run = runParticles(canvas, w, h, targets, 1300);
      run.done.then(() => { if (!cancelled) reveal(); });
    };

    // Fonts must be in before the text is measured and drawn.
    (document.fonts?.ready ?? Promise.resolve()).then(() => { raf = requestAnimationFrame(go); });
    // Never leave the headline hidden.
    const safety = window.setTimeout(() => { if (!cancelled) reveal(); }, 6500);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(safety);
      run?.stop();
      intro.style.transition = '';
      intro.style.opacity = '';
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 125, pointerEvents: 'none', opacity: 0, transition: 'opacity .3s ease-out' }}
    />
  );
};

export default ParticleHeadline;

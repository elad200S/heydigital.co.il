// Buttons, chips and cards lean toward the pointer like a magnet while it is over them (mouse only).
const SELECTOR = '.lm-btn, .cta-gradient, .btn-outline, .lm-chip, .lm-service, .lm-cta-round, .lm-footer a, button[type="submit"]';

export const startMagnet = () => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
  let current: HTMLElement | null = null;
  let raf = 0;
  let px = 0;
  let py = 0;

  const release = (el: HTMLElement | null) => {
    if (!el) return;
    el.style.translate = '';
    window.setTimeout(() => { if (el !== current) el.style.transition = el.dataset.mgT ?? ''; }, 450);
  };
  const apply = () => {
    raf = 0;
    if (!current) return;
    const r = current.getBoundingClientRect();
    const big = r.width > 260;
    const pull = big ? 0.05 : 0.22;
    const max = big ? 8 : 12;
    const dx = Math.max(-max, Math.min(max, (px - (r.left + r.width / 2)) * pull));
    const dy = Math.max(-max, Math.min(max, (py - (r.top + r.height / 2)) * pull));
    current.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    px = e.clientX;
    py = e.clientY;
    const el = (e.target as Element | null)?.closest?.(SELECTOR) as HTMLElement | null;
    if (el !== current) {
      release(current);
      current = el;
      if (el) {
        if (el.dataset.mgT === undefined) el.dataset.mgT = el.style.transition;
        el.style.transition = `${el.dataset.mgT ? `${el.dataset.mgT}, ` : ''}translate .35s cubic-bezier(.22,1,.36,1)`;
      }
    }
    if (current && !raf) raf = requestAnimationFrame(apply);
  };
  const onLeave = () => { release(current); current = null; };
  window.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerleave', onLeave);
  return () => {
    window.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerleave', onLeave);
    if (raf) cancelAnimationFrame(raf);
    release(current);
  };
};

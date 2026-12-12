import './inkCanvas.css';
import { useEffect, useRef } from 'react';
import { mk, makeOil } from './oil';

// A thick wet stroke of colour follows the pointer through the rest of the page and dries away.
// The hero has its own version (ReelGhost), so this stays quiet while the pointer is over it.
const LemaInk = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const brush = mk(1, 1);
    const comp = mk(1, 1);
    const oil = makeOil(560, 350, true);
    let dpr = 1;
    let W = 0;
    let H = 0;
    let raf = 0;
    let quiet = 999;
    let last: { x: number; y: number } | null = null;
    const queue: { x0: number; y0: number; x1: number; y1: number; speed: number }[] = [];

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = Math.round(window.innerWidth * dpr);
      H = Math.round(window.innerHeight * dpr);
      [canvas, brush, comp].forEach((c) => { c.width = W; c.height = H; });
    };
    size();

    const frame = (now: number) => {
      const b = brush.getContext('2d')!;
      b.globalCompositeOperation = 'destination-out';
      b.fillStyle = 'rgba(0,0,0,.03)';
      b.fillRect(0, 0, W, H);
      b.globalCompositeOperation = 'source-over';
      b.lineCap = 'round';
      b.strokeStyle = '#fff';
      b.shadowColor = '#fff';
      while (queue.length) {
        const s = queue.shift()!;
        b.lineWidth = Math.min(1.7, 0.9 + s.speed / 70) * 90 * dpr;
        b.shadowBlur = 22 * dpr;
        b.beginPath();
        b.moveTo(s.x0, s.y0);
        b.lineTo(s.x1, s.y1);
        b.stroke();
        quiet = 0;
      }
      quiet++;
      ctx.clearRect(0, 0, W, H);
      if (quiet < 120) {
        const c = comp.getContext('2d')!;
        c.globalCompositeOperation = 'source-over';
        c.clearRect(0, 0, W, H);
        // The colour field slides slowly so the dye keeps moving inside the stroke.
        c.drawImage(oil, -((now / 60) % (W * 0.25)) - W * 0.05, -H * 0.1, W * 1.4, H * 1.4);
        c.globalCompositeOperation = 'destination-in';
        c.drawImage(brush, 0, 0);
        ctx.drawImage(comp, 0, 0);
      }
      raf = quiet < 120 ? requestAnimationFrame(frame) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if ((e.target as Element | null)?.closest?.('.lm-reel')) { last = null; return; }
      const x = e.clientX * dpr;
      const y = e.clientY * dpr;
      if (last) {
        const speed = Math.hypot(x - last.x, y - last.y) / dpr;
        if (speed > 0.5) queue.push({ x0: last.x, y0: last.y, x1: x, y1: y, speed });
      }
      last = { x, y };
      quiet = 0;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', size);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', size);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} className="lm-ink" aria-hidden="true" />;
};

export default LemaInk;

import { useEffect, useRef } from 'react';
import { mk, makeOil } from './oil';

const LINES = ['אתרים', 'אוטומציה', 'סוכני AI'];

// Huge outlined words sit behind the cards. Dragging the pointer wipes a wet stroke across them:
// the stroke fills the letters with iridescent colour, then dries away.
const ReelGhost = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const stage = canvas.closest<HTMLElement>('.lm-reel-stage')!;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const ctx = canvas.getContext('2d')!;
    const comp = mk(1, 1);
    const brush = mk(1, 1);
    const outline = mk(1, 1);
    const textMask = mk(1, 1);
    const edge = mk(1, 1);
    const haze = mk(1, 1);
    const rim = mk(1, 1);
    const oil = makeOil(560, 350);
    let dpr = 1;
    let W = 0;
    let H = 0;
    let raf = 0;
    let quiet = 999;
    let last: { x: number; y: number } | null = null;
    const queue: { x0: number; y0: number; x1: number; y1: number; speed: number }[] = [];
    let disposed = false;

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = Math.round(stage.clientWidth * dpr);
      H = Math.round(stage.clientHeight * dpr);
      if (!W || !H) return;
      [canvas, comp, brush, outline, textMask, edge, haze, rim].forEach((c) => { c.width = W; c.height = H; });
      // Size by height, but never wider than the screen (phones are tall and narrow).
      const probe = outline.getContext('2d')!;
      probe.font = '400 100px "Rubik Marker Hatch", Heebo, sans-serif';
      const widths = LINES.map((l) => probe.measureText(l).width || 1);
      const portrait = W < H * 0.9;
      const dSize = Math.min(H * 0.29, (W * 0.92 / Math.max(...widths)) * 100);
      const dLh = dSize * 0.86;
      const dTop = (H - dLh * LINES.length) / 2;
      // Phones: every word is stretched to the full width and the three words share the full height.
      const layout = LINES.map((l, i) => portrait
        ? { l, size: Math.min((W * 0.94 / widths[i]) * 100, (H / LINES.length) * 1.05), y: (i + 0.5) * (H / LINES.length) }
        : { l, size: dSize, y: dTop + (i + 0.5) * dLh });
      const draw = (c: HTMLCanvasElement, mode: 'outline' | 'fill' | 'edge') => {
        const x = c.getContext('2d')!;
        x.direction = 'rtl';
        x.textAlign = 'center';
        x.textBaseline = 'middle';
        if (mode === 'outline') {
          const g = x.createLinearGradient(0, 0, W, 0);
          g.addColorStop(0, 'rgba(120,160,255,.17)');
          g.addColorStop(1, 'rgba(255,150,120,.17)');
          x.strokeStyle = g;
          x.lineWidth = 1.5 * dpr;
        }
        if (mode === 'edge') {
          // A thin, bright edge that splits into colours, like light through glass.
          const g = x.createLinearGradient(0, 0, W, H);
          ['#7ff3ff', '#ffffff', '#ffe27a', '#ff4b3a', '#3b4bff', '#7ff3ff'].forEach((col, i, arr) => g.addColorStop(i / (arr.length - 1), col));
          x.strokeStyle = g;
          x.lineWidth = 2.6 * dpr;
        }
        if (mode === 'fill') x.fillStyle = '#fff';
        layout.forEach(({ l, size, y }) => {
          x.font = `400 ${size}px "Rubik Marker Hatch", Heebo, sans-serif`;
          (x as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${-0.01 * size}px`;
          if (mode === 'fill') x.fillText(l, W / 2, y);
          else x.strokeText(l, W / 2, y);
        });
      };
      draw(outline, 'outline');
      draw(textMask, 'fill');
      draw(edge, 'edge');
      render(performance.now());
    };

    const render = (now: number) => {
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(outline, 0, 0);
      if (quiet >= 170) return;
      // The colour field drifts slowly, so the dye keeps flowing after the pointer has passed.
      const k = 1.4;
      const ox = -((now / 70) % (W * 0.25)) - W * 0.05;
      const oy = -H * 0.1 + Math.sin(now / 2600) * H * 0.04;
      const layer = (target: HTMLCanvasElement, mask: HTMLCanvasElement | null, useOil: boolean) => {
        const c = target.getContext('2d')!;
        c.globalCompositeOperation = 'source-over';
        c.clearRect(0, 0, W, H);
        c.drawImage(useOil ? oil : edge, useOil ? ox : 0, useOil ? oy : 0, useOil ? W * k : W, useOil ? H * k : H);
        c.globalCompositeOperation = 'destination-in';
        if (mask) c.drawImage(mask, 0, 0);
        c.drawImage(brush, 0, 0);
      };
      // 1. a faint haze of the same dye on the dark background
      layer(haze, null, true);
      ctx.globalAlpha = 0.12;
      ctx.drawImage(haze, 0, 0);
      ctx.globalAlpha = 1;
      // 2. the dye inside the letters
      layer(comp, textMask, true);
      ctx.drawImage(comp, 0, 0);
      // 3. bright coloured edges on the letters the stroke has touched
      layer(rim, null, false);
      ctx.drawImage(rim, 0, 0);
    };

    const frame = (now: number) => {
      const b = brush.getContext('2d')!;
      // Drying: the wet stroke fades a little every frame.
      b.globalCompositeOperation = 'destination-out';
      b.fillStyle = 'rgba(0,0,0,.018)';
      b.fillRect(0, 0, W, H);
      b.globalCompositeOperation = 'source-over';
      b.lineCap = 'round';
      b.strokeStyle = '#fff';
      b.shadowColor = '#fff';
      while (queue.length) {
        const s = queue.shift()!;
        b.lineWidth = Math.min(1.9, 1 + s.speed / 60) * 120 * dpr;
        b.shadowBlur = 48 * dpr;
        b.beginPath();
        b.moveTo(s.x0, s.y0);
        b.lineTo(s.x1, s.y1);
        b.stroke();
        quiet = 0;
      }
      quiet++;
      render(now);
      raf = quiet < 160 && !disposed ? requestAnimationFrame(frame) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) * dpr;
      const y = (e.clientY - r.top) * dpr;
      if (last) {
        const speed = Math.hypot(x - last.x, y - last.y) / dpr;
        if (speed > 0.5) queue.push({ x0: last.x, y0: last.y, x1: x, y1: y, speed });
      }
      last = { x, y };
      quiet = 0;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onLeave = () => { last = null; };

    build();
    Promise.all([document.fonts?.load('400 100px "Rubik Marker Hatch"', 'אוטומציה'), document.fonts?.ready]).then(() => { if (!disposed) build(); });
    const ro = new ResizeObserver(build);
    ro.observe(stage);
    if (fine) {
      stage.addEventListener('pointermove', onMove, { passive: true });
      stage.addEventListener('pointerleave', onLeave);
    }
    return () => {
      disposed = true;
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="lm-ghost" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
};

export default ReelGhost;

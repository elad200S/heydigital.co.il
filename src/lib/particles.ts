/** Particles that sweep in from the left and settle into a shape (the brand's "particle trail" motion). */
export interface Target { x: number; y: number; c: string }

interface Particle { tx: number; ty: number; sx: number; sy: number; c: string; delay: number; dur: number; size: number }

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** Collects the lit pixels of whatever `draw` paints on a w×h canvas. */
export function sampleTargets(
  w: number, h: number, step: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
  pick: (r: number, g: number, b: number, a: number) => string | null,
): Target[] {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  if (!ctx) return [];
  draw(ctx);
  const data = ctx.getImageData(0, 0, w, h).data;
  const out: Target[] = [];
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const i = (y * w + x) * 4;
      const col = pick(data[i], data[i + 1], data[i + 2], data[i + 3]);
      if (col) out.push({ x: x + (Math.random() - .5) * step, y: y + (Math.random() - .5) * step, c: col });
    }
  }
  return out;
}

/**
 * Runs the sweep-in on `canvas` (CSS size w×h). Resolves when every particle has landed.
 * `stop()` cancels and clears.
 */
export function runParticles(canvas: HTMLCanvasElement, w: number, h: number, targets: Target[], duration = 1200) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d')!;
  ctx.scale(dpr, dpr);
  const spread = Math.max(w * 0.45, 260);
  const spanX = Math.max(...targets.map(t => t.x), 1);
  const particles: Particle[] = targets.map((t) => ({
    tx: t.x, ty: t.y, c: t.c,
    // trail starts to the left of the target and a little off-axis
    sx: t.x - spread * (0.35 + Math.random() * 0.65),
    sy: t.y + (Math.random() - .5) * h * 0.18,
    // the leading edge (left side of the shape) lands first, like a sweep
    delay: (t.x / spanX) * duration * 0.35 + Math.random() * duration * 0.15,
    dur: duration * (0.4 + Math.random() * 0.15),
    size: 1.2 + Math.random() * 1.1,
  }));
  let raf = 0;
  let stopped = false;
  const start = performance.now();
  const done = new Promise<void>((resolve) => {
    const frame = (now: number) => {
      if (stopped) return resolve();
      const el = now - start;
      ctx.clearRect(0, 0, w, h);
      let landed = 0;
      for (const p of particles) {
        const t = Math.min(1, Math.max(0, (el - p.delay) / p.dur));
        if (t >= 1) landed++;
        const e = easeOut(t);
        const x = p.sx + (p.tx - p.sx) * e;
        const y = p.sy + (p.ty - p.sy) * e;
        ctx.globalAlpha = Math.min(1, t * 3) * (0.55 + 0.45 * e);
        ctx.fillStyle = p.c;
        ctx.fillRect(x, y, p.size, p.size);
      }
      ctx.globalAlpha = 1;
      if (landed === particles.length) return resolve();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  });
  return {
    done,
    stop: () => { stopped = true; cancelAnimationFrame(raf); ctx.clearRect(0, 0, w, h); },
  };
}

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

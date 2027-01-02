import { useEffect, useRef } from 'react';
import { mk, makeOil } from './oil';

const LINES = ['אתרים', 'מערכות', 'וסושיאל'];

// Phones use a lightly filled foreground headline. A fine pointer also paints a fading ink trail.
const ReelGhost = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const stage = canvas.closest<HTMLElement>('.lm-reel-stage')!;
    const mobile = window.matchMedia('(max-width: 700px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = !reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const ctx = canvas.getContext('2d')!;
    const comp = mk(1, 1);
    const brush = mk(1, 1);
    const outline = mk(1, 1);
    const textMask = mk(1, 1);
    const edge = mk(1, 1);
    const haze = mk(1, 1);
    const rim = mk(1, 1);
    const oil = fine ? makeOil(560, 350, true) : null;
    let dpr = 1;
    let W = 0;
    let H = 0;
    let raf = 0;
    let quiet = 999;
    let last: { x: number; y: number } | null = null;
    const queue: { x0: number; y0: number; x1: number; y1: number; speed: number }[] = [];
    let disposed = false;

    const build = () => {
      if (reduce && !mobile.matches) return;
      const phone = mobile.matches;
      dpr = Math.min(window.devicePixelRatio || 1, phone && !fine ? 3 : 1.5);
      W = Math.round(stage.clientWidth * dpr);
      H = Math.round(stage.clientHeight * dpr);
      if (!W || !H) return;
      const surfaces = [canvas, outline, textMask];
      if (fine) surfaces.push(comp, brush, edge, haze, rim);
      surfaces.forEach((c) => { c.width = W; c.height = H; });
      // Letters are placed by their real ink, one by one, so the gap between neighbours is the same
      // everywhere (not just between their boxes), and so are the gaps between the lines.
      const GAP = 6.5; // at a 100px font size
      const PW = 240, PH = 300, PX = 70, PB = 200; // probe canvas and where the glyph is drawn
      const pc = mk(PW, PH);
      const px = pc.getContext('2d', { willReadFrequently: true })!;
      const profile = (ch: string) => {
        px.clearRect(0, 0, PW, PH);
        px.font = '900 100px Heebo, sans-serif';
        px.direction = 'ltr';
        px.textAlign = 'left';
        px.textBaseline = 'alphabetic';
        px.fillStyle = '#000';
        px.fillText(ch, PX, PB);
        const d = px.getImageData(0, 0, PW, PH).data;
        const min: number[] = []; const max: number[] = [];
        let iMin = 1e9; let iMax = -1e9; let top = 1e9; let bottom = -1e9;
        for (let y = 0; y < PH; y++) {
          let lo = -1; let hi = -1;
          for (let xx = 0; xx < PW; xx++) { if (d[(y * PW + xx) * 4 + 3] > 40) { if (lo < 0) lo = xx; hi = xx; } }
          min[y] = lo < 0 ? NaN : lo - PX; max[y] = hi < 0 ? NaN : hi - PX;
          if (lo >= 0) { iMin = Math.min(iMin, lo - PX); iMax = Math.max(iMax, hi - PX); top = Math.min(top, y - PB); bottom = Math.max(bottom, y - PB); }
        }
        return { ch, min, max, iMin, iMax, top, bottom };
      };
      const shapeOf = (l: string) => {
        const gl = Array.from(l).map(profile);
        const xs: number[] = [0]; // draw x of each glyph; the first letter is the rightmost
        for (let k = 1; k < gl.length; k++) {
          const A = gl[k - 1]; const B = gl[k];
          let bx = xs[k - 1] + A.iMin - GAP - B.iMax;
          let tight = Infinity;
          for (let y = 0; y < PH; y++) if (!Number.isNaN(A.min[y]) && !Number.isNaN(B.max[y])) tight = Math.min(tight, xs[k - 1] + A.min[y] - GAP - B.max[y]);
          if (tight !== Infinity) bx = Math.min(bx, tight);
          xs.push(bx);
        }
        let right = -1e9; let left = 1e9; let top = 1e9; let bottom = -1e9;
        gl.forEach((g, k) => { right = Math.max(right, xs[k] + g.iMax); left = Math.min(left, xs[k] + g.iMin); top = Math.min(top, g.top); bottom = Math.max(bottom, g.bottom); });
        return { glyphs: gl.map((g, k) => ({ ch: g.ch, x: xs[k] })), w: right - left, cx: (right + left) / 2, top, bottom, h: bottom - top };
      };
      const shapes = LINES.map(shapeOf);
      const portrait = W < H * 0.9;
      const LINE_GAP = 10 * dpr; // exactly 10px between the headline lines
      const sumH = shapes.reduce((a, sh) => a + sh.h, 0) + GAP * (shapes.length - 1);
      // One size for all lines on wide screens; on phones each word fills the width.
      const sizes = portrait
        ? shapes.map((sh) => (W * (phone ? 0.935 : 0.94) / sh.w) * 100)
        : shapes.map(() => Math.min((W * 0.92 / Math.max(...shapes.map((sh) => sh.w))) * 100, (H * 0.66 / sumH) * 100));
      const total = shapes.reduce((a, sh, i) => a + sh.h * sizes[i] / 100, 0) + LINE_GAP * (shapes.length - 1);
      const fit = portrait ? Math.min(1, (H * 0.9) / total) : 1;
      let cursorY = (H - total * fit) / 2;
      const layout = LINES.map((l, i) => {
        const size = sizes[i] * fit;
        const sh = shapes[i];
        const baseline = cursorY - sh.top * size / 100;
        cursorY += sh.h * size / 100 + LINE_GAP;
        return { l, size, baseline, ox: W / 2 - sh.cx * size / 100, glyphs: sh.glyphs };
      });
      const draw = (c: HTMLCanvasElement, mode: 'outline' | 'fill' | 'edge') => {
        const x = c.getContext('2d')!;
        if (mode === 'outline') {
          // A thin line whose colour follows the letter's place: turquoise on one side, orange on the other.
          const g = x.createLinearGradient(W * 0.14, 0, W * 0.86, 0);
          g.addColorStop(0, '#00B5B2');
          g.addColorStop(0.4, '#00B5B2');
          g.addColorStop(0.6, '#FF5A1F');
          g.addColorStop(1, '#FF5A1F');
          x.strokeStyle = g;
          x.lineWidth = (phone ? 1.72 : 2.6) * dpr;
        }
        if (mode === 'edge') {
          // A thin, bright edge that splits into colours, like light through glass.
          const g = x.createLinearGradient(0, 0, W, H);
          ['#B9FFFA', '#ffffff', '#00EDEB', '#FF5A1F', '#FF5A1F', '#FFD9C7'].forEach((col, i, arr) => g.addColorStop(i / (arr.length - 1), col));
          x.strokeStyle = g;
          x.lineWidth = 2.6 * dpr;
        }
        if (mode === 'fill') x.fillStyle = '#fff';
        const place = (fn: (ch: string, cx: number, y: number) => void) => layout.forEach(({ size, baseline, ox, glyphs }) => {
          x.font = `900 ${size}px Heebo, sans-serif`;
          x.direction = 'ltr';
          x.textAlign = 'left';
          x.textBaseline = 'alphabetic';
          (x as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0px';
          glyphs.forEach((g) => fn(g.ch, ox + g.x * size / 100, baseline));
        });
        if (mode === 'fill') { place((ch, cx, y) => x.fillText(ch, cx, y)); return; }
        // The font's strokes overlap inside a letter, so a plain stroke draws stray inner lines.
        // Stroke twice as wide, then cut the letter's fill away: only the true outline is left.
        x.lineWidth *= 2;
        x.lineJoin = 'round';
        place((ch, cx, y) => x.strokeText(ch, cx, y));
        x.globalCompositeOperation = 'destination-out';
        place((ch, cx, y) => x.fillText(ch, cx, y));
        x.globalCompositeOperation = 'source-over';
      };
      draw(outline, 'outline');
      draw(textMask, 'fill');
      if (fine) draw(edge, 'edge');
      render(performance.now());
    };

    const render = (now: number) => {
      ctx.clearRect(0, 0, W, H);
      // Keep the cards visible between letters, with just a hint of the image through the ink.
      ctx.save();
      if (mobile.matches) {
        ctx.globalAlpha = 0.905;
        ctx.drawImage(textMask, 0, 0);
        ctx.globalAlpha = 1;
        ctx.shadowColor = '#ffffffc0';
        ctx.shadowBlur = 1.5 * dpr;
      }
      ctx.drawImage(outline, 0, 0);
      ctx.restore();
      if (!oil || quiet >= 170) return;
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
        b.lineWidth = Math.min(1.7, 1 + s.speed / 60) * 52 * dpr;
        b.shadowBlur = 18 * dpr;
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
    Promise.all([document.fonts?.load('900 100px Heebo', 'אוטומציה'), document.fonts?.ready]).then(() => { if (!disposed) build(); });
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

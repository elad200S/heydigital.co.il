import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { prefersReducedMotion, runParticles, sampleTargets } from '@/lib/particles';

export const INTRO_STORAGE_KEY = 'intro_played';

interface IntroScreenProps { onComplete: () => void; onVisible?: () => void; }

const LOGO = '/logo-hey-new.png';
const RATIO = 348 / 640;

// Resolves when the page behind the intro is really ready (page load, fonts, the first cards' pictures), never later than `max` ms.
const whenReady = (max: number) => new Promise<void>((resolve) => {
  const cap = window.setTimeout(resolve, max);
  const run = async () => {
    const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise<void>((r) => window.addEventListener('load', () => r(), { once: true }));
    await Promise.all([loaded, document.fonts?.ready]);
    for (let i = 0; i < 20 && !document.querySelector('.lm-card img'); i++) await new Promise((r) => setTimeout(r, 100));
    await Promise.all(Array.from(document.querySelectorAll<HTMLImageElement>('.lm-card img')).map((im) => (im.decode ? im.decode().catch(() => undefined) : undefined)));
    window.clearTimeout(cap);
    resolve();
  };
  run().catch(() => resolve());
});

// Brand motion: the logo's particles sweep in (1.2s) and the real logo settles. It then waits, gently breathing, until the page behind it is ready,
// and finally glides up into the header's logo so the page continues from it.
const IntroScreen = ({ onComplete, onVisible }: IntroScreenProps) => {
  const [phase, setPhase] = useState<'particles' | 'logo' | 'exit'>('particles');
  const [removed, setRemoved] = useState(false);
  const [fly, setFly] = useState<{ x: number; y: number; scale: number } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const W = Math.min(360, Math.round(window.innerWidth * 0.7));
  const H = Math.round(W * RATIO);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const timers: number[] = [];
    let run: ReturnType<typeof runParticles> | null = null;
    let cancelled = false;

    const toLogo = () => { if (!cancelled) setPhase((p) => (p === 'particles' ? 'logo' : p)); };
    const toExit = () => { if (!cancelled) setPhase('exit'); };

    const ready = whenReady(8000);
    // Never hold the site longer than 9s, whatever the connection.
    timers.push(window.setTimeout(toExit, 9000));
    const afterLogo = () => { toLogo(); ready.then(() => { if (!cancelled) timers.push(window.setTimeout(toExit, reduced ? 200 : 450)); }); };

    if (reduced) {
      timers.push(window.setTimeout(afterLogo, 50));
    } else {
      const img = new Image();
      img.onload = () => {
        if (cancelled || !canvasRef.current) return;
        const vw = window.innerWidth, vh = window.innerHeight;
        const left = (vw - W) / 2, top = (vh - H) / 2;
        const targets = sampleTargets(
          vw, vh, vw < 600 ? 3 : 2,
          (ctx) => ctx.drawImage(img, left, top, W, H),
          (r, g, b, a) => (a > 200 && r + g + b < 690 ? `rgb(${r},${g},${b})` : null),
        );
        if (!targets.length) { afterLogo(); return; }
        run = runParticles(canvasRef.current, vw, vh, targets, 1200);
        run.done.then(afterLogo);
      };
      img.onerror = afterLogo;
      img.src = LOGO;
    }

    const skip = () => toExit();
    window.addEventListener('pointerdown', skip, { once: true });
    window.addEventListener('keydown', skip, { once: true });
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      run?.stop();
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (phase !== 'exit') return;
    onVisible?.();
    // Glide the logo onto the header's logo, so the page carries on from it.
    const target = document.querySelector('.lm-logo-chip img') as HTMLElement | null;
    if (target && !prefersReducedMotion()) {
      const r = target.getBoundingClientRect();
      const x0 = (window.innerWidth - W) / 2, y0 = (window.innerHeight - H) / 2;
      if (r.width > 0) setFly({ x: r.left + r.width / 2 - (x0 + W / 2), y: r.top + r.height / 2 - (y0 + H / 2), scale: r.width / W });
    }
    const t = setTimeout(() => { setRemoved(true); onComplete(); }, 750);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  if (removed) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ background: '#fff' }}
      animate={{ opacity: phase === 'exit' ? 0 : 1 }}
      transition={{ duration: phase === 'exit' ? 0.5 : 0.4, delay: phase === 'exit' ? 0.2 : 0, ease: 'easeInOut' }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
        style={{ opacity: phase === 'particles' ? 1 : 0, transition: 'opacity .3s ease-out' }}
      />
      <motion.img
        src={LOGO}
        alt="HEY Digital"
        width={W}
        height={H}
        fetchPriority="high"
        className="relative rounded-md"
        style={{ width: W, height: H }}
        initial={{ opacity: 0 }}
        animate={phase === 'exit' && fly
          ? { opacity: 1, x: fly.x, y: fly.y, scale: fly.scale }
          : { opacity: phase === 'particles' ? 0 : 1, scale: phase === 'logo' ? [1, 1.025, 1] : 1 }}
        transition={phase === 'exit' && fly
          ? { duration: 0.65, ease: [0.65, 0, 0.35, 1] }
          : phase === 'logo' ? { opacity: { duration: 0.3 }, scale: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' } } : { duration: 0.3, ease: 'easeOut' }}
      />
    </motion.div>
  );
};

export default IntroScreen;

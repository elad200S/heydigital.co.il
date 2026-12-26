import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { prefersReducedMotion, runParticles, sampleTargets } from '@/lib/particles';

export const INTRO_STORAGE_KEY = 'intro_played';

interface IntroScreenProps { onComplete: () => void; onVisible?: () => void; }

const LOGO = '/logo-hey-new.png';
const RATIO = 108 / 296;

// Brand motion: the logo's particles sweep in (1.2s), the real logo settles, then the intro lifts — about 1.8s in all.
const IntroScreen = ({ onComplete, onVisible }: IntroScreenProps) => {
  const [phase, setPhase] = useState<'particles' | 'logo' | 'exit'>('particles');
  const [removed, setRemoved] = useState(false);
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

    if (reduced) {
      timers.push(window.setTimeout(toLogo, 50), window.setTimeout(toExit, 700));
    } else {
      // Safety net: never hold the site longer than 2.6s even if the image is slow.
      timers.push(window.setTimeout(toExit, 2600));
      const img = new Image();
      img.onload = () => {
        if (cancelled || !canvasRef.current) return;
        const vw = window.innerWidth, vh = window.innerHeight;
        const left = (vw - W) / 2, top = (vh - H) / 2;
        const targets = sampleTargets(
          vw, vh, vw < 600 ? 3 : 2,
          (ctx) => ctx.drawImage(img, left, top, W, H),
          (r, g, b, a) => (a > 200 && (r + g + b > 330 || g > 150) ? `rgb(${r},${g},${b})` : null),
        );
        if (!targets.length) { toLogo(); timers.push(window.setTimeout(toExit, 600)); return; }
        run = runParticles(canvasRef.current, vw, vh, targets, 1200);
        run.done.then(() => {
          toLogo();
          timers.push(window.setTimeout(toExit, 600));
        });
      };
      img.onerror = () => { toLogo(); timers.push(window.setTimeout(toExit, 600)); };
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
    const t = setTimeout(() => { setRemoved(true); onComplete(); }, 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  if (removed) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ background: '#000B10' }}
      animate={{ opacity: phase === 'exit' ? 0 : 1 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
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
        animate={{ opacity: phase === 'particles' ? 0 : 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      />
    </motion.div>
  );
};

export default IntroScreen;

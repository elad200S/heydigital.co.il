import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface SceneLayer {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Position and size inside the scene, in percent of the scene width/height. */
  left: number;
  top: number;
  w: number;
  rotate?: number;
  /** How far this layer shifts with the pointer, in px. Nearer layers move more. */
  depth?: number;
  delay?: number;
  kind?: 'window' | 'phone';
}

interface Props {
  layers: SceneLayer[];
  /** Height of the scene as a fraction of its width. */
  ratio?: number;
}

const CSS = `
@keyframes hs-float { to { transform: translateY(-12px); } }
`;

// Screens that fly in one after another, then drift gently and follow the pointer.
const HeroScene = ({ layers, ratio = 0.95 }: Props) => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || reduce || e.pointerType === 'touch') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', String(((e.clientX - r.left) / r.width - 0.5) * 2));
    el.style.setProperty('--my', String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  const onLeave = () => {
    ref.current?.style.setProperty('--mx', '0');
    ref.current?.style.setProperty('--my', '0');
  };

  return (
    <div
      ref={ref}
      dir="ltr"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative w-full max-w-[560px] mx-auto"
      style={{ aspectRatio: `1 / ${ratio}` }}
    >
      <style>{CSS}</style>
      {layers.map((l, i) => (
        <div
          key={l.src}
          className="absolute"
          style={{
            left: `${l.left}%`,
            top: `${l.top}%`,
            width: `${l.w}%`,
            zIndex: i + 1,
            transform: `translate3d(calc(var(--mx, 0) * ${(l.depth ?? 10) * -1}px), calc(var(--my, 0) * ${(l.depth ?? 10) * -1}px), 0)`,
            transition: 'transform .35s cubic-bezier(.23,1,.32,1)',
          }}
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 70, scale: 0.9, rotate: (l.rotate ?? 0) + 6, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: l.rotate ?? 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 0.15 + (l.delay ?? i * 0.2), ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={reduce ? undefined : { animation: `hs-float ${5 + (i % 3)}s ease-in-out ${i * 0.4}s infinite alternate` }}>
              <img
                src={l.src}
                width={l.width}
                height={l.height}
                alt={l.alt}
                decoding="async"
                className={
                  l.kind === 'phone'
                    ? 'block w-full h-auto rounded-[26px] border-[5px] border-[#0b0b0b] shadow-[0_30px_50px_-18px_rgba(0,0,0,.45)]'
                    : 'block w-full h-auto rounded-xl border border-black/10 bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,.35)]'
                }
              />
            </div>
          </motion.div>
        </div>
      ))}
    </div>
  );
};

export default HeroScene;

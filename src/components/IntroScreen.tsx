import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const INTRO_STORAGE_KEY = 'intro_played';

interface IntroScreenProps { onComplete: () => void; onVisible?: () => void; }

// Simple, elegant two-beat intro: a loading line, then the logo — no fire/particle effects.
const IntroScreen = ({ onComplete, onVisible }: IntroScreenProps) => {
  const [phase, setPhase] = useState<'loading' | 'logo' | 'exit'>('loading');
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('logo'), 500);
    const t2 = setTimeout(() => setPhase('exit'), 1300);
    return () => { clearTimeout(t1); clearTimeout(t2); };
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
      style={{ background: 'hsl(174 86% 8%)' }}
      animate={{ opacity: phase === 'exit' ? 0 : 1 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
    >
      <div className="flex flex-col items-center gap-5">
        <motion.div
          className="inline-flex items-center rounded-xl bg-background px-3 py-2"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: phase !== 'loading' ? 1 : 0, scale: phase !== 'loading' ? 1 : 0.92 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src="/logo-hey.png" alt="HEY Digital" className="h-9 w-auto" fetchPriority="high" />
        </motion.div>

        <motion.div
          className="h-[2px] w-16 rounded-full overflow-hidden"
          style={{ background: 'hsl(174 40% 22%)' }}
          animate={{ opacity: phase === 'loading' ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="h-full w-1/3 rounded-full"
            style={{ background: 'hsl(174 78% 43%)' }}
            animate={{ x: ['-120%', '220%'] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default IntroScreen;

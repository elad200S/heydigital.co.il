import { MessageCircle, X } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

interface ChatChoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onChooseBot: () => void;
  onChooseWhatsApp: () => void;
}

// Two separate soap bubbles above the chat button, each drifting at its own pace.
const GLASS: React.CSSProperties = {
  background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,.08) 50%, rgba(24,198,181,.2) 76%, rgba(255,255,255,.5) 100%)',
  backdropFilter: 'blur(3px) saturate(1.5)',
  WebkitBackdropFilter: 'blur(3px) saturate(1.5)',
  boxShadow: 'inset 8px 0 18px rgba(255,123,193,.3), inset -8px 0 18px rgba(102,160,255,.32), inset 0 -10px 18px rgba(24,198,181,.4), inset 0 6px 14px rgba(255,255,255,.6), 0 10px 24px rgba(3,40,36,.2)',
  border: '1px solid rgba(160,225,220,.8)',
};

const ChatChoiceModal = ({ isOpen, onClose, onChooseBot, onChooseWhatsApp }: ChatChoiceModalProps) => {
  const reduceMotion = useReducedMotion();

  if (!isOpen) return null;

  const bubbles = [
    { label: 'וואטסאפ', onClick: onChooseWhatsApp, size: 104, shift: 54, duration: 3.4, icon: (
      <span className="grid h-11 w-11 place-items-center rounded-full" style={{ background: '#25d366', color: '#fff' }}>
        <MessageCircle className="h-6 w-6" />
      </span>
    ) },
    { label: 'הבוט שלנו', onClick: onChooseBot, size: 92, shift: 0, duration: 4.3, icon: (
      <img src="/bot-icon.png" alt="" className="h-10 w-10 rounded-full object-cover" />
    ) },
  ];

  return (
    <div
      dir="rtl"
      role="complementary"
      aria-label="יצירת קשר"
      className="pointer-events-none fixed bottom-24 right-4 z-[9998] flex flex-col items-end gap-3 origin-bottom-right max-md:scale-[.72]"
    >
      <button
        onClick={onClose}
        className="pointer-events-auto grid h-6 w-6 place-items-center rounded-full border border-border bg-background shadow"
        aria-label="סגור"
      >
        <X className="h-3.5 w-3.5 text-muted-foreground" />
      </button>
      {bubbles.map((bubble, i) => (
        <motion.div
          key={bubble.label}
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: i * 0.25, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginRight: bubble.shift }}
        >
          <motion.button
            onClick={bubble.onClick}
            className="pointer-events-auto flex flex-col items-center justify-center gap-1 rounded-full"
            style={{ ...GLASS, width: bubble.size, height: bubble.size }}
            animate={reduceMotion ? undefined : { y: [0, -10, 0], x: [0, i ? 5 : -5, 0] }}
            transition={{ duration: bubble.duration, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {bubble.icon}
            <span className="rounded-full bg-white/85 px-2 text-[11px] font-semibold leading-5" style={{ color: '#032824' }}>{bubble.label}</span>
          </motion.button>
        </motion.div>
      ))}
    </div>
  );
};

export default ChatChoiceModal;

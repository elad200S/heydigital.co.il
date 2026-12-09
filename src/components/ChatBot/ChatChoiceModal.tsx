import { MessageCircle, X } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

interface ChatChoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onChooseBot: () => void;
  onChooseWhatsApp: () => void;
}

// A round floating bubble beside the chat button: no backdrop, the page stays usable.
const ChatChoiceModal = ({ isOpen, onClose, onChooseBot, onChooseWhatsApp }: ChatChoiceModalProps) => {
  const reduceMotion = useReducedMotion();

  if (!isOpen) return null;

  const options = [
    { label: 'נציג', note: 'תשובה מהירה ואישית', icon: null, onClick: onChooseWhatsApp },
    { label: 'הבוט שלנו', note: 'שאלות ותשובות מיידיות', icon: '/bot-icon.png', onClick: onChooseBot },
  ];

  return (
    <motion.div
      dir="rtl"
      role="complementary"
      aria-label="איך תרצה להתקדם?"
      className="fixed bottom-24 right-5 z-[9998]"
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      style={{ transformOrigin: 'bottom right' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="relative flex h-[220px] w-[220px] flex-col items-center justify-center gap-3 rounded-full text-center"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,.04) 55%, rgba(24,198,181,.16) 78%, rgba(255,255,255,.45) 100%)',
          backdropFilter: 'blur(3px) saturate(1.5)',
          WebkitBackdropFilter: 'blur(3px) saturate(1.5)',
          boxShadow: 'inset 14px 0 28px rgba(255,123,193,.28), inset -14px 0 28px rgba(102,160,255,.3), inset 0 -16px 28px rgba(24,198,181,.38), inset 0 10px 22px rgba(255,255,255,.55), 0 14px 34px rgba(3,40,36,.18)',
          border: '1px solid rgba(160,225,220,.75)',
        }}
        animate={reduceMotion ? undefined : { y: [0, -12, 0], x: [0, -4, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* glints that sell the glass */}
        <span aria-hidden="true" className="pointer-events-none absolute left-7 top-6 h-8 w-14 -rotate-[38deg] rounded-full" style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,.95), rgba(255,255,255,0))' }} />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-6 right-9 h-3 w-3 rounded-full bg-white/80" />
        <button
          onClick={onClose}
          className="absolute -top-1 right-3 grid h-7 w-7 place-items-center rounded-full border border-border bg-background shadow"
          aria-label="סגור"
        >
          <X className="w-4 h-4 text-muted-foreground" />
        </button>
        <p className="m-0 max-w-[170px] rounded-full bg-white/85 px-3 py-1 text-sm font-semibold leading-tight" style={{ color: '#032824' }}>איך תרצה להתקדם?</p>
        <div className="flex gap-4">
          {options.map((option) => (
            <button key={option.label} onClick={option.onClick} title={option.note} className="flex w-[70px] flex-col items-center gap-1 transition-transform hover:scale-110 active:scale-95">
              {option.icon ? (
                <img src={option.icon} alt="" className="h-12 w-12 rounded-full object-cover shadow-md" />
              ) : (
                <span className="grid h-12 w-12 place-items-center rounded-full shadow-md" style={{ background: '#25d366', color: '#ffffff' }}>
                  <MessageCircle className="h-6 w-6" />
                </span>
              )}
              <span className="rounded-full bg-white/85 px-2 py-0.5 text-xs font-medium leading-tight" style={{ color: '#032824' }}>{option.label}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ChatChoiceModal;

import { X } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

interface ChatChoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onChooseBot: () => void;
  onChooseWhatsApp: () => void;
}

// A small floating bubble beside the chat button: no backdrop, the page stays usable.
const ChatChoiceModal = ({ isOpen, onClose, onChooseBot, onChooseWhatsApp }: ChatChoiceModalProps) => {
  const reduceMotion = useReducedMotion();

  if (!isOpen) return null;

  const options = [
    { label: 'לדבר עם נציג', note: 'תשובה מהירה ואישית', icon: '/whatsapp-icon.png', onClick: onChooseWhatsApp },
    { label: 'לדבר עם הבוט שלנו', note: 'שאלות ותשובות מיידיות', icon: '/bot-icon.png', onClick: onChooseBot },
  ];

  return (
    <motion.div
      dir="rtl"
      role="complementary"
      aria-label="איך תרצה להתקדם?"
      className="fixed bottom-24 right-6 z-[9998] w-[260px] max-w-[calc(100vw-48px)]"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="rounded-2xl border border-border bg-background p-3 shadow-xl"
        animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex items-center justify-between gap-2 mb-2">
          <p className="text-sm font-semibold text-foreground">איך תרצה להתקדם?</p>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-muted transition-colors" aria-label="סגור">
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
        <div className="space-y-2">
          {options.map((option) => (
            <button
              key={option.label}
              onClick={option.onClick}
              className="w-full flex items-center gap-3 p-2 rounded-xl border border-border bg-card hover:bg-muted/50 transition-colors text-right"
            >
              <img src={option.icon} alt="" className="w-9 h-9 flex-shrink-0 rounded-lg object-cover" />
              <span>
                <span className="block text-sm font-medium text-foreground">{option.label}</span>
                <span className="block text-xs text-muted-foreground">{option.note}</span>
              </span>
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ChatChoiceModal;

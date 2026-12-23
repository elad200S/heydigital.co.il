import { useEffect, useRef, useState, type ReactNode } from 'react';

// The hero visual turns a full circle once it scrolls into view; on its back, the "did you know" facts rotate.
// Same look as the card on the other solution pages (classes live in index.css).
const HeroSpinCard = ({ messages, children }: { messages: string[]; children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [spinning, setSpinning] = useState(false);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSpinning(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (messages.length < 2) return;
    let swap: ReturnType<typeof setTimeout>;
    const t = setInterval(() => {
      setVisible(false);
      swap = setTimeout(() => { setIndex((i) => (i + 1) % messages.length); setVisible(true); }, 400);
    }, 6000);
    return () => { clearInterval(t); clearTimeout(swap); };
  }, [messages.length]);

  if (messages.length === 0) return <>{children}</>;

  return (
    <div ref={ref} className="hero-3d-scene w-full">
      <div className={`hero-3d-card${spinning ? ' is-spinning' : ''}`}>
        <div className="hero-3d-front">{children}</div>
        <div className="hero-3d-back flex items-center justify-center p-8">
          <p
            className="text-center text-lg font-semibold leading-relaxed transition-opacity duration-400"
            style={{ color: 'hsl(160 84% 55%)', opacity: visible ? 1 : 0, direction: 'rtl' }}
          >
            {messages[index]}
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroSpinCard;

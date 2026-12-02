import { useEffect, useState } from 'react';
import Section from '@/components/Section';
import { useContactPopup } from '@/contexts/ContactPopupContext';

// A small punctuation moment between the contact form and the footer — a
// live clock face standing in for "time's ticking, let's build this" —
// instead of ending the page on the form alone.
const MARK_COLORS = ['0,75%,55%', 'transparent', 'transparent', 'transparent', '174,78%,43%', 'transparent', 'transparent', 'transparent', '28,100%,50%', 'transparent', 'transparent', 'transparent'];

const ClockCtaSection = () => {
  const { openPopup } = useContactPopup();
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000 * 30);
    return () => clearInterval(id);
  }, []);

  const hourAngle = (now.getHours() % 12) * 30 + now.getMinutes() * 0.5;
  const minuteAngle = now.getMinutes() * 6;

  return (
    <Section id="clock-cta" withSeparator={false} className="py-16 md:py-20">
      <div className="flex flex-col items-center gap-6" dir="rtl">
        <div
          className="relative rounded-full flex items-center justify-center"
          style={{ width: 220, height: 220, background: 'hsl(220,15%,9%)', border: '1px solid hsl(215,20%,22%)' }}
        >
          {MARK_COLORS.map((hsl, i) => (
            <span
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={{
                background: hsl === 'transparent' ? 'hsl(43,28%,95%,0.15)' : `hsl(${hsl})`,
                transform: `rotate(${i * 30}deg) translateY(-92px)`,
                top: '50%',
                left: '50%',
                marginTop: -3,
                marginLeft: -3,
              }}
            />
          ))}
          {/* Hour hand */}
          <span
            className="absolute rounded-full origin-bottom"
            style={{ width: 3, height: 50, background: 'hsl(43,28%,95%,0.5)', top: '50%', left: '50%', marginLeft: -1.5, transform: `translateY(-100%) rotate(${hourAngle}deg)` }}
          />
          {/* Minute hand */}
          <span
            className="absolute rounded-full origin-bottom"
            style={{ width: 2, height: 72, background: 'hsl(174,78%,50%)', top: '50%', left: '50%', marginLeft: -1, transform: `translateY(-100%) rotate(${minuteAngle}deg)` }}
          />

          <button
            onClick={openPopup}
            className="relative z-10 rounded-full flex flex-col items-center justify-center text-center px-2"
            style={{ width: 108, height: 108, background: 'hsl(43,28%,95%)', color: 'hsl(220,15%,9%)' }}
          >
            <span className="text-xs font-bold leading-tight">בואו נבנה<br />את זה</span>
            <span className="text-[10px] mt-1" style={{ color: 'hsl(174,70%,30%)' }}>←</span>
          </button>
        </div>

        <p className="font-mono text-xs tracking-wide text-muted-foreground">
          טיק-טוק. בואו נהפוך את זה למציאות.
        </p>
      </div>
    </Section>
  );
};

export default ClockCtaSection;

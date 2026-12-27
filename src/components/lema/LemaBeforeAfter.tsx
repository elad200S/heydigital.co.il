import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const ROWS = [
  { before: 'פניות מפוזרות בין וואטסאפ, מייל ופתקים', after: 'כל פנייה נכנסת למקום אחד ומסווגת' },
  { before: 'לידים מחכים שעות לתשובה', after: 'מענה אוטומטי ברגע שהם פונים' },
  { before: 'תיאום תורים בהודעות הלוך ושוב', after: 'הלקוח קובע לבד ומקבל תזכורת' },
  { before: 'מעקב לפי הזיכרון', after: 'תזכורות אוטומטיות, אף אחד לא נשכח' },
  { before: 'אתר שרק נראה טוב', after: 'אתר שמביא פניות' },
];

// One panel on top of the other: drag the handle to wipe from "before" to "after".
const LemaBeforeAfter = () => {
  const [pos, setPos] = useState(50);
  const boxRef = useRef<HTMLDivElement>(null);

  // When it comes into view the handle sweeps once, to show that it can be moved.
  useEffect(() => {
    const box = boxRef.current;
    if (!box || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const state = { p: 50 };
    let tween: gsap.core.Tween | undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      setPos(94);
      state.p = 94;
      tween = gsap.to(state, { p: 50, duration: 1.6, delay: 0.5, ease: 'expo.inOut', onUpdate: () => setPos(Math.round(state.p)) });
    }, { threshold: 0.45 });
    io.observe(box);
    return () => { io.disconnect(); tween?.kill(); };
  }, []);

  return (
    <div className="lm-curtain lm-tint-peach">
      <section id="before-after" className="lm-wrap" style={{ paddingBlock: 90 }}>
        <h2 className="lm-h">ככה זה נראה בעסק</h2>
        <p className="lm-small lm-cmp-hint">גררו את הידית כדי לעבור מלפני לאחרי.</p>
        <div className="lm-cmp" ref={boxRef} style={{ '--p': pos } as React.CSSProperties}>
          <div className="lm-cmp-layer is-before">
            <span className="lm-tag" style={{ background: '#6b6b6b' }}>לפני</span>
            <ul>
              {ROWS.map((row) => <li key={row.before}><span aria-hidden="true">✕</span>{row.before}</li>)}
            </ul>
          </div>
          <div className="lm-cmp-layer is-after" aria-hidden="true">
            <span className="lm-tag" style={{ background: '#000B10' }}>אחרי</span>
            <ul>
              {ROWS.map((row) => <li key={row.after}><span>✓</span>{row.after}</li>)}
            </ul>
          </div>
          <i className="lm-cmp-handle" aria-hidden="true"><b>↔</b></i>
          <input
            type="range"
            dir="ltr"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="השוואה בין לפני לאחרי"
          />
        </div>
      </section>
    </div>
  );
};

export default LemaBeforeAfter;

const ROWS = [
  { before: 'פניות מפוזרות בין וואטסאפ, מייל ופתקים', after: 'כל פנייה נכנסת למקום אחד ומסווגת' },
  { before: 'לידים מחכים שעות לתשובה', after: 'מענה אוטומטי ברגע שהם פונים' },
  { before: 'תיאום תורים בהודעות הלוך ושוב', after: 'הלקוח קובע לבד ומקבל תזכורת' },
  { before: 'מעקב לפי הזיכרון', after: 'תזכורות אוטומטיות, אף אחד לא נשכח' },
  { before: 'אתר שרק נראה טוב', after: 'אתר שמביא פניות' },
];

const LemaBeforeAfter = () => (
  <section id="before-after" className="lm-wrap" style={{ paddingBlock: 90 }}>
    <h2 className="lm-h">ככה זה נראה בעסק</h2>
    <div className="lm-ba">
      <div style={{ background: 'var(--lm-grey)' }}>
        <span className="lm-tag" style={{ background: '#6b6b6b' }}>לפני</span>
        <ul>
          {ROWS.map((row) => <li key={row.before} style={{ color: '#5c5c5c' }}><span aria-hidden="true">✕</span>{row.before}</li>)}
        </ul>
      </div>
      <div style={{ background: 'var(--lm-cyan)' }}>
        <span className="lm-tag" style={{ background: '#000B10' }}>אחרי</span>
        <ul>
          {ROWS.map((row) => <li key={row.after}><span aria-hidden="true">✓</span>{row.after}</li>)}
        </ul>
      </div>
    </div>
  </section>
);

export default LemaBeforeAfter;

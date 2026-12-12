import { useState } from 'react';
import { FAQSchema } from '@/lib/seo';
import { WORK } from '@/data/lemaWork';

const FAQS = [
  { question: 'למי זה מתאים?', answer: 'לכל עסק שמטפל בלידים, פניות או לקוחות ורוצה לעבוד בצורה מסודרת ויעילה יותר. בין אם אתה עצמאי, חברת שירותים או עסק עם צוות.' },
  { question: 'איך נראה תהליך העבודה?', answer: 'מתחילים בשיחת היכרות קצרה כדי להבין את העסק והצרכים. אחרי זה בונים פתרון מותאם, מטמיעים ומלווים עד שהכל עובד חלק.' },
  { question: 'האם צריך מערכות קיימות?', answer: 'לא חובה. אם יש לך כבר מערכות — מצוין, נתחבר אליהן. אם לא, נבנה הכל מאפס בצורה שמתאימה בדיוק לעסק שלך.' },
  { question: 'כמה זמן לוקח להטמיע?', answer: 'תלוי במורכבות, אבל רוב הפרויקטים עולים לאוויר תוך ימים עד שבועות בודדים. כבר מהשלבים הראשונים רואים שיפור בסדר ובמהירות הטיפול.' },
  { question: 'מה העלות?', answer: 'כל פרויקט שונה, לכן מתחילים משיחת אפיון קצרה (בחינם) כדי להבין מה הכי נכון עבורך ולתת הצעה מדויקת.' },
];

// The screen itself, cropped from each 1000px mockup: [x, y, width] in %.
const CROPS: [number, number, number][] = [
  [4, 33.8, 64], [4, 33.8, 64], [4, 33.8, 64], // sites
  [8, 38, 40], // bot
  [3, 18, 58], // CRM
  [17, 9, 66], // Make
];

const LemaFaq = () => {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="lm-wrap">
      <FAQSchema items={FAQS} />
      <div className="lm-split" style={{ paddingBlock: 110 }}>
        <div>
          <h2 className="lm-h" style={{ marginBottom: 56 }}>הגיע הזמן לענות<br />על השאלות שלכם.</h2>
          {FAQS.map((faq, i) => (
            <div key={faq.question} className={`lm-q ${open === i ? 'is-open' : ''}`}>
              <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span>{faq.question}</span>
                <span aria-hidden="true">{open === i ? '×' : '+'}</span>
              </button>
              <div className="lm-q-body">
                <div>
                  <p className="lm-small" style={{ paddingBottom: 20, maxWidth: 520 }}>{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <a href="#work" className="lm-lilac">
          <p style={{ fontSize: '1.05rem', lineHeight: 1.4 }}>רוצים לראות שוב את הדוגמאות?<br />שווה מבט שני. ↰</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {WORK.map((c, i) => {
              const [x, y, w] = CROPS[i];
              return (
                <figure key={c.name} className="lm-shot" style={{ aspectRatio: '1.9' }}>
                  <img
                    src={c.image as string}
                    alt={c.name}
                    loading="lazy"
                    style={{ width: `${10000 / w}%`, left: `${(-x * 100) / w}%`, top: `${(-y * 100) / (w / 1.9)}%` }}
                  />
                </figure>
              );
            })}
          </div>
        </a>
      </div>
    </section>
  );
};

export default LemaFaq;

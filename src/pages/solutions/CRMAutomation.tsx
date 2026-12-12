import SolutionPageLayout, { SolutionPageData } from '@/components/SolutionPageLayout';

const data: SolutionPageData = {
  slug: 'solutions/crm-automation',
  metaTitle: 'אוטומציית CRM | HEY Digital',
  metaDescription: 'אוטומציית CRM שמסדרת ניהול לקוחות, מעקב לידים ותהליכי מכירה – הכל אוטומטי ומותאם לעסק שלכם.',
  hero: {
    label: 'פתרונות / אוטומציית CRM',
    headline: 'CRM שעובד בשבילך, לא נגדך',
    subtext: 'בנייה והטמעה של תהליכי CRM אוטומטיים שמוודאים שאף ליד לא נופל בין הכיסאות, והצוות שלך תמיד יודע מה הצעד הבא.',
    heroImage: '/crm-automation-hero.webp',
    scene: {
      ratio: 0.95,
      layers: [
        { src: '/showcase/crm-dashboard.webp', width: 1600, height: 739, alt: 'דשבורד מערכת ה-CRM', left: 6, top: 2, w: 90, depth: 6, delay: 0 },
        { src: '/showcase/crm-leads.webp', width: 1600, height: 610, alt: 'רשימת לידים (פרטים מטושטשים)', left: 0, top: 56, w: 64, rotate: -3, depth: 16, delay: 0.3 },
        { src: '/showcase/crm-finance.webp', width: 1600, height: 874, alt: 'הכנסות והוצאות', left: 46, top: 40, w: 54, rotate: 3, depth: 24, delay: 0.55 },
      ],
    },
    heroBackMessages: [
      'הידעת? בעל עסק מפספס בממוצע 10 לידים בשבוע רק בגלל חוסר מעקב',
      'הידעת? 80% מהמכירות דורשות לפחות 5 נגיעות — רוב העסקים מוותרים אחרי 2',
    ],
  },
  whoIsItFor: {
    title: 'למי זה מתאים',
    audiences: [
      'איש מכירות עם מעל 30 ליד פעיל בחודש',
      'שילמת על CRM אבל 70% מהפיצ\'רים סגורים',
      'חברת שירות עם 50+ לקוחות שחלקם נופלים בין הכיסאות',
      'יועץ שמפסיד עסקאות כי שכח לחזור ב-48 שעות',
      'עסק שמפסיד 3-5 עסקאות בחודש — לידים שפשוט נעלמו',
      'מנהל עם צוות של 3+ אנשי מכירות ובלי תמונה ברורה',
    ],
  },
  problems: {
    title: 'בעיות שאוטומציית CRM פותרת',
    items: [
      { title: 'לידים שנופלים בין הכיסאות', description: 'בלי מערכת מעקב אוטומטית, לידים נשכחים ופוטנציאל הכנסה הולך לאיבוד.' },
      { title: 'חוסר עקביות בתהליך המכירה', description: 'כל איש מכירות עובד בשיטה שלו. אין תהליך אחיד, אין מדידה, אין שיפור.' },
      { title: 'עדכון ידני של נתונים ב-CRM', description: 'אנשי המכירות מבזבזים זמן על עדכון סטטוסים וכתיבת הערות במקום למכור.' },
      { title: 'חוסר שקיפות למנהל', description: 'קשה לדעת כמה לידים יש בתהליך, איפה הם עומדים ומי צריך עזרה.' },
    ],
  },
  useCases: {
    title: 'דוגמאות לשימוש',
    cases: [
      { title: 'משפך מכירות אוטומטי', description: 'ליד נכנס → מסווג אוטומטית → מוקצה לאיש מכירות → מקבל מייל ראשוני → תזכורת למעקב אחרי 48 שעות.' },
      { title: 'דוחות ביצועים אוטומטיים', description: 'דוח שבועי עם כמות לידים, שיעור המרה, ערך עסקאות – נשלח אוטומטית למנהל.' },
      { title: 'אוטומציית חידוש לקוחות', description: 'לקוח שהחוזה שלו עומד לפוג מקבל תזכורת אוטומטית והצעת חידוש מותאמת.' },
    ],
  },
  showcase: {
    title: 'ככה זה נראה בפועל',
    items: [
      { src: '/showcase/crm-dashboard.webp', width: 1600, height: 739, alt: 'דשבורד מערכת ה-CRM עם הכנסות, עסקאות ולקוחות', caption: 'דשבורד: הכנסות, עסקאות ולקוחות פעילים במבט אחד' },
      { src: '/showcase/crm-leads.webp', width: 1600, height: 610, alt: 'רשימת לידים עם סטטוס ומקור (פרטים מטושטשים)', caption: 'לידים: סטטוס, מקור ומעקב לכל פנייה (פרטים מטושטשים)' },
      { src: '/showcase/crm-client.webp', width: 1600, height: 812, alt: 'כרטיס לקוח במערכת (פרטים מטושטשים)', caption: 'כרטיס לקוח: מסמכים, משימות ושיחות במקום אחד (פרטים מטושטשים)' },
      { src: '/showcase/crm-finance.webp', width: 1600, height: 874, alt: 'מסך הכנסות והוצאות עם גרף חודשי', caption: 'הכנסות והוצאות: תמונת מצב כספית וגרף לפי חודש' },
      { src: '/showcase/crm-calendar.webp', width: 1600, height: 898, alt: 'יומן ומשימות', caption: 'יומן ומשימות: מה צריך לטפל בו ומתי' },
    ],
  },
  whatWeDeliver: {
    title: 'מה אנחנו בונים בפועל',
    items: [
      'הקמה או אופטימיזציה של CRM קיים',
      'בניית משפכי מכירות אוטומטיים',
      'חיבור CRM למקורות הלידים: טפסים, אתר, פרסום',
      'אוטומציית עדכוני סטטוס והתראות',
      'דאשבורדים ודוחות ביצועים אוטומטיים',
      'הדרכת הצוות על עבודה נכונה עם ה-CRM',
    ],
  },
  process: {
    title: 'תהליך העבודה',
    steps: [
      { label: 'אפיון', description: 'מיפוי תהליך המכירה הקיים' },
      { label: 'תכנון', description: 'עיצוב משפך ואוטומציות' },
      { label: 'בנייה', description: 'הקמת CRM ואינטגרציות' },
      { label: 'בדיקות', description: 'בדיקת זרימות ונתונים' },
      { label: 'הטמעה', description: 'הדרכה ועלייה לאוויר' },
    ],
  },
  faq: {
    title: 'שאלות נפוצות',
    items: [
      { question: 'עם איזה CRM אתם עובדים?', answer: 'אנחנו עובדים עם HubSpot, Pipedrive, Monday, Airtable וכלים נוספים. נבחר את הכלי שהכי מתאים לגודל ולצרכים של העסק.' },
      { question: 'כבר יש לי CRM אבל הוא לא עובד טוב', answer: 'זה מצב נפוץ. ברוב המקרים הבעיה היא לא הכלי אלא ההגדרות והתהליכים. אנחנו מייעלים את מה שיש.' },
      { question: 'כמה זמן לוקח להטמיע CRM?', answer: 'הקמה בסיסית תוך שבוע. מערכת מורכבת עם אינטגרציות ואוטומציות – 2-4 שבועות.' },
    ],
  },
};

const CRMAutomation = () => <SolutionPageLayout data={data} />;
export default CRMAutomation;

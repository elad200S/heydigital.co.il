import { Flower2, Croissant, Camera, ShieldCheck, Home, Wrench, ShoppingBag, UtensilsCrossed, Dumbbell } from 'lucide-react';
import caseYogaStudio from '@/assets/cases/case-yoga-studio.webp';
import caseBakery from '@/assets/cases/case-bakery.webp';
import casePhotoStudio from '@/assets/cases/case-photo-studio.webp';
import caseInsurance from '@/assets/cases/case-insurance.webp';
import caseRealEstate from '@/assets/cases/case-real-estate.webp';
import caseRenovation from '@/assets/cases/case-renovation.webp';
import caseBoutique from '@/assets/cases/case-boutique.webp';
import caseRestaurant from '@/assets/cases/case-restaurant.webp';
import caseGym from '@/assets/cases/case-gym.webp';
import type { CaseStudyProject } from '@/components/sections/CaseStudyReel';

export const WEBSITE_CASES: CaseStudyProject[] = [
  {
    name: 'סטודיו יוגה נשימה',
    description: 'אתר חדש עם לוח שיעורים ותשלום אונליין — תלמידות נרשמות ומשלמות לבד, בלי הודעות וואטסאפ הלוך ושוב.',
    stat1: { value: '+54%', label: 'הרשמות דרך האתר' },
    stat2: { value: '0', label: 'הודעות תיאום ידניות' },
    image: caseYogaStudio,
    icon: Flower2,
  },
  {
    name: 'מאפיית הכפר',
    description: 'אתר תפריט והזמנות מראש — לקוחות מזמינים עוגות ולחם בלילה שלפני, בלי לעמוד בתור בבוקר.',
    stat1: { value: '+120', label: 'הזמנות מראש בחודש' },
    stat2: { value: '0', label: 'הזמנות שהתפספסו' },
    image: caseBakery,
    icon: Croissant,
  },
  {
    name: 'סטודיו צילום אור וצל',
    description: 'אתר פורטפוליו שמציג את העבודות הכי טובות קודם — לידים שמגיעים כבר יודעים מה הסגנון ומה המחיר.',
    stat1: { value: '+2.4x', label: 'פניות מהאתר' },
    stat2: { value: '85%', label: 'מגיעים אחרי צפייה בפורטפוליו' },
    image: casePhotoStudio,
    icon: Camera,
  },
];

export const CRM_CASES: CaseStudyProject[] = [
  {
    name: 'סוכנות ביטוח כהן',
    description: 'CRM שממיין פניות לפי סוג ביטוח ומזכיר חידושי פוליסה אוטומטית — שום לקוח לא נשכח כשמגיע מועד החידוש.',
    stat1: { value: '+31%', label: 'חידושי פוליסה בזמן' },
    stat2: { value: '0', label: 'לידים שאבדו בדרך' },
    image: caseInsurance,
    icon: ShieldCheck,
  },
  {
    name: 'נדל"ן גבעתי',
    description: 'כל ליד נכנס, מסווג לפי תקציב ואזור, ומקבל מעקב אוטומטי — הסוכנים מתפנים להראות דירות, לא לרדוף אחרי טפסים.',
    stat1: { value: '+45%', label: 'עסקאות שנסגרו' },
    stat2: { value: '3 דק׳', label: 'זמן מענה ממוצע לליד' },
    image: caseRealEstate,
    icon: Home,
  },
  {
    name: 'שיפוצים דורון בוני',
    description: 'הצעות מחיר, לוחות זמנים ותזכורות ללקוחות — הכול במקום אחד, בלי ניירת שמתפזרת בין האתר לטלפון.',
    stat1: { value: '+38%', label: 'הצעות מחיר שהפכו לעבודה' },
    stat2: { value: '0', label: 'פרויקטים שאבדו במעקב' },
    image: caseRenovation,
    icon: Wrench,
  },
];

export const SOCIAL_CASES: CaseStudyProject[] = [
  {
    name: 'בוטיק אופנה לה פאם',
    description: 'סרטוני AI שמציגים כל פריט חדש ברגע שהוא מגיע לחנות — התוכן עולה לאינסטגרם באותו יום, בלי צילום מיוחד.',
    stat1: { value: '+90%', label: 'יותר צפיות ברילס' },
    stat2: { value: '24 ש׳', label: 'מהמוצר לפוסט הראשון' },
    image: caseBoutique,
    icon: ShoppingBag,
  },
  {
    name: 'מסעדת שף הבית',
    description: 'תמונות ווידאו של המנות נוצרים ב-AI ועולים לפי לוח תוכן שבועי קבוע — התפריט תמיד נראה טרי ברשת.',
    stat1: { value: '+65%', label: 'מעורבות בפוסטים' },
    stat2: { value: '4', label: 'פוסטים חדשים בשבוע, בלי מאמץ' },
    image: caseRestaurant,
    icon: UtensilsCrossed,
  },
  {
    name: 'חדר כושר פאוור זון',
    description: 'סרטוני מוטיבציה ותזכורות למנויים נוצרים אוטומטית לפי קמפיין חודשי — הדף נשאר פעיל גם בלי מישהו שמצלם באימון.',
    stat1: { value: '+70%', label: 'מנויים חדשים מהרשת' },
    stat2: { value: '0', label: 'שעות צילום בחודש' },
    image: caseGym,
    icon: Dumbbell,
  },
];

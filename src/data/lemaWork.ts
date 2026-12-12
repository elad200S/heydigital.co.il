import prachei from '@/assets/work/prachei.webp';
import pracheiPhone from '@/assets/work/prachei-phone.webp';
import pracheiScreen from '@/assets/work/prachei-screen.webp';
import parquetop from '@/assets/work/parquetop.webp';
import parquetopPhone from '@/assets/work/parquetop-phone.webp';
import parquetopScreen from '@/assets/work/parquetop-screen.webp';
import anton from '@/assets/work/anton.webp';
import antonPhone from '@/assets/work/anton-phone.webp';
import antonScreen from '@/assets/work/anton-screen.webp';
import bot from '@/assets/work/bot.webp';
import botPhone from '@/assets/work/bot-phone.webp';
import botScreen from '@/assets/work/bot-screen.webp';
import crm from '@/assets/work/crm.webp';
import automation from '@/assets/work/automation.webp';

export interface LemaWork {
  name: string;
  group: string;
  description: string;
  info: string[];
  location: string;
  domain: string;
  url: string | null;
  path: string | null; // internal page, opened instead of an external site
  image: string | null; // null = slot waiting for a screenshot
  phone: string | null;
  screen: string | null; // full-resolution phone screenshot used by the open transition
}

export const WORK: LemaWork[] = [
  {
    name: "פרחי ד' יתברך", group: 'חנות אונליין', description: 'חנות לזרי פרחים ומתנות', location: 'משה שרת 4, חולון',
    info: ['קטלוג מוצרים עם מחירים ומבצעים', 'סידורי פרחים, מארזי מתנה, בלונים ושוקולד', 'משלוחים בחולון והסביבה'],
    domain: 'prachei-dyitbarach.co.il', url: 'https://prachei-dyitbarach.co.il/', path: null, image: prachei, phone: pracheiPhone, screen: pracheiScreen,
  },
  {
    name: 'PARQUETOP', group: 'אתר תדמית וקטלוג', description: 'פרקטים, שטיחים ו-PVC', location: 'האורגים 21, ביתן 15, חולון',
    info: ['קטלוג מוצרים וחיפויי קירות', 'בחירת גוון והדמיית פרקט', 'מדריכים וכפתור וואטסאפ'],
    domain: 'parquetop.co.il', url: 'https://www.parquetop.co.il/', path: null, image: parquetop, phone: parquetopPhone, screen: parquetopScreen,
  },
  {
    name: 'ANTON', group: 'אתר תדמית', description: 'מאמן כושר אישי בתל אביב', location: '',
    info: ['אתר באנגלית', 'שישה סוגי אימון: כוח, אגרוף, אירובי ועוד', 'קריאה לפעולה ליצירת קשר'],
    domain: 'anton-website-xi.vercel.app', url: 'https://anton-website-xi.vercel.app/', path: null, image: anton, phone: antonPhone, screen: antonScreen,
  },
  {
    name: 'הבוט של HEY Digital', group: 'סוכן AI באתר', description: 'בוט חכם שעונה מיד ומוביל לפנייה', location: '',
    info: ['עונה מיד ומציע כפתורי תשובה', 'מזהה את התהליך שמבזבז זמן בעסק', 'קישור ישיר לוואטסאפ מתוך השיחה'],
    domain: 'heydigital.co.il', url: null, path: '/solutions/ai-agents', image: bot, phone: botPhone, screen: botScreen,
  },
  {
    name: 'מערכת CRM', group: 'CRM מותאם', description: 'ניהול לידים, לקוחות ותשלומים במקום אחד', location: '',
    info: ['דשבורד עם הכנסות, עסקאות ולקוחות פעילים', 'רשימת לידים עם סטטוס, מקור ומעקב', 'יומן ומשימות, הכנסות והוצאות'],
    domain: 'HEY CRM', url: null, path: '/solutions/crm-automation', image: crm, phone: null, screen: null,
  },
  {
    name: 'אוטומציות Make', group: 'אוטומציה', description: 'תרחישים שמחברים בין המערכות של העסק', location: '',
    info: ['חיבור בין CRM, אתרים, טלגרם ו-Gmail', 'ניוזלטר שבועי שיוצא לבד', 'אוטומציית שיווק ופוסטים'],
    domain: 'Make', url: null, path: '/solutions/workflow-automation', image: automation, phone: null, screen: null,
  },
];

export const WORK_IMAGES = WORK.filter((w) => w.url).map((w) => w.image as string);

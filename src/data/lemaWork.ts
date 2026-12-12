import prachei from '@/assets/work/prachei.webp';
import pracheiPhone from '@/assets/work/prachei-phone.webp';
import pracheiScreen from '@/assets/work/prachei-screen.webp';
import parquetop from '@/assets/work/parquetop.webp';
import parquetopPhone from '@/assets/work/parquetop-phone.webp';
import parquetopScreen from '@/assets/work/parquetop-screen.webp';
import anton from '@/assets/work/anton.webp';
import antonPhone from '@/assets/work/anton-phone.webp';
import antonScreen from '@/assets/work/anton-screen.webp';

export interface LemaWork {
  name: string;
  group: string;
  description: string;
  info: string[];
  location: string;
  domain: string;
  url: string | null;
  image: string | null; // null = slot waiting for a screenshot
  phone: string | null;
  screen: string | null; // full-resolution phone screenshot used by the open transition
}

export const WORK: LemaWork[] = [
  {
    name: "פרחי ד' יתברך", group: 'חנות אונליין', description: 'חנות לזרי פרחים ומתנות', location: 'משה שרת 4, חולון',
    info: ['קטלוג מוצרים עם מחירים ומבצעים', 'סידורי פרחים, מארזי מתנה, בלונים ושוקולד', 'משלוחים בחולון והסביבה'],
    domain: 'prachei-dyitbarach.co.il', url: 'https://prachei-dyitbarach.co.il/', image: prachei, phone: pracheiPhone, screen: pracheiScreen,
  },
  {
    name: 'PARQUETOP', group: 'אתר תדמית וקטלוג', description: 'פרקטים, שטיחים ו-PVC', location: 'האורגים 21, ביתן 15, חולון',
    info: ['קטלוג מוצרים וחיפויי קירות', 'בחירת גוון והדמיית פרקט', 'מדריכים וכפתור וואטסאפ'],
    domain: 'parquetop.co.il', url: 'https://www.parquetop.co.il/', image: parquetop, phone: parquetopPhone, screen: parquetopScreen,
  },
  {
    name: 'ANTON', group: 'אתר תדמית', description: 'מאמן כושר אישי בתל אביב', location: '',
    info: ['אתר באנגלית', 'שישה סוגי אימון: כוח, אגרוף, אירובי ועוד', 'קריאה לפעולה ליצירת קשר'],
    domain: 'anton-website-xi.vercel.app', url: 'https://anton-website-xi.vercel.app/', image: anton, phone: antonPhone, screen: antonScreen,
  },
  ...Array.from({ length: 6 }, (_, i) => ({
    name: `פרויקט ${i + 4}`, group: 'בקרוב', description: 'תמונה תתווסף בקרוב', location: '', info: [] as string[], domain: '', url: null, image: null, phone: null, screen: null,
  })),
];

export const WORK_IMAGES = WORK.filter((w) => w.image).map((w) => w.image as string);

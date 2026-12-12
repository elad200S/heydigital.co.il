import prachei from '@/assets/work/prachei.webp';
import pracheiPhone from '@/assets/work/prachei-phone.webp';
import parquetop from '@/assets/work/parquetop.webp';
import parquetopPhone from '@/assets/work/parquetop-phone.webp';
import anton from '@/assets/work/anton.webp';
import antonPhone from '@/assets/work/anton-phone.webp';

export interface LemaWork {
  name: string;
  group: string;
  description: string;
  info: string[];
  domain: string;
  url: string | null;
  image: string | null; // null = slot waiting for a screenshot
  phone: string | null;
}

export const WORK: LemaWork[] = [
  {
    name: "פרחי ד' יתברך", group: 'חנות אונליין', description: 'חנות לזרי פרחים ומתנות',
    info: ['קטלוג מוצרים עם מחירים ומבצעים', 'סידורי פרחים, מארזי מתנה, בלונים ושוקולד', 'משלוחים בחולון והסביבה'],
    domain: 'prachei-dyitbarach.co.il', url: 'https://prachei-dyitbarach.co.il/', image: prachei, phone: pracheiPhone,
  },
  {
    name: 'PARQUETOP', group: 'אתר תדמית וקטלוג', description: 'פרקטים, שטיחים ו-PVC',
    info: ['קטלוג מוצרים וחיפויי קירות', 'בחירת גוון והדמיית פרקט', 'מדריכים וכפתור וואטסאפ'],
    domain: 'parquetop.co.il', url: 'https://www.parquetop.co.il/', image: parquetop, phone: parquetopPhone,
  },
  {
    name: 'ANTON', group: 'אתר תדמית', description: 'מאמן כושר אישי בתל אביב',
    info: ['אתר באנגלית', 'שישה סוגי אימון: כוח, אגרוף, אירובי ועוד', 'קריאה לפעולה ליצירת קשר'],
    domain: 'anton-website-xi.vercel.app', url: 'https://anton-website-xi.vercel.app/', image: anton, phone: antonPhone,
  },
  ...Array.from({ length: 6 }, (_, i) => ({
    name: `פרויקט ${i + 4}`, group: 'בקרוב', description: 'תמונה תתווסף בקרוב', info: [] as string[], domain: '', url: null, image: null, phone: null,
  })),
];

export const WORK_IMAGES = WORK.filter((w) => w.image).map((w) => w.image as string);

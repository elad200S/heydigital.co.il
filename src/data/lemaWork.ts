import prachei from '@/assets/work/prachei.webp';
import parquetop from '@/assets/work/parquetop.webp';
import anton from '@/assets/work/anton.webp';

export interface LemaWork {
  name: string;
  group: string;
  description: string;
  domain: string;
  image: string | null; // null = slot waiting for a screenshot
}

export const WORK: LemaWork[] = [
  { name: "פרחי ד' יתברך", group: 'חנות אונליין', description: 'חנות לזרי פרחים ומתנות', domain: 'prachei-dyitbarach.co.il', image: prachei },
  { name: 'PARQUETOP', group: 'אתר תדמית וקטלוג', description: 'פרקטים, שטיחים ו-PVC', domain: 'parquetop.co.il', image: parquetop },
  { name: 'ANTON', group: 'אתר תדמית', description: 'מאמן כושר אישי בתל אביב', domain: 'anton-website-xi.vercel.app', image: anton },
  ...Array.from({ length: 6 }, (_, i) => ({ name: `פרויקט ${i + 4}`, group: 'בקרוב', description: 'תמונה תתווסף בקרוב', domain: '', image: null })),
];

export const WORK_IMAGES = WORK.filter((w) => w.image).map((w) => w.image as string);

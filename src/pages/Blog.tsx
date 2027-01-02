import { Link } from 'react-router-dom';
import { useRef } from 'react';
import {
  Zap, Bot, Settings, BookOpen, Globe, Megaphone, GitBranch,
  TrendingUp, Building2, FileText, Layers, Database, Sparkles,
} from 'lucide-react';
import { useContactPopup } from '@/contexts/ContactPopupContext';
import { SEOHead, BreadcrumbSchema } from '@/lib/seo';
import LemaInk from '@/components/lema/LemaInk';
import { usePageMotion } from '@/components/lema/usePageMotion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/sections/Footer';
import Section from '@/components/Section';

const categories = [
  { label: 'אוטומציה', icon: Zap, color: 'bg-primary/10 text-primary' },
  { label: 'סוכני AI', icon: Bot, color: 'bg-secondary/10 text-secondary' },
  { label: 'מערכות עסקיות', icon: Settings, color: 'bg-accent/10 text-accent' },
  { label: 'מדריכים', icon: BookOpen, color: 'bg-primary/10 text-primary' },
];

// Every category string used across `articles`, mapped to a tile icon + soft
// brand color — keeps the list scannable without needing a unique photo per
// article (there are 90+ and fabricating cover images isn't an option).
const CATEGORY_TILE: Record<string, { icon: typeof Zap; color: string }> = {
  'בניית אתרים':      { icon: Globe,      color: 'bg-primary/10 text-primary' },
  'שיווק דיגיטלי':    { icon: Megaphone,  color: 'bg-accent/10 text-accent' },
  'שיווק':            { icon: Megaphone,  color: 'bg-accent/10 text-accent' },
  'אוטומציה':         { icon: Zap,        color: 'bg-primary/10 text-primary' },
  'אוטומציה-ענף':     { icon: Building2,  color: 'bg-primary/10 text-primary' },
  'אוטומציה לתוכן':   { icon: FileText,   color: 'bg-secondary/10 text-secondary' },
  'סוכני AI':         { icon: Bot,        color: 'bg-secondary/10 text-secondary' },
  'כלי אוטומציה':     { icon: Settings,   color: 'bg-accent/10 text-accent' },
  'כלי No-Code':      { icon: Layers,     color: 'bg-accent/10 text-accent' },
  'גשר':              { icon: GitBranch,  color: 'bg-primary/10 text-primary' },
  'מגמות AI':         { icon: TrendingUp, color: 'bg-secondary/10 text-secondary' },
  'שדרוג דיגיטלי':    { icon: Sparkles,   color: 'bg-accent/10 text-accent' },
  'מדריכים':          { icon: BookOpen,   color: 'bg-primary/10 text-primary' },
  'מערכות עסקיות':    { icon: Database,   color: 'bg-primary/10 text-primary' },
};
const DEFAULT_TILE = { icon: Zap, color: 'bg-primary/10 text-primary' };

const articles = [
  {
    title: 'שיווק TikTok לעסקים — אסטרטגיה שעובדת ב-2026',
    category: 'שיווק דיגיטלי',
    excerpt: 'שיווק TikTok לעסקים בישראל: לפי איגוד האינטרנט, 59% מהישראלים כבר בטיקטוק, אבל שימוש יומיומי צנח מ-55% ל-34% ב-2026 — מה זה אומר לאסטרטגיה, כמה זה עולה, ואיך בונים תוכן שממיר ללידים.',
    readTime: '11 דקות קריאה',
    href: '/blog/tiktok-business-strategy',
  },
  {
    title: 'אתר תדמית למשרד אדריכלים ועיצוב פנים — מה חייב להיות בו ב-2026',
    category: 'בניית אתרים',
    excerpt: 'אתר אדריכל או אתר מעצב פנים חייב תיק עבודות, תהליך עבודה ברור וטופס שממיר — לפי Archmark ו-BQE, 85% מאתרי משרדי אדריכלים מקבלים ציון נמוך מ-60, וכמעט 90% מהלידים של משרד אחד מגיעים כיום דרך האתר בלבד.',
    readTime: '12 דקות קריאה',
    href: '/blog/architect-interior-design-website',
  },
  {
    title: 'HubSpot לעסקים ישראלים — האם שווה ב-2026?',
    category: 'כלי אוטומציה',
    excerpt: 'HubSpot לעסקים ישראלים: החבילה החינמית מוגבלת מ-2026 לשני משתמשים בלבד, ותוכנית Professional מגיעה עד כ-1,300 דולר לחודש — מחירים אמיתיים, יתרונות, חסרונות והשוואה מול Monday ו-Pipedrive.',
    readTime: '13 דקות קריאה',
    href: '/blog/hubspot-israel-review',
  },
  {
    title: 'חנות בגדים אונליין — איך בונים חנות אופנה שממירה ב-2026',
    category: 'בניית אתרים',
    excerpt: 'חנות בגדים אונליין: לפי כלכליסט קניות הלבשה והנעלה בכרטיסי אשראי עלו ב-17.1% ביוני-אוגוסט 2026, ו-McKinsey מצאה ש-70% מההחזרות נובעות מבעיות מידה — כמה עולה חנות אופנה דיגיטלית ואיך בונים אותה נכון.',
    readTime: '13 דקות קריאה',
    href: '/blog/fashion-ecommerce-guide',
  },
  {
    title: 'ניהול מדיה חברתית אוטומטי — כלים ואסטרטגיה ב-2026',
    category: 'שיווק דיגיטלי',
    excerpt: 'ניהול מדיה חברתית אוטומטי: לפי HubSpot 94% מהמשווקים כבר משתמשים ב-AI ברשתות החברתיות, ולפי Capterra עד 48% מהתוכן החברתי יהיה מופק ב-AI כבר ב-2026 — אילו כלים לבחור וכמה זה עולה לעסק קטן בישראל.',
    readTime: '13 דקות קריאה',
    href: '/blog/social-media-automation',
  },
  {
    title: 'אתר ספא ומרכז טיפולים — מה מושך לקוחות ב-2026?',
    category: 'בניית אתרים',
    excerpt: 'אתר ספא שממיר: לפי Zenoti בין 38% ל-58% מההזמנות בספא המובילים מגיעות אונליין, ו-67% מהצרכנים מעדיפים להזמין תור דיגיטלית על פני חיוג — מה חייב להיות באתר כדי לא להפסיד את הרוב הזה.',
    readTime: '12 דקות קריאה',
    href: '/blog/spa-wellness-website',
  },
  {
    title: 'Monday אוטומציות — מה באמת אפשר לעשות, כמה זה עולה ואיפה נגמרת המכסה?',
    category: 'כלי אוטומציה',
    excerpt: 'Monday אוטומציות: תוכנית Standard מוגבלת ל-250 פעולות אוטומציה בחודש בלבד לפי מרכז התמיכה הרשמי, ומחירי monday.com עלו בדצמבר 2026 — כמה זה עולה בפועל לעסק קטן ואיך מחברים לוואטסאפ ו-CRM.',
    readTime: '13 דקות קריאה',
    href: '/blog/monday-automations-guide',
  },
  {
    title: 'שדרוג העסק בלי לשכור עוד עובדים — מה באמת אפשר לאטמט במקום לגייס?',
    category: 'שדרוג דיגיטלי',
    excerpt: 'שדרוג העסק בלי לשכור עוד עובדים: עובד שכיר עולה למעסיק כ-1.59 מהברוטו ב-2026 בישראל לפי מחשבון עלות מעביד, וכ-75% מהעסקים הקטנים מתכננים להעביר פונקציה ל-AI במקום לגייס אליה — אילו תהליכים לאטמט קודם.',
    readTime: '13 דקות קריאה',
    href: '/blog/business-upgrade-without-hiring',
  },
  {
    title: 'אתר תדמית לפסיכולוג וקואצ\'ר — מה באמת ממיר לקוחות?',
    category: 'בניית אתרים',
    excerpt: 'אתר תדמית לפסיכולוג וקואצ\'ר שממיר: לפי סקר בקרב 361 פסיכולוגים כ-68% מעריכים המתנה של חצי שנה ומעלה בציבורי, ושיעור ההמרה הממוצע באתר עסקי ב-2026 הוא כ-2.9% — מה חייב להיות בעמוד הבית וכמה זה עולה.',
    readTime: '11 דקות קריאה',
    href: '/blog/psychologist-coach-website',
  },
  {
    title: 'ייעול עסקי דיגיטלי — אילו KPIs אפשר לשפר עם אוטומציה',
    category: 'שדרוג דיגיטלי',
    excerpt: 'ייעול עסקי דיגיטלי ב-2026: כ-60% מיזמי אוטומציה מדווחים על ROI חיובי תוך 12 חודשים לפי Kissflow, וכ-73% ממנהלי IT ראו קיצור של כמחצית בזמן התהליך — אילו KPIs באמת משתפרים וכמה זה עולה.',
    readTime: '11 דקות קריאה',
    href: '/blog/digital-business-optimization',
  },
  {
    title: 'אוטומציה לאיקומרס — 7 תהליכים שחייבים לאטמט',
    category: 'אוטומציה',
    excerpt: 'אוטומציה לאיקומרס ב-2026: כ-70% מהעגלות נטושות לפי Baymard, ושוק האוטומציה לקמעונאות צפוי להגיע ל-31.21 מיליארד דולר לפי Fortune Business Insights — 7 תהליכים קונקרטיים שכל חנות אונליין צריכה לאטמט ראשון.',
    readTime: '10 דקות קריאה',
    href: '/blog/ecommerce-automation-processes',
  },
  {
    title: 'בניית אתר לעסק קטן — כמה עולה ומה מקבלים בפועל ב-2026?',
    category: 'בניית אתרים',
    excerpt: 'עלות בניית אתר לעסק קטן ב-2026: טווח של 500-15,000 ש"ח לפי Globes, תלוי אם בוחרים בונה אתרים, פרילנסר, סוכנות או אתר שנבנה עם AI — כל ההבדלים במחיר ובזמן.',
    readTime: '11 דקות קריאה',
    href: '/blog/small-business-website-cost',
  },
  {
    title: 'טרנספורמציה דיגיטלית לעסקים — מאיפה מתחילים',
    category: 'שדרוג דיגיטלי',
    excerpt: 'טרנספורמציה דיגיטלית לעסקים קטנים ב-2026: רק 48% מהיוזמות הדיגיטליות עומדות ביעדים שלהן לפי Gartner, אבל לעסקים עם פחות מ-100 עובדים סיכויי הצלחה גבוהים פי 2.7 לפי McKinsey — כמה זה עולה בישראל ומאיפה בדיוק מתחילים.',
    readTime: '10 דקות קריאה',
    href: '/blog/digital-transformation-guide',
  },
  {
    title: 'Email Marketing לעסקים ישראלים — מדריך מלא',
    category: 'שיווק דיגיטלי',
    excerpt: 'Email Marketing לעסקים ישראלים ב-2026: עלות של 50$-400$ בחודש לפלטפורמה לפי Hostinger, ו-70% ממנהלי השיווק מקבלים לפחות 10$ על כל דולר לפי Litmus — כמה זה עולה, איזה כלי לבחור, ואיך לא להפר את חוק הספאם הישראלי.',
    readTime: '10 דקות קריאה',
    href: '/blog/email-marketing-israel-guide',
  },
  {
    title: 'אתר תדמית ליועץ פיננסי — מה הלקוח מחפש?',
    category: 'בניית אתרים',
    excerpt: 'אתר תדמית יועץ פיננסי ב-2026: שיעור המרה ממוצע של 0.5%-1.5% בלבד (עד 8% באתרים מאופטמים לפי OJay Media), ו-58% מהתנועה ממובייל שממירה בחצי מהשיעור של דסקטופ — מה הלקוח באמת מחפש ואיך בונים אתר שממיר.',
    readTime: '13 דקות קריאה',
    href: '/blog/financial-advisor-website',
  },
  {
    title: 'פרסום בפייסבוק לעסקים — מה עובד ב-2026?',
    category: 'שיווק דיגיטלי',
    excerpt: 'פרסום בפייסבוק לעסקים ב-2026: עלות קליק ממוצעת של כ-0.60$-0.62$ וכ-8.23 מיליון משתמשים בישראל לפי NapoleonCat, אבל Advantage+ שינה את הדרך הנכונה להריץ קמפיין — מה עובד בפועל ומה לא.',
    readTime: '12 דקות קריאה',
    href: '/blog/facebook-ads-business-2026',
  },
  {
    title: 'WooCommerce vs Shopify — מה עדיף לחנות ישראלית?',
    category: 'בניית אתרים',
    excerpt: 'WooCommerce vs Shopify ב-2026: Shopify עולה 39$-399$ לחודש וכולל אחסון ומערכת קופה מובנית, ול-WooCommerce יש יותר חנויות פעילות בעולם (4.08 מיליון לפי StoreLeads) אבל דורש אחסון ותחזוקה נפרדים — מה מתאים לחנות ישראלית?',
    readTime: '12 דקות קריאה',
    href: '/blog/woocommerce-vs-shopify-israel',
  },
  {
    title: 'חיבור מערכות לעסק — CRM, וואטסאפ ויומן ביחד',
    category: 'אוטומציה',
    excerpt: 'חיבור מערכות לעסק בין CRM, וואטסאפ ויומן: עובדי ידע מבזבזים כ-12 שעות בשבוע על חיפוש מידע מפוזר לפי Forrester, וטווחי מחירים אמיתיים לחיבור בישראל ב-2026 — ₪79 עד ₪2,500 לחודש בהתאם למורכבות.',
    readTime: '10 דקות קריאה',
    href: '/blog/business-systems-integration',
  },
  {
    title: 'Google Ads לעסקים קטנים — מאיפה מתחילים ב-2026',
    category: 'שיווק דיגיטלי',
    excerpt: 'Google Ads לעסקים קטנים ב-2026: כמה עולה קליק (בין 1.63 ל-9.87 דולר לפי ענף לפי WordStream/LocaliQ), איזה תקציב חודשי הגיוני, ומה ה-ROI הריאלי שאפשר לצפות לו לפני שמתחילים לפרסם בגוגל.',
    readTime: '10 דקות קריאה',
    href: '/blog/google-ads-small-business',
  },
  {
    title: 'אתר תדמית לרופא — מה חייב להיות ומה ממיר לידים',
    category: 'בניית אתרים',
    excerpt: 'אתר תדמית לרופא ב-2026: 84% מהמטופלים בודקים ביקורות אונליין לפני בחירת רופא לפי מחקר rater8, ותזכורות SMS אוטומטיות מצמצמות היעדרויות מתורים בעד 38% לפי מחקר מבוקר של אימפריאל קולג׳ לונדון.',
    readTime: '11 דקות קריאה',
    href: '/blog/doctor-website-guide',
  },
  {
    title: 'סוכן AI חכם לעסק — מה ההבדל מבוט רגיל?',
    category: 'סוכני AI',
    excerpt: 'סוכן חכם לעסק מול בוט רגיל: בוט עונה לפי תסריט קבוע, סוכן AI מתחבר למערכות ומבצע משימה שלמה בעצמו. מחירים בישראל ב-2026, נתוני אימוץ (40% מהאפליקציות העסקיות עד סוף השנה לפי Gartner) ומתי כל אחד מתאים.',
    readTime: '11 דקות קריאה',
    href: '/blog/smart-ai-agent-vs-bot',
  },
  {
    title: 'דף נחיתה שממיר — מה חייב להיות בו ב-2026',
    category: 'בניית אתרים',
    excerpt: 'דף נחיתה שממיר ב-2026: שיעור ההמרה החציוני הוא כ-6.6% לפי Unbounce, אבל מה שבאמת מבדיל דף שממיר מדף שרק נראה טוב הוא מטרה אחת, CTA גלוי וחיבור מהיר ל-CRM אחרי מילוי הטופס.',
    readTime: '12 דקות קריאה',
    href: '/blog/landing-page-conversion-guide',
  },
  {
    title: 'שיווק בוואטסאפ לעסקים — 10 אסטרטגיות שעובדות ב-2026',
    category: 'שיווק דיגיטלי',
    excerpt: 'שיווק בוואטסאפ עובד כי 99% מהישראלים נמצאים בערוץ הזה — 10 אסטרטגיות מעשיות, עלויות מעודכנות לפי תעריפי Meta ל-2026, והכללים החוקיים שחובה להכיר לפני שליחת קמפיין.',
    readTime: '11 דקות קריאה',
    href: '/blog/whatsapp-marketing-strategies',
  },
  {
    title: 'Shopify ישראל — מדריך פתיחת חנות 2026',
    category: 'בניית אתרים',
    excerpt: 'Shopify ישראל: מדריך מלא לפתיחת חנות ב-2026 — מחירים מעודכנים (39$-2,300$ לחודש), עמלות סליקה כי Shopify Payments לא נתמך בישראל, שלבי הקמה, ויתרונות וחסרונות שחשוב להכיר לפני שמתחילים.',
    readTime: '10 דקות קריאה',
    href: '/blog/shopify-israel-guide',
  },
  {
    title: 'פתרונות דיגיטליים לעסקים — מה קיים ב-2026 וכמה זה עולה בפועל',
    category: 'שדרוג דיגיטלי',
    excerpt: 'פתרונות דיגיטליים לעסקים ב-2026: 56% מהעסקים הקטנים כבר משתמשים בכלי AI לפי סקר OnDeck, אבל 20% מהטרנספורמציות הדיגיטליות נכשלות. כמה זה עולה בישראל, איזה סבסוד ממשלתי קיים ומה ה-ROI הריאלי.',
    readTime: '11 דקות קריאה',
    href: '/blog/digital-solutions-business',
  },
  {
    title: 'אתר תדמית לעורך דין — מה לקוחות מחפשים ומה ממיר',
    category: 'בניית אתרים',
    excerpt: 'אתר תדמית עורך דין שלא ממיר הוא בזבוז של כל השקעת הפרסום — 39% מאתרי עורכי דין נכשלים בהמרת מבקרים ללידים. מדריך עלויות, שיעורי המרה אמיתיים ומה חייב להיות באתר תדמית לעורך דין ב-2026.',
    readTime: '11 דקות קריאה',
    href: '/blog/law-firm-website',
  },
  {
    title: 'Make.com אוטומציה — המדריך המלא לעסקים ישראלים ב-2026',
    category: 'כלי אוטומציה',
    excerpt: 'Make.com אוטומציה לעסקים ישראלים: מחירים מעודכנים ל-2026, השוואה אמיתית ל-Zapier ול-n8n, ודוגמאות מהשטח לתהליכים שכדאי לאטמט ראשון.',
    readTime: '11 דקות קריאה',
    href: '/blog/make-com-automation-guide',
  },
  {
    title: 'חנות אונליין או חנות פיזית — מה כדאי ומה משתלם לעסק שלכם?',
    category: 'בניית אתרים',
    excerpt: 'חנות אונליין דורשת הקמה זולה משמעותית מחנות פיזית, אבל רק 5.9% מהריטייל בישראל עובר דרך אונליין. מדריך עלויות אמיתי שעוזר להחליט מה משתלם לעסק שלכם.',
    readTime: '11 דקות קריאה',
    href: '/blog/online-vs-physical-store',
  },
  {
    title: 'אתר תדמית לעסק — למה זה קריטי ב-2026 ומה חייב להיות בו',
    category: 'בניית אתרים',
    excerpt: 'אתר תדמית לעסק הוא לא "נייס להיות" — עסקים עם אתר נתפסים כ-41% יותר אמינים מעסקים בלעדיו. מדריך פרקטי: עלויות הקמה בישראל, שיעור ההמרה הריאלי ו-7 אלמנטים שחייבים להיות באתר תדמית.',
    readTime: '11 דקות קריאה',
    href: '/blog/business-website-2026',
  },
  {
    title: 'חנות איקומרס — איך פותחים ומה חייב להיות בה ב-2026',
    category: 'בניית אתרים',
    excerpt: 'חנות איקומרס שלא ממירה שווה פחות מחנות שלא קיימת — מדריך פרקטי עם עלויות הקמה אמיתיות, שיעור ההמרה הממוצע ו-7 אלמנטים שחייבים להיות בכל חנות אונליין ב-2026.',
    readTime: '11 דקות קריאה',
    href: '/blog/ecommerce-store-guide-2026',
  },
  {
    title: 'בניית חנות איקומרס — AI מול Shopify מול WooCommerce, מדריך החלטה',
    category: 'כלי No-Code',
    excerpt: 'חנות איקומרס השוואה אמיתית בין AI מול Shopify מול WooCommerce: מחירים, נתוני שוק 2026 ומדריך החלטה פרקטי לבחירת הפלטפורמה הנכונה לקצב הצמיחה של העסק שלכם.',
    readTime: '11 דקות קריאה',
    href: '/blog/ecommerce-platform-decision-guide-2026',
  },
  {
    title: 'שיפור תהליכים עסקיים — 5 מקומות שכדאי להתחיל',
    category: 'אוטומציה',
    excerpt: 'שיפור תהליכים עסקיים לא דורש פרויקט ענק — חמישה מקומות קונקרטיים בעסק שבהם שיפור תהליכים נותן תוצאה מהירה ונמדדת, עם מחירים ונתוני ROI אמיתיים מ-2026.',
    readTime: '10 דקות קריאה',
    href: '/blog/business-process-improvement',
  },
  {
    title: 'מקרה בוחן: איך HEY Digital נבנתה על Lovable, Base44 ואוטומציה',
    category: 'גשר',
    excerpt: 'מקרה בוחן HEY Digital: האתר נבנה ב-Lovable, מערכת 0CAI הפנימית נבנתה ב-Base44, ואוטומציה מחברת ביניהם. ההחלטות, המחירים והטעויות האמיתיות שלנו מ-2026.',
    readTime: '11 דקות קריאה',
    href: '/blog/hey-digital-case-study-lovable-base44',
  },
  {
    title: 'Vibe Coding לבעלי עסקים — 5 דברים לדעת לפני שמתחילים לבד',
    category: 'מגמות AI',
    excerpt: 'Vibe Coding לעסקים נשמע קל, אבל יש מחיר חודשי אמיתי, סיכון אבטחה מתועד וטעויות נפוצות שכל בעל עסק חייב להכיר לפני שבונה אתר או מערכת לבד עם AI ב-2026.',
    readTime: '10 דקות קריאה',
    href: '/blog/vibe-coding-business-owners-guide',
  },
  {
    title: 'איך מודדים ROI על אתר ואוטומציה יחד, לא בנפרד',
    category: 'גשר',
    excerpt: 'ROI אתר ואוטומציה הוא לא שני מספרים נפרדים — מדריך מעשי למדידת החזר השקעה משולב, עם נוסחה, מדדים חודשיים ונתונים מ-2026 לעסקים ישראלים.',
    readTime: '10 דקות קריאה',
    href: '/blog/website-automation-combined-roi',
  },
  {
    title: 'אתר תדמית לאדריכל ומעצב פנים עם AI — פורטפוליו שבונה את עצמו',
    category: 'כלי No-Code',
    excerpt: 'אתר אדריכל AI ופורטפוליו AI שנבנה ב-Lovable יכול לעבור מתיאור לאתר עובד תוך שעה. כמה זה עולה בישראל ב-2026 לעומת מעצב, ומה חייב לבדוק לפני שמעלים פרויקטים של לקוחות.',
    readTime: '11 דקות קריאה',
    href: '/blog/ai-architect-portfolio-website',
  },
  {
    title: 'ניהול לידים אוטומטי — מהרגע שמגיעים עד הסגירה',
    category: 'אוטומציה',
    excerpt: 'ניהול לידים אוטומטי תופס כל פנייה מכל ערוץ ומגיב תוך דקות — לידים שמקבלים מענה בחמש דקות נסגרים בשיעור גבוה פי 9 מלידים שמחכים יום. מדריך מעשי עם מחירים לישראל 2026.',
    readTime: '11 דקות קריאה',
    href: '/blog/lead-management-automation',
  },
  {
    title: '5 אוטומציות שכל אתר Lovable או Base44 חייב ביום הראשון',
    category: 'גשר',
    excerpt: 'אוטומציות ל-Lovable ול-Base44 שחייבות לרוץ מהיום הראשון: מענה מיידי לליד, התראה לבעל העסק, סנכרון ל-CRM, פולו-אפ ודוח יומי — כולל מחירים ל-2026.',
    readTime: '10 דקות קריאה',
    href: '/blog/lovable-base44-day-one-automations',
  },
  {
    title: 'Base44 מול WordPress + Plugins — מתי לבנות ומתי לקנות תבנית',
    category: 'כלי No-Code',
    excerpt: 'Base44 מול WordPress: כמה עולה כל אפשרות בישראל ב-2026, 59,000 פלאגינים מול 20 אינטגרציות מובנות, ומתי כדאי לבנות אפליקציה עם AI ומתי לקנות תבנית WordPress מוכנה.',
    readTime: '11 דקות קריאה',
    href: '/blog/base44-vs-wordpress-plugins',
  },
  {
    title: 'אוטומציה לרופא שיניים — תזכורות, תורים ומעקב',
    category: 'אוטומציה-ענף',
    excerpt: 'אוטומציה לרופא שיניים מורידה no-show בכ-40% ומנהלת קביעת תור שיניים אוטומטית ב-WhatsApp. כמה זה עולה בישראל ב-2026, וכמה מרפאת שיניים ממוצעת חוסכת בשנה.',
    readTime: '10 דקות קריאה',
    href: '/blog/dental-clinic-automation',
  },
  {
    title: 'מהאתר לאוטומציה — מחברים טופס Lovable ל-CRM ולוואטסאפ תוך 10 דקות',
    category: 'גשר',
    excerpt: 'חיבור טופס Lovable ל-CRM ולוואטסאפ לוקח כ-10 דקות עבודה טכנית, אבל משנה לחלוטין את סיכויי הסגירה. מדריך שלב אחר שלב, מחירים בישראל ב-2026, ולמה מהירות התגובה קריטית.',
    readTime: '11 דקות קריאה',
    href: '/blog/lovable-form-to-crm-automation',
  },
  {
    title: 'דף נחיתה שנבנה ב-AI תוך שעה — האם הוא באמת ממיר?',
    category: 'כלי No-Code',
    excerpt: 'דף נחיתה AI שנבנה תוך שעה עם Lovable יכול להמיר טוב לא פחות מדף מעוצב מקצועי. נתוני המרה אמיתיים מ-2026, מחירים בישראל, ואיך בודקים אם הדף שלכם באמת עובד.',
    readTime: '10 דקות קריאה',
    href: '/blog/ai-landing-page-conversion-test',
  },
  {
    title: 'אוטומציה לאיש מכירות — פולו-אפ, לידים וסגירות',
    category: 'אוטומציה-ענף',
    excerpt: 'אוטומציה למכירות תופסת כל ליד שנשכח בין שיחה לשיחה — 80% מהעסקאות דורשות חמישה מעקבים ומעלה, אבל רוב הנציגים מוותרים אחרי ארבעה. כמה זה עולה וכמה זה שווה בפועל.',
    readTime: '10 דקות קריאה',
    href: '/blog/sales-person-automation',
  },
  {
    title: 'אינטגרציה CRM + וואטסאפ + מייל — המדריך המלא',
    category: 'אוטומציה',
    excerpt: 'אינטגרציה בין CRM, וואטסאפ ומייל מונעת אובדן לידים בין הערוצים. כמה זה עולה בישראל ב-2026, אילו טעויות שוברות אינטגרציות, ואיך זה נראה ביום-יום.',
    readTime: '11 דקות קריאה',
    href: '/blog/crm-whatsapp-email-integration',
  },
  {
    title: 'אתר תדמית עם AI מול חברת פיתוח — למי מהמקצועות זה מתאים',
    category: 'כלי No-Code',
    excerpt: 'אתר תדמית AI מספיק ל-90% מהעסקים הקטנים, אבל לא לכולם. מדריך מחירים בישראל ב-2026 ולאילו מקצועות דווקא כדאי חברת פיתוח.',
    readTime: '11 דקות קריאה',
    href: '/blog/ai-website-vs-development-agency',
  },
  {
    title: 'אוטומציה לסוכן ביטוח — לידים, מעקב וחידושים',
    category: 'אוטומציה-ענף',
    excerpt: 'אוטומציה לסוכן ביטוח תופסת ליד תוך דקות ושומרת על שיעור חידוש גבוה בפוליסות קיימות. כמה זה עולה, כמה זמן זה חוסך, ואיך זה נראה ביום-יום.',
    readTime: '10 דקות קריאה',
    href: '/blog/insurance-agent-automation',
  },
  {
    title: 'GitHub + Vercel + Lovable — הסטאק המלא לבניית מוצר דיגיטלי בלי צוות פיתוח',
    category: 'כלי No-Code',
    excerpt: 'סטאק GitHub Vercel Lovable מאפשר לבנות ולפרסם מוצר דיגיטלי בלי צוות פיתוח, בעלות של עשרות דולרים בחודש. איך זה עובד וכמה זה עולה ב-2026.',
    readTime: '12 דקות קריאה',
    href: '/blog/github-vercel-lovable-stack-guide',
  },
  {
    title: 'חנות איקומרס עם AI מול Shopify — מה משתלם ב-2026',
    category: 'כלי No-Code',
    excerpt: 'חנות איקומרס AI כמו Lovable זולה ומהירה יותר להקמה מ-Shopify, אבל לא מחליפה תשתית מסחר מלאה. השוואת מחיר, זמן הקמה ויכולות ל-2026.',
    readTime: '11 דקות קריאה',
    href: '/blog/ai-ecommerce-vs-shopify-2026',
  },
  {
    title: 'אוטומציה לרואה חשבון — דוחות, תזכורות וחשבוניות',
    category: 'אוטומציה-ענף',
    excerpt: 'אוטומציה לרואה חשבון חוסכת 10-15 שעות בשבוע ומטפלת אוטומטית בחובת מספר ההקצאה החדשה מ-2026. כמה זה עולה ואיך מתחילים.',
    readTime: '11 דקות קריאה',
    href: '/blog/accountant-automation',
  },
  {
    title: 'מיישם אוטומציה — מה לבקש ממנו ומה לא',
    category: 'אוטומציה',
    excerpt: 'מיישם אוטומציה: כמה זה עולה, אילו שאלות לשאול לפני שחותמים ואילו דגלים אדומים מעידים שכדאי לברוח. מדריך מלא לבעלי עסקים ב-2026.',
    readTime: '11 דקות קריאה',
    href: '/blog/automation-implementer-guide',
  },
  {
    title: 'בניית אתר עם AI (Lovable) מול שכירת פרילנסר — עלות וזמן אמיתיים 2026',
    category: 'כלי No-Code',
    excerpt: 'Lovable מול פרילנסר: השוואת מחירים אמיתית לבניית אתר עם AI מול פרילנסר בישראל ב-2026, כולל זמני בנייה ומתי דווקא כדאי ליווי מקצועי.',
    readTime: '13 דקות קריאה',
    href: '/blog/lovable-vs-freelancer-cost-comparison',
  },
  {
    title: 'Supabase מול Base44 — איזה Backend מתאים לעסק שלך',
    category: 'כלי No-Code',
    excerpt: 'Supabase מול Base44: השוואת מחירים, בעלות על נתונים ורמת שליטה טכנית. מדריך מעשי לבחירת ה-Backend הנכון לעסק שלכם ב-2026.',
    readTime: '12 דקות קריאה',
    href: '/blog/supabase-vs-base44-backend-guide',
  },
  {
    title: 'איך AI כותב תוכן שגוגל אוהב בלי להיראות מזויף — 7 כללים',
    category: 'אוטומציה לתוכן',
    excerpt: 'תוכן AI לגוגל ב-2026: מה גוגל באמת מעניש, כמה מאמרי AI אפשר לפרסם בשבוע בלי לפגוע ב-SEO, וכמה עולה לעסק ישראלי להטמיע כתיבת תוכן עם AI נכון.',
    readTime: '11 דקות קריאה',
    href: '/blog/ai-content-writing-google-rules',
  },
  {
    title: 'אינטגרציה בין מערכות — חיבור הכלים שכבר יש לך',
    category: 'אוטומציה',
    excerpt: 'אינטגרציה בין מערכות מחברת CRM, וואטסאפ ויומן למקום אחד ומפסיקה זרימת מידע ידנית. כמה זה עולה בישראל ב-2026, ומה ה-ROI האמיתי של חיבור נכון.',
    readTime: '11 דקות קריאה',
    href: '/blog/systems-integration-guide',
  },
  {
    title: 'אוטומציה לסלון יופי — תזכורות, תורים ולידים',
    category: 'אוטומציה-ענף',
    excerpt: 'אוטומציה לסלון יופי מורידה no-show בעשרות אחוזים ותופסת לידים שהיום נעלמים. מדריך מלא: כמה זה עולה בישראל ב-2026 ומה ההבדל מעובדת קבלה נוספת.',
    readTime: '12 דקות קריאה',
    href: '/blog/beauty-salon-automation',
  },
  {
    title: 'GEO — אופטימיזציה למנועי AI כמו ChatGPT ו-Gemini: המדריך הראשון בעברית',
    category: 'אוטומציה לתוכן',
    excerpt: 'GEO הוא הקידום למנועי AI כמו ChatGPT וג\'מיני — לא רק לגוגל. מדריך מלא: איך זה שונה מ-SEO, כמה זה עולה בישראל ב-2026, ואילו טכניקות באמת משפרות נראות.',
    readTime: '11 דקות קריאה',
    href: '/blog/geo-generative-engine-optimization-guide',
  },
  {
    title: 'מערכות אוטומציה לעסקים — איך בוחרים נכון',
    category: 'אוטומציה',
    excerpt: 'מדריך לבחירת מערכות אוטומציה לעסקים ב-2026: השוואת Make, Zapier ו-n8n, מחירים אמיתיים בישראל וקריטריונים שבאמת קובעים איזה כלי אוטומציה מתאים.',
    readTime: '12 דקות קריאה',
    href: '/blog/automation-systems-comparison',
  },
  {
    title: 'אוטומציה לבלוג ותוכן שיווקי — איך עסק מפרסם כל יום בלי צוות תוכן',
    category: 'אוטומציה לתוכן',
    excerpt: 'אוטומציה לבלוג ותוכן שיווקי: איך עסק מפרסם תוכן איכותי כל יום בלי לשכור צוות תוכן — מחירים אמיתיים, כלים וסטטיסטיקות AI מ-2026.',
    readTime: '11 דקות קריאה',
    href: '/blog/blog-content-automation-guide',
  },
  {
    title: 'ייעול תהליכים בעסק — 7 צעדים פרקטיים שעובדים',
    category: 'אוטומציה',
    excerpt: 'ייעול תהליכים בעסק ב-7 צעדים: איך ממפים תהליך, מזהים צוואר בקבוק ובוחרים אוטומציה נכונה — כולל מחירי ייעוץ אמיתיים בישראל ונתוני ROI מוכחים.',
    readTime: '11 דקות קריאה',
    href: '/blog/business-process-optimization',
  },
  {
    title: 'Lovable מול Base44 מול פיתוח קלאסי — מה הכי מתאים לעסק שלך ב-2026',
    category: 'כלי No-Code',
    excerpt: 'השוואת Lovable מול Base44 מול פיתוח קלאסי: מחירים, בעלות על קוד, תמיכה בעברית וזמן פיתוח. מדריך מלא לבחירת הכלי הנכון לעסק שלכם ב-2026.',
    readTime: '12 דקות קריאה',
    href: '/blog/lovable-vs-base44-vs-custom-dev',
  },
  {
    title: 'Vibe Coding — מה זה ולמה זה משנה איך עסקים בונים אתרים ומערכות ב-2026',
    category: 'מגמות AI',
    excerpt: 'Vibe Coding — תכנות בשיחה עם AI בשפה טבעית — הפך לשוק של 4.7 מיליארד דולר עם 92% מהמפתחים משתמשים בו יומיומית. מה זה, כמה זה עולה, ומה הסיכונים ב-2026.',
    readTime: '12 דקות קריאה',
    href: '/blog/what-is-vibe-coding-guide',
  },
  {
    title: 'Lovable — איך בונים אתר או אפליקציה עם AI בלי לכתוב שורת קוד',
    category: 'כלי No-Code',
    excerpt: 'Lovable היא פלטפורמת AI ששווה 6.6 מיליארד דולר ומייצרת אתר או אפליקציה מקוד React אמיתי מתיאור בעברית. מדריך מלא: איך זה עובד, כמה זה עולה ב-2026, ומה הסיכונים שצריך להכיר.',
    readTime: '11 דקות קריאה',
    href: '/blog/lovable-ai-website-builder-guide',
  },
  {
    title: 'Base44 — הסטארטאפ הישראלי שWix קנתה ב-80 מיליון $, ואיך בונים עליו מערכת לעסק',
    category: 'כלי No-Code',
    excerpt: 'מאור שלמה בנה את Base44 לבד תוך חצי שנה, ומכר ל-Wix ב-$80 מיליון. מדריך מלא: כמה זה עולה, איך בונים CRM עליו, והשוואה מול Lovable.',
    readTime: '12 דקות קריאה',
    href: '/blog/base44-israeli-startup-guide',
  },
  {
    title: 'סוכן AI לעסק — כל מה שצריך לדעת לפני שמתחילים',
    category: 'סוכני AI',
    excerpt: '28% מהעסקים בישראל כבר משתמשים ב-AI, אבל 90% מהעסקים הקטנים עוד לא. מדריך מעשי: מה זה סוכן AI, כמה זה עולה, ומתי שווה להשקיע.',
    readTime: '11 דקות קריאה',
    href: '/blog/ai-agent-business-guide',
  },
  {
    title: 'אוטומציה עסקית — המדריך המלא לבעלי עסקים ב-2026',
    category: 'אוטומציה',
    excerpt: '82% מהעסקים הקטנים כבר משתמשים באוטומציה. איך מזהים מה לאטמט קודם, כמה זה עולה בשקלים, ומתי צריך מיישם — מדריך מעשי עם נתונים ממקורות.',
    readTime: '8 דקות קריאה',
    href: '/blog/business-automation-guide-2026',
  },
  {
    title: 'Zapier — כל מה שצריך לדעת לפני שמשתמשים',
    category: 'כלי אוטומציה',
    excerpt: 'Zapier מחבר 7,000+ אפליקציות ומאפשר אוטומציה בלי קוד. מדריך מלא: מה זה Zapier, כמה זה עולה, ומתי כדאי לבחור בו לעסק שלכם.',
    readTime: '10 דקות קריאה',
    href: '/blog/zapier-complete-guide',
  },
  {
    title: 'WhatsApp Business API — מדריך התחלה מלא 2026',
    category: 'אוטומציה',
    excerpt: 'WhatsApp Business API מאפשר שליחת הודעות בקנה מידה גדול, אוטומציה מלאה וחיבור ל-CRM. מחירים, דרישות ומה שונה מאפליקציית WhatsApp רגילה.',
    readTime: '10 דקות קריאה',
    href: '/blog/whatsapp-business-api-guide',
  },
  {
    title: 'אוטומציה לחינוך ומכירת קורסים — מהרשמה ועד מכירה',
    category: 'שיווק',
    excerpt: 'אוטומציה לקורסים מגדילה המרות ב-40-60% ומשפרת השלמת קורסים ב-30-50%. מדריך מלא ממכירה ועד שימור תלמידים.',
    readTime: '10 דקות קריאה',
    href: '/blog/course-sales-automation',
  },
  {
    title: 'ROI של אוטומציה — איך מחשבים כמה חסכת?',
    category: 'מדריכים',
    excerpt: '60% מהארגונים מחזירים את ההשקעה באוטומציה תוך 12 חודשים. מדריך מעשי לחישוב ROI עם נוסחה, דוגמאות ומחשבון להורדה.',
    readTime: '10 דקות קריאה',
    href: '/blog/automation-roi-calculator',
  },
  {
    title: 'אוטומציה לעסק ניהול אירועים — מA עד Z',
    category: 'אוטומציה',
    excerpt: 'מנהל אירועים חוסך 3 שעות ביום עם אוטומציה: תיאום ספקים, תשלומים, תקשורת לקוחות — הכל על אוטופיילוט. מדריך מלא לעסק ניהול אירועים.',
    readTime: '10 דקות קריאה',
    href: '/blog/events-management-automation',
  },
  {
    title: 'איך AI Agent מחליף עובד שלם — בצורה אחראית',
    category: 'סוכני AI',
    excerpt: 'AI Agent עולה ₪650 לחודש לעומת עובד ב-₪7,000-10,000. מדריך לבעלי עסקים: אילו תפקידים AI יכול לבצע, מה הגבולות, וכיצד עושים זאת נכון.',
    readTime: '10 דקות קריאה',
    href: '/blog/ai-agent-replaces-employee',
  },
  {
    title: 'n8n — המדריך המלא לעסקים בישראל 2026',
    category: 'כלי אוטומציה',
    excerpt: 'n8n הוא כלי האוטומציה הגדל הכי מהר בישראל — קוד פתוח, 500+ אינטגרציות, ויכול לפעול בחינם. כל מה שצריך לדעת לפני שמתחילים.',
    readTime: '10 דקות קריאה',
    href: '/blog/n8n-guide-israel',
  },
  {
    title: 'אוטומציה למסעדות — הזמנות, תזכורות ומשובים',
    category: 'אוטומציה',
    excerpt: 'בוט הזמנות שולחן WhatsApp, תזכורות שמורידות no-show ב-40%, ופולו-אפ שמגדיל הזמנות חוזרות ב-27%. המדריך המלא לאוטומציה במסעדות.',
    readTime: '10 דקות קריאה',
    href: '/blog/restaurant-automation',
  },
  {
    title: 'Chatbot לאתר עסקי — כמה זה שווה ב-2026?',
    category: 'סוכני AI',
    excerpt: 'מדריך מחירים ו-ROI לצ\'אטבוט לאתר עסקי: ₪200-20,000+, ROI תוך 3-6 חודשים, ו-40% חיסכון בעלויות שירות לקוחות.',
    readTime: '10 דקות קריאה',
    href: '/blog/website-chatbot-guide',
  },
  {
    title: 'אוטומציה לקליניקות — קביעת תורים בלי מזכירה',
    category: 'אוטומציה',
    excerpt: 'אוטומציה לקליניקה מצמצמת no-show ב-40% ועולה ₪300-1,000 לחודש — שבר ממחיר מזכירה. המדריך המלא לקביעת תורים אוטומטית.',
    readTime: '10 דקות קריאה',
    href: '/blog/clinic-automation',
  },
  {
    title: 'בינה מלאכותית לעסקים קטנים — מאיפה מתחילים?',
    category: 'סוכני AI',
    excerpt: '39% מהעסקים הישראליים כבר משתמשים ב-AI. מדריך מעשי לעסקים קטנים: מה AI עושה, כמה זה עולה, ואיפה להתחיל בלי לבזבז כסף.',
    readTime: '10 דקות קריאה',
    href: '/blog/ai-for-small-business',
  },
  {
    title: 'אוטומציה לנדל"ן — 5 תהליכים שחוסכים שעות בשבוע',
    category: 'אוטומציה',
    excerpt: '40% מהלידים בנדל"ן נאבדים ללא מענה מהיר. גלו 5 תהליכי אוטומציה שמגדילים המרות ב-60% וחוסכים 15-20 שעות שבועיות.',
    readTime: '10 דקות קריאה',
    href: '/blog/real-estate-automation',
  },
  {
    title: 'בוט WhatsApp לעסקים — המדריך המלא 2026',
    category: 'אוטומציה',
    excerpt: 'כל מה שצריך לדעת על בוט WhatsApp לעסקים: איך עובד, מה עולה, מה אפשר לאטמט — ומה לא.',
    readTime: '6 דקות קריאה',
    href: '/blog/whatsapp-bot-guide',
  },
  {
    title: 'Make.com vs Zapier vs n8n — מה מתאים לעסק שלך?',
    category: 'כלי אוטומציה',
    excerpt: 'השוואה מעשית בין שלושת כלי האוטומציה הפופולריים ביותר: מחיר, יכולות וקלות שימוש.',
    readTime: '7 דקות קריאה',
    href: '/blog/automation-tools-comparison',
  },
  {
    title: 'תזכורות פגישות אוטומטיות — איך מורידים no-show ב-60%',
    category: 'אוטומציה',
    excerpt: 'תזכורת פגישה אוטומטית דרך WhatsApp מורידה ביטולים ב-40-60%. כך בונים את זה נכון.',
    readTime: '5 דקות קריאה',
    href: '/blog/appointment-reminder-automation',
  },
  {
    title: 'סוכן AI לשירות לקוחות — עונה 24/7 בלי לשכור עובד',
    category: 'סוכני AI',
    excerpt: '80% מהפניות לשירות לקוחות חוזרות על עצמן. סוכן AI מטפל בהן אוטומטית, כל הזמן.',
    readTime: '6 דקות קריאה',
    href: '/blog/ai-customer-service',
  },
  {
    title: 'CRM + WhatsApp — האינטגרציה שכל עסק ישראלי צריך',
    category: 'מערכות עסקיות',
    excerpt: 'חיבור CRM לWhatsApp מייצר תמונה שלמה על כל לקוח: שיחות, סטטוסים, עסקאות — במקום אחד.',
    readTime: '6 דקות קריאה',
    href: '/blog/crm-whatsapp-integration',
  },
  {
    title: 'אוטומציה שיווקית — מהליד הראשון ועד לסגירה',
    category: 'שיווק',
    excerpt: 'איך לבנות מסע לקוח אוטומטי שמסנן, מחמם וסוגר לידים — בלי לעסוק בכל אחד ידנית.',
    readTime: '7 דקות קריאה',
    href: '/blog/marketing-automation',
  },
  {
    title: '5 תהליכים שכל עסק קטן צריך לאטמט היום',
    category: 'אוטומציה',
    excerpt: 'סקירה של התהליכים העסקיים הנפוצים ביותר שבהם אוטומציה יכולה לחסוך עשרות שעות בשבוע.',
    readTime: '5 דקות קריאה',
    href: '/blog/5-automation-processes',
  },
  {
    title: 'סוכן AI לעסק: מתי זה שווה ומתי לא',
    category: 'סוכני AI',
    excerpt: 'מדריך מעשי שעוזר לבעלי עסקים להבין אם סוכן AI מתאים לעסק שלהם – ומה הציפיות הריאליות.',
    readTime: '7 דקות קריאה',
    href: '/blog/ai-agent-for-business',
  },
  {
    title: 'איך לבחור CRM שבאמת ישתמשו בו',
    category: 'מערכות עסקיות',
    excerpt: 'הבעיה לא הכלי – הבעיה היא ההטמעה. טיפים מעשיים לבחירת CRM שהצוות שלך באמת ישתמש בו.',
    readTime: '6 דקות קריאה',
    href: '/blog/how-to-choose-crm',
  },
  {
    title: 'WhatsApp לעסק: מה לאטמט ומה להשאיר אנושי',
    category: 'אוטומציה',
    excerpt: 'הערוץ הכי פעיל בישראל — אבל לא כל הודעה צריכה לצאת ממך אישית. מה כדאי לאטמט ומה לא.',
    readTime: '6 דקות קריאה',
    href: '/blog/whatsapp-automation',
  },
  {
    title: 'למה הלידים שלך לא סוגרים — ואיך פולו-אפ אוטומטי עוזר',
    category: 'אוטומציה',
    excerpt: 'רוב הלידים לא נעלמים כי הם לא מתאימים — הם נעלמים כי אף אחד לא חזר אליהם בזמן.',
    readTime: '5 דקות קריאה',
    href: '/blog/lead-follow-up',
  },
];

const Blog = () => {
  const mainRef = useRef<HTMLElement>(null);
  usePageMotion(mainRef);
  const { openPopup } = useContactPopup();
  return (
    <>
      <SEOHead
        title="בלוג אוטומציה עסקית | HEY Digital"
        description="מאמרים, מדריכים וטיפים על אוטומציה עסקית, סוכני AI, מערכות CRM ותהליכי עבודה חכמים."
        path="/blog"
      />
      <BreadcrumbSchema items={[
        { name: 'בית', path: '/' },
        { name: 'בלוג', path: '/blog' },
      ]} />

      <Navbar />
      <LemaInk />

      <main ref={mainRef} className="bg-background min-h-screen pt-16">
        <section className="pt-8 pb-20 md:py-28 relative overflow-hidden bg-gradient-to-b from-primary-light/50 to-background">
          <div className="container relative z-10">
            <div className="max-w-3xl" dir="rtl">
              <span
                className="inline-block px-3 py-1 rounded-md text-[11px] font-bold tracking-wide mb-6"
                style={{ background: 'hsl(220,15%,9%)', color: 'hsl(43,28%,95%)' }}
              >
                [ בלוג ]
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6" style={{ letterSpacing: '-0.02em' }}>תובנות על אוטומציה ובינה מלאכותית</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                מאמרים מעשיים, מדריכים וטיפים שיעזרו לך להבין איך אוטומציה ו-AI יכולים לשנות את העסק שלך.
              </p>
            </div>
          </div>
        </section>

        <Section id="categories">
          <div className="max-w-4xl">
            <h2 className="text-xl font-semibold text-foreground mb-6">קטגוריות</h2>
            <div className="flex flex-wrap gap-3 mb-12">
              {categories.map((cat, i) => (
                <div key={i} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card cursor-default">
                  <cat.icon className={`w-4 h-4 ${cat.color.split(' ')[1]}`} />
                  <span className="text-sm font-medium text-foreground">{cat.label}</span>
                </div>
              ))}
            </div>

            <h2 className="text-xl font-semibold text-foreground mb-6">מאמרים אחרונים</h2>
            <div className="space-y-6">
              {articles.map((article, index) => {
                const tile = CATEGORY_TILE[article.category] || DEFAULT_TILE;
                return (
                  <Link key={index} to={article.href}>
                    <article className="p-6 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all group cursor-pointer flex gap-5">
                      <div className={`hidden sm:flex flex-shrink-0 w-14 h-14 rounded-xl items-center justify-center ${tile.color}`}>
                        <tile.icon className="w-6 h-6" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="px-3 py-1 rounded-full bg-muted text-xs font-medium text-muted-foreground">{article.category}</span>
                          <span className="text-xs text-muted-foreground">{article.readTime}</span>
                        </div>
                        <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{article.excerpt}</p>
                        <p className="text-xs text-primary font-medium mt-4">קראו עוד ←</p>
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>

            {/* Cross-links */}
            <nav aria-label="קישורים קשורים" className="mt-12 p-8 bg-muted/30 rounded-xl border border-border">
              <p className="text-muted-foreground mb-4">מאמרים חדשים מתווספים באופן שוטף.</p>
              <div className="flex flex-wrap gap-4">
                <Link to="/solutions" className="text-sm text-primary hover:underline">ראו את הפתרונות שלנו →</Link>
                <button onClick={openPopup} className="text-sm text-primary hover:underline">שאלו אותנו ישירות →</button>
              </div>
            </nav>
          </div>
        </Section>

        <Footer />
      </main>
    </>
  );
};

export default Blog;

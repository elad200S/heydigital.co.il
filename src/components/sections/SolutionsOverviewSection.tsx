import { Link } from 'react-router-dom';
import { ArrowLeft, Globe, Search, Bot, MessageCircle, GitBranch, Workflow, Zap, Clapperboard } from 'lucide-react';
import RevealText from '@/components/RevealText';
import Section from '@/components/Section';

// Three pillars, mirroring the groups on /solutions. This replaces an 8-card
// scroll-jacked stack that consumed roughly 7x the viewport height in pure
// scroll distance for one homepage section — the single biggest contributor
// to the site feeling like disconnected blocks with no flow. Cards read in
// one glance instead, no pinning.
// One brand accent across all three pillars — identity now carried by the mono
// index number (matching HeroFloatingCards/FAQ/ProcessSection), not a color
// per card. Sparse, single-accent treatment instead of a rainbow of hues.
const PILLAR_ACCENT = 'hsl(174,78%,43%)';

const pillars = [
  {
    id: 'websites',
    index: '01',
    title: 'אתרים ונוכחות דיגיטלית',
    description: 'אתרים מהירים ומותאמים לעסק, מהתכנון ועד השקה — וקידום אורגני שמביא לידים בלי תלות בפרסום.',
    href: '/solutions#websites',
    icon: Globe,
    items: [
      { label: 'בניית אתרים', icon: Globe },
      { label: 'קידום אתרים (SEO)', icon: Search },
    ],
  },
  {
    id: 'automation',
    index: '02',
    title: 'אוטומציות למערכת CRM',
    description: 'חמש יכולות שעובדות כמערכת אחת — מעקב לידים, סוכני AI, WhatsApp, תהליכי עבודה ודוחות — כך שאף ליד לא נופל.',
    href: '/solutions#automation',
    icon: GitBranch,
    items: [
      { label: 'אוטומציית CRM', icon: GitBranch },
      { label: 'סוכני AI חכמים', icon: Bot },
      { label: 'אוטומציית WhatsApp', icon: MessageCircle },
      { label: 'תהליכי עבודה', icon: Workflow },
      { label: 'אוטומציה עסקית', icon: Zap },
    ],
  },
  {
    id: 'video-social',
    index: '03',
    title: 'סרטוני AI וסושיאל',
    description: 'תוכן קבוע לרשתות החברתיות, מופק בעזרת בינה מלאכותית — סרטונים קצרים ופוסטים לאינסטגרם, טיקטוק ופייסבוק, בלי צוות צילום בשטח.',
    href: '/solutions/ai-video-social',
    icon: Clapperboard,
    items: [
      { label: 'סרטוני AI וסושיאל', icon: Clapperboard },
    ],
  },
];

const PillarCard = ({ pillar }: { pillar: typeof pillars[number] }) => {
  const Icon = pillar.icon;
  return (
    <Link
      to={pillar.href}
      className="group relative flex flex-col rounded-[28px] overflow-hidden p-7 sm:p-9 bg-card border-2 border-border shadow-[0_16px_32px_-16px_rgba(0,0,0,0.18)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1.5 hover:border-[var(--pillar-accent)] hover:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.22)]"
      style={{ ['--pillar-accent' as string]: PILLAR_ACCENT }}
    >
      {/* Top accent bar — one consistent brand line, not a per-card hue */}
      <div className="absolute inset-x-0 top-0 h-1.5" style={{ background: PILLAR_ACCENT }} />

      {/* Watermark index number — the pillar's identity, mirrors FAQ/Process numbering */}
      <span
        className="absolute top-4 left-6 font-mono font-bold select-none pointer-events-none"
        style={{ fontSize: '3.5rem', lineHeight: 1, color: 'hsl(174,84%,39%,0.07)' }}
        aria-hidden="true"
      >
        {pillar.index}
      </span>

      <div className="relative flex items-center gap-4 mb-5" dir="rtl">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
          style={{
            background: PILLAR_ACCENT,
            boxShadow: '0 8px 24px -6px hsl(174,78%,43%,0.33)',
          }}
        >
          <Icon className="w-8 h-8" style={{ color: 'hsl(220,15%,9%)' }} />
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-foreground" style={{ letterSpacing: '-0.01em' }}>{pillar.title}</h3>
      </div>

      <p className="relative text-muted-foreground leading-relaxed mb-6" dir="rtl">
        {pillar.description}
      </p>

      <div className="relative flex flex-wrap gap-2 mb-6" dir="rtl">
        {pillar.items.map((item) => (
          <span
            key={item.label}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/60 text-xs font-medium text-muted-foreground"
          >
            <item.icon className="w-3.5 h-3.5" />
            {item.label}
          </span>
        ))}
      </div>

      <div
        className="relative mt-auto flex items-center gap-2 text-sm font-medium transition-colors"
        style={{ color: PILLAR_ACCENT }}
        dir="rtl"
      >
        לפרטים נוספים
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
      </div>
    </Link>
  );
};

const SolutionsOverviewSection = () => (
  <Section id="solutions-overview">
    <div className="max-w-5xl mx-auto mb-12" dir="rtl">
      <span
        className="inline-block px-3 py-1 rounded-md text-[11px] font-bold tracking-wide mb-6"
        style={{ background: 'hsl(220,15%,9%)', color: 'hsl(43,28%,95%)' }}
      >
        [ מה אנחנו בונים ]
      </span>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <RevealText
          className="text-4xl md:text-5xl font-extrabold text-foreground"
        >
          אתרים ואוטומציות לעסקים
        </RevealText>
        <Link
          to="/solutions"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors flex-shrink-0"
        >
          לכל הפתרונות
          <ArrowLeft className="w-4 h-4" />
        </Link>
      </div>
    </div>

    <div className="max-w-5xl mx-auto grid gap-5 md:grid-cols-3">
      {pillars.map((pillar) => (
        <PillarCard key={pillar.id} pillar={pillar} />
      ))}
    </div>
  </Section>
);

export default SolutionsOverviewSection;

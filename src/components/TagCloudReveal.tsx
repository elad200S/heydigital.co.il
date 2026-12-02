import { useEffect, useRef, useState } from 'react';

interface Tag {
  label: string;
  hsl: string;
}

const TAG_COLORS = ['174,78%,43%', '28,100%,50%', '320,70%,55%', '48,90%,50%', '160,70%,45%'];

// A staggered cluster of colored word-chips that drift in above a statement
// paragraph — the LE:MA "tag cloud" reveal, built from real brand words
// rather than literal metrics (this component makes no factual claims).
const TagCloudReveal = ({ words }: { words: string[] }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const tags: Tag[] = words.map((label, i) => ({ label, hsl: TAG_COLORS[i % TAG_COLORS.length] }));

  return (
    <div ref={ref} className="flex flex-wrap gap-2 mb-5" aria-hidden="true">
      {tags.map((tag, i) => (
        <span
          key={tag.label}
          className="px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide transition-all"
          style={{
            background: `hsl(${tag.hsl})`,
            color: 'hsl(220,15%,9%)',
            opacity: shown ? 1 : 0,
            transform: shown ? 'translateY(0)' : 'translateY(8px)',
            transitionDuration: '450ms',
            transitionDelay: `${i * 90}ms`,
          }}
        >
          {tag.label}
        </span>
      ))}
    </div>
  );
};

export default TagCloudReveal;

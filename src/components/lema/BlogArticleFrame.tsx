import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Outlet, useLocation } from 'react-router-dom';
import './blogCover.css';

// Adds a branded cover image under the heading of every blog article, without touching each article file.
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

const BlogCover = ({ label, seed }: { label: string; seed: number }) => {
  const x = 12 + (seed % 5) * 18; // glow position, varies per article
  const y = 10 + ((seed >> 3) % 4) * 26;
  const flip = (seed >> 5) % 2 === 1;
  const ref = useRef<HTMLDivElement>(null);
  const [spinning, setSpinning] = useState(false);
  // Same behaviour as the solution pages' hero card: starts turning once it scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSpinning(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="container">
      <div className="bc-wrap hero-3d-scene" ref={ref} aria-hidden="true">
        <div className={`hero-3d-card${spinning ? ' is-spinning' : ''}`}>
          <div className="bc" style={{ ['--bc-x' as string]: `${x}%`, ['--bc-y' as string]: `${y}%`, direction: 'ltr' }} data-flip={flip ? '1' : '0'}>
            <div className="bc-dots" />
            <span className="bc-word" dir="rtl">{label}</span>
            <img className="bc-logo" src="/logo-hey-new.png" alt="" width={296} height={108} loading="lazy" />
          </div>
          <div className="bc-back">
            <img src="/logo-hey-new.png" alt="" width={296} height={108} loading="lazy" />
          </div>
        </div>
      </div>
    </div>
  );
};

const BlogArticleFrame = () => {
  const { pathname } = useLocation();
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [label, setLabel] = useState('');

  useLayoutEffect(() => {
    const hero = document.querySelector('main section');
    if (!hero) return;
    const el = document.createElement('div');
    el.className = 'bc-host';
    hero.after(el);
    // The article's topic: the heading up to the first dash/colon, e.g. "אוטומציה לרופא שיניים".
    const title = hero.querySelector('h1')?.textContent?.trim() || '';
    const topic = title.split(/\s[—–-]\s|:|\?/)[0].trim().split(/\s+/).slice(0, 4).join(' ');
    setLabel(topic || 'HEY Digital');
    setHost(el);
    return () => { el.remove(); setHost(null); };
  }, [pathname]);

  return (
    <>
      <Outlet />
      {host && createPortal(<BlogCover label={label} seed={hash(pathname)} />, host)}
    </>
  );
};

export default BlogArticleFrame;

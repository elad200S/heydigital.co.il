import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// A ribbon that weaves down the page and draws itself as the visitor scrolls.
const LemaLine = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const gradRef = useRef<SVGLinearGradientElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const svg = svgRef.current!;
    const path = pathRef.current!;
    const grad = gradRef.current!;
    const wrap = svg.parentElement!;
    let tween: gsap.core.Tween | undefined;
    let raf = 0;

    const build = () => {
      tween?.scrollTrigger?.kill();
      tween?.kill();
      const W = wrap.clientWidth;
      // The ribbon only lives in the first stretch of the page (about two screens), then ends.
      const H = Math.min(wrap.clientHeight, Math.max(window.innerHeight * 2.2, 1400));
      if (!W || !H) return;
      svg.style.height = `${H}px`;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const pt = (x: number, y: number) => `${(x * W).toFixed(1)} ${(y * H).toFixed(1)}`;
      // Enters from the right edge, sweeps left, doubles back to the right and ends with a round tip.
      path.setAttribute(
        'd',
        `M ${pt(1.06, 0.03)} C ${pt(0.78, 0.03)}, ${pt(0.62, 0.15)}, ${pt(0.5, 0.24)} ` +
          `S ${pt(0.14, 0.34)}, ${pt(0.12, 0.5)} ` +
          `S ${pt(0.46, 0.62)}, ${pt(0.62, 0.7)} ` +
          `S ${pt(0.9, 0.82)}, ${pt(0.86, 0.96)}`,
      );
      grad.setAttribute('y2', String(H));
      const L = path.getTotalLength();
      path.style.strokeDasharray = `${L}`;
      path.style.strokeDashoffset = `${L}`;
      tween = gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: { trigger: wrap, start: 'top 60%', end: () => `top+=${H} 40%`, scrub: 0.8 },
      });
    };

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(build);
    });
    ro.observe(wrap);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, []);

  return (
    <svg ref={svgRef} className="lm-line" aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <linearGradient ref={gradRef} id="lm-line-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1400">
          {/* Orange fades to turquoise through light peach and mint (no muddy green in between), and stays turquoise to the end. */}
          <stop offset="0" stopColor="#FF5A1F" />
          <stop offset="0.22" stopColor="#FF8A5C" />
          <stop offset="0.38" stopColor="#FFC9B3" />
          <stop offset="0.5" stopColor="#B9FFFA" />
          <stop offset="0.68" stopColor="#00EDEB" />
          <stop offset="1" stopColor="#00D6D3" />
        </linearGradient>
      </defs>
      <path ref={pathRef} fill="none" stroke="url(#lm-line-grad)" strokeLinecap="round" />
    </svg>
  );
};

export default LemaLine;

import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './pageMotion.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * The home page's motion, for inner pages: headings and card grids blur in as they arrive,
 * and the call-to-action pills lean to the pointer and fill with a drop of colour.
 */
export const usePageMotion = (root: RefObject<HTMLElement>, opts: { reveals?: boolean } = {}) => {
  const reveals = opts.reveals !== false;
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cleanups: (() => void)[] = [];
    el.classList.add('pm-root');
    cleanups.push(() => el.classList.remove('pm-root'));
    const ctx = gsap.context(() => {
      if (!reduce && reveals) {
        gsap.utils.toArray<HTMLElement>('h2, h3', el).forEach((h) => {
          gsap.fromTo(h, { opacity: 0, y: 28, filter: 'blur(10px)' }, {
            opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: h, start: 'top 88%', once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>('[class*="grid"]', el).forEach((grid) => {
          const kids = Array.from(grid.children) as HTMLElement[];
          if (kids.length < 2 || kids.length > 12) return;
          gsap.fromTo(kids, { opacity: 0, y: 36, filter: 'blur(8px)' }, {
            opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out', stagger: 0.09,
            scrollTrigger: { trigger: grid, start: 'top 85%', once: true },
          });
        });
      }

      if (reduce || !fine) return;
      gsap.utils.toArray<HTMLElement>('.cta-gradient, .btn-outline', el).forEach((btn) => {
        if (btn.classList.contains('w-full')) return;
        btn.setAttribute('data-magnet', '');
        const light = btn.classList.contains('cta-gradient');
        const drop = document.createElement('span');
        drop.className = 'pm-drop';
        drop.style.background = light ? '#00EDEB' : '#000B10';
        btn.appendChild(drop);
        const toX = gsap.quickTo(btn, 'x', { duration: 0.6, ease: 'power3.out' });
        const toY = gsap.quickTo(btn, 'y', { duration: 0.6, ease: 'power3.out' });
        const enter = (e: PointerEvent) => {
          const r = btn.getBoundingClientRect();
          gsap.set(drop, { left: e.clientX - r.left, top: e.clientY - r.top, xPercent: -50, yPercent: -50 });
          gsap.to(drop, { scale: 1, duration: 0.7, ease: 'power3.out' });
          gsap.to(btn, { color: light ? '#000B10' : '#fff', duration: 0.3 });
        };
        const move = (e: PointerEvent) => {
          const r = btn.getBoundingClientRect();
          toX((e.clientX - (r.left + r.width / 2)) * 0.25);
          toY((e.clientY - (r.top + r.height / 2)) * 0.25);
        };
        const leave = () => {
          toX(0); toY(0);
          gsap.to(drop, { scale: 0, duration: 0.5, ease: 'power3.inOut' });
          gsap.set(btn, { clearProps: 'color' });
        };
        btn.addEventListener('pointerenter', enter);
        btn.addEventListener('pointermove', move);
        btn.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          btn.removeEventListener('pointerenter', enter);
          btn.removeEventListener('pointermove', move);
          btn.removeEventListener('pointerleave', leave);
          drop.remove();
          btn.removeAttribute('data-magnet');
        });
      });
    }, el);
    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [root, reveals]);
};

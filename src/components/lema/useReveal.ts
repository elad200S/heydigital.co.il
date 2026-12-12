import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Headings, lead text, lists and pictures arrive blurred and settle sharp as they enter the screen.
export const useReveal = () => {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      const base = { duration: 1, ease: 'power3.out', clearProps: 'opacity,transform,filter' };
      const trigger = (el: Element) => ({ trigger: el, start: 'top 88%', once: true });
      gsap.utils.toArray<HTMLElement>('main .lm-h, main .lm-lead, main .lm-ba > div, main .lm-lilac img').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 36, filter: 'blur(14px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', ...base, scrollTrigger: trigger(el) });
      });
      gsap.utils.toArray<HTMLElement>('main .lm-ba li').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, x: 24, filter: 'blur(8px)' }, { opacity: 1, x: 0, filter: 'blur(0px)', ...base, duration: 0.8, scrollTrigger: trigger(el) });
      });
      gsap.utils.toArray<HTMLElement>('main .lm-service .lm-photo').forEach((el) => {
        gsap.fromTo(el, { filter: 'blur(14px)', scale: 1.1 }, { filter: 'blur(0px)', scale: 1, ...base, scrollTrigger: trigger(el) });
      });
    });
    return () => ctx.revert();
  }, []);
};

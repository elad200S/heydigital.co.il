import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Entrances in the style of fast, confident sites: things are cut in by a mask (no blur), quickly and with a hard stop
// (expo.out), one after another. Section tops are curved "curtains" that flatten as they reach their place.
export const useReveal = () => {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      const trigger = (el: Element, start = 'top 90%') => ({ trigger: el, start, once: true });
      const list = (sel: string) => gsap.utils.toArray<HTMLElement>(sel);

      // Headings rise out of a mask.
      list('main .lm-h').forEach((el) => {
        gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)', y: 46 }, { clipPath: 'inset(-8% -4% -30% -4%)', y: 0, duration: 0.85, ease: 'expo.out', clearProps: 'clipPath,transform', scrollTrigger: trigger(el) });
      });
      // Lead text follows a beat later.
      list('main .lm-lead').forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', delay: 0.08 * (i % 2), clearProps: 'opacity,transform', scrollTrigger: trigger(el) });
      });
      // Pictures are wiped in from the bottom.
      list('main .lm-service .lm-photo').forEach((el) => {
        gsap.fromTo(el, { clipPath: 'inset(100% 0 0 0)', opacity: 0 }, { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.9, ease: 'expo.out', clearProps: 'clipPath,opacity', scrollTrigger: trigger(el) });
      });
      list('main .lm-lilac img').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', clearProps: 'opacity,transform', scrollTrigger: trigger(el) });
      });
      // The process strip and the comparison slide up as a block.
      list('main .lm-marquee, main .lm-cmp').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', clearProps: 'opacity,transform', scrollTrigger: trigger(el, 'top 92%') });
      });
      // Questions arrive one after another.
      const qs = list('main .lm-q');
      if (qs.length) {
        gsap.fromTo(qs, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out', stagger: 0.09, clearProps: 'opacity,transform', scrollTrigger: trigger(qs[0], 'top 92%') });
      }
      // Curved section tops flatten as the section reaches its place.
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      list('main .lm-curtain').forEach((el) => {
        // On phones the curve stays fixed: re-shaping a big section every scroll frame is too heavy.
        if (coarse) { gsap.set(el, { '--cv': '56px' }); return; }
        gsap.fromTo(el, { '--cv': '110px' }, { '--cv': '0px', ease: 'none', scrollTrigger: { trigger: el, start: 'top 98%', end: 'top 40%', scrub: 0.3 } });
      });
    });
    return () => ctx.revert();
  }, []);
};

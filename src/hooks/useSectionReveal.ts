import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REVEAL } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

// Applies the shared REVEAL family to every [data-reveal] element inside a
// section, once, on scroll. [data-reveal-stagger] staggers its direct
// children instead of animating the element itself. One mechanism used by
// every section so entrances stop feeling like N independent reveals.
export function useSectionReveal(sectionRef: RefObject<HTMLElement>) {
  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]', root).forEach((el) => {
        const grouped = el.hasAttribute('data-reveal-stagger');
        const targets = grouped ? gsap.utils.toArray<HTMLElement>(el.children) : el;
        gsap.from(targets, {
          opacity: 0,
          y: REVEAL.y,
          duration: REVEAL.duration,
          ease: REVEAL.ease,
          stagger: grouped ? 0.08 : 0,
          scrollTrigger: {
            trigger: el,
            start: REVEAL.start,
            toggleActions: 'play none none none',
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [sectionRef]);
}

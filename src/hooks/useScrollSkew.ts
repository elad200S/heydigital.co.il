import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Subtle perspective skew tied to scroll velocity — the element leans into
 * the scroll direction and settles back to flat when scrolling slows or stops.
 */
export function useScrollSkew<T extends HTMLElement>(maxSkew = 6) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const settle = () => gsap.to(el, { skewY: 0, duration: 0.6, ease: 'power3.out', overwrite: true });

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: self => {
        const skew = gsap.utils.clamp(-maxSkew, maxSkew, self.getVelocity() / -300);
        gsap.to(el, { skewY: skew, duration: 0.5, ease: 'power3.out', overwrite: true });
      },
      onLeave: settle,
      onLeaveBack: settle,
    });

    return () => trigger.kill();
  }, [maxSkew]);

  return ref;
}

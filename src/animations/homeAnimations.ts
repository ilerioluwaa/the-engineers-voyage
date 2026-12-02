
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createHomeAnimations(
  container: HTMLElement
) {
  const wheel = container.querySelector('.ship-wheel');

  if (!wheel) {
    return;
  }

  const media = gsap.matchMedia();

  media.add(
    '(prefers-reduced-motion: no-preference)',
    () => {
      gsap.to(wheel, {
        rotation: 210,
        ease: 'none',

        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    }
  );

  return () => media.revert();
}

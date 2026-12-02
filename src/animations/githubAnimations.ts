
import gsap from 'gsap';

import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createGitHubAnimations(
  section: HTMLElement
) {

  const context = gsap.context(() => {

    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      return;
    }

    const watermark =
      section.querySelector('.drum-watermark');

    gsap.set('.github-heading', {
      opacity: 0,
      y: 40,
    });

    gsap.set('.github-anchor-container', {
      opacity: 0,
      y: -45,
      scale: 0.85,
    });

    gsap.set('.github-introduction', {
      opacity: 0,
      y: 25,
    });

    gsap.set('.github-content', {
      opacity: 0,
      y: 35,
    });

    if (watermark) {

      gsap.set(watermark, {
        opacity: 0,
      });

    }

    const entranceTimeline = gsap.timeline({

      scrollTrigger: {
        trigger: section,
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },

    });

    entranceTimeline.to('.github-heading', {

      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',

    });

    entranceTimeline.to(

      '.github-anchor-container',

      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.5,
        ease: 'power3.out',
      },

      '-=0.3'

    );

    entranceTimeline.to(

      '.github-introduction',

      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      },

      '-=0.5'

    );

    if (watermark) {

      entranceTimeline.to(

        watermark,

        {
          opacity: 0.065,
          duration: 1.5,
          ease: 'power2.out',
        },

        '-=0.8'

      );

    }

    gsap.to('.github-content', {

      opacity: 1,
      y: 0,
      duration: 1,

      ease: 'power3.out',

      scrollTrigger: {

        trigger: '.github-content',
        start: 'top 85%',
        toggleActions: 'play none none none',

      },

    });

  }, section);

  return () => context.revert();

}

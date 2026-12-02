
import gsap from 'gsap';

import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createContactAnimations(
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

    gsap.set('.contact-heading', {
      opacity: 0,
      y: 40,
    });

    gsap.set('.contact-telescope-container', {
      opacity: 0,
      scale: 0.8,
      y: 25,
    });

    gsap.set('.contact-introduction', {
      opacity: 0,
      y: 25,
    });

    gsap.set('.contact-card', {
      opacity: 0,
      y: 45,
    });

    gsap.set('.contact-form-introduction', {
      opacity: 0,
      x: -30,
    });

    gsap.set('.contact-form', {
      opacity: 0,
      x: 30,
    });

    gsap.set('.contact-chapter-ending', {
      opacity: 0,
    });

    gsap.set('.voyage-footer', {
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
        toggleActions:
          'play none none reverse',
      },
    });

    entranceTimeline.to(
      '.contact-heading',
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
      }
    );

    entranceTimeline.to(
      '.contact-telescope-container',
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.4,
        ease: 'power3.out',
      },
      '-=0.3'
    );

    entranceTimeline.to(
      '.contact-introduction',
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
        },
        '-=0.8'
      );
    }

    const cards = gsap.utils.toArray<HTMLElement>(
      '.contact-card',
      section
    );

    cards.forEach((card) => {
      gsap.to(card, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform',

        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          toggleActions:
            'play none none none',
        },
      });
    });

    gsap.to('.contact-form-introduction', {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: 'power3.out',

      scrollTrigger: {
        trigger: '.contact-form-introduction',
        start: 'top 85%',
        toggleActions:
          'play none none none',
      },
    });

    gsap.to('.contact-form', {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: 'power3.out',

      scrollTrigger: {
        trigger: '.contact-form',
        start: 'top 85%',
        toggleActions:
          'play none none none',
      },
    });

    gsap.to('.contact-chapter-ending', {
      opacity: 1,
      duration: 1,

      scrollTrigger: {
        trigger: '.contact-chapter-ending',
        start: 'top 95%',
        toggleActions:
          'play none none none',
      },
    });

    gsap.to('.voyage-footer', {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power3.out',

      scrollTrigger: {
        trigger: '.voyage-footer',
        start: 'top 90%',
        toggleActions:
          'play none none none',
      },
    });
  }, section);

  return () => context.revert();
}


import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createResumeAnimations(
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

    gsap.set('.resume-heading', {
      opacity: 0,
      y: 40,
    });

    gsap.set('.resume-logbook', {
      opacity: 0,
      scale: 0.8,
    });

    gsap.set('.resume-introduction', {
      opacity: 0,
      y: 25,
    });

    if (watermark) {
      gsap.set(watermark, {
        opacity: 0,
      });
    }

    gsap.set('.resume-profile', {
      opacity: 0,
      y: 40,
    });

    gsap.set('.resume-journey-heading', {
      opacity: 0,
      y: 30,
    });

    gsap.set('.resume-filters', {
      opacity: 0,
      y: 20,
    });

    gsap.set('.resume-footer', {
      opacity: 0,
    });

    // Chapter entrance

    const entranceTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
    });

    entranceTimeline.to('.resume-heading', {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
    });

    entranceTimeline.to(
      '.resume-logbook',
      {
        opacity: 1,
        scale: 1,
        duration: 1.4,
        ease: 'power3.out',
      },
      '-=0.3'
    );

    entranceTimeline.to(
      '.resume-introduction',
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
          duration: 2,
          ease: 'power2.out',
        },
        '-=0.8'
      );
    }

    // Professional profile

    gsap.to('.resume-profile', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.resume-profile',
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });

    // Professional journey heading

    gsap.to('.resume-journey-heading', {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.resume-journey-heading',
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });

    // Category filters

    gsap.to('.resume-filters', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.resume-filters',
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
    });

    // Chapter footer

    gsap.to('.resume-footer', {
      opacity: 1,
      duration: 1.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.resume-footer',
        start: 'top 95%',
        toggleActions: 'play none none none',
      },
    });

  }, section);

  return () => context.revert();
}

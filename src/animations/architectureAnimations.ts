
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);


export function createArchitectureAnimations(
  section: HTMLElement
) {

  const context = gsap.context(() => {

    // Respect reduced motion preferences.

    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      return;
    }


    // ========================================
    // INITIAL ELEMENT STATES
    // ========================================

    gsap.set('.architecture-heading', {
      opacity: 0,
      y: 40,
    });

    gsap.set('.architecture-compass', {
      opacity: 0,
      scale: 0.8,
    });

    gsap.set('.architecture-introduction', {
      opacity: 0,
      y: 25,
    });

    gsap.set('.architecture-page .drum-watermark', {
      opacity: 0,
    });

    gsap.set('.architecture-showcase-heading', {
      opacity: 0,
      y: 30,
    });

    gsap.set('.architecture-tab', {
      opacity: 0,
      y: 20,
    });

    gsap.set('.architecture-panel', {
      opacity: 0,
      y: 40,
    });

    gsap.set('.principles-heading', {
      opacity: 0,
      y: 30,
    });

    gsap.set('.principle-card', {
      opacity: 0,
      y: 40,
    });

    gsap.set('.architecture-footer', {
      opacity: 0,
    });


    // ========================================
    // CHAPTER ENTRANCE ANIMATION
    // ========================================

    const entranceTimeline = gsap.timeline({

      scrollTrigger: {
        trigger: section,
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },

    });


    // Reveal chapter heading.

    entranceTimeline.to(
      '.architecture-heading',
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
      }
    );


    // Reveal nautical compass.

    entranceTimeline.to(
      '.architecture-compass',
      {
        opacity: 1,
        scale: 1,
        duration: 1.4,
        ease: 'power3.out',
      },
      '-=0.3'
    );


    // Reveal African drum watermark.

    entranceTimeline.to(
      '.architecture-page .drum-watermark',
      {
        opacity: 0.065,
        duration: 2,
        ease: 'power2.out',
      },
      '-=1'
    );


    // Reveal chapter introduction.

    entranceTimeline.to(
      '.architecture-introduction',
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      },
      '-=1.2'
    );


    // ========================================
    // ARCHITECTURE SHOWCASE HEADING
    // ========================================

    gsap.to('.architecture-showcase-heading', {

      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',

      scrollTrigger: {
        trigger: '.architecture-showcase-heading',
        start: 'top 85%',
        toggleActions: 'play none none none',
      },

    });


    // ========================================
    // DIAGRAM NAVIGATION BUTTONS
    // ========================================

    gsap.to('.architecture-tab', {

      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power3.out',
      clearProps: 'transform',

      scrollTrigger: {
        trigger: '.architecture-tabs',
        start: 'top 90%',
        toggleActions: 'play none none none',
      },

    });


    // ========================================
    // ARCHITECTURE DIAGRAM PANEL
    // ========================================

    gsap.to('.architecture-panel', {

      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',

      scrollTrigger: {
        trigger: '.architecture-panel',
        start: 'top 85%',
        toggleActions: 'play none none none',
      },

    });


    // ========================================
    // ENGINEERING PRINCIPLES HEADING
    // ========================================

    gsap.to('.principles-heading', {

      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',

      scrollTrigger: {
        trigger: '.principles-heading',
        start: 'top 85%',
        toggleActions: 'play none none none',
      },

    });


    // ========================================
    // ENGINEERING PRINCIPLE CARDS
    // ========================================

    const principleCards =
      section.querySelectorAll<HTMLElement>(
        '.principle-card'
      );

    principleCards.forEach((card) => {

      gsap.to(card, {

        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform',

        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },

      });

    });


    // ========================================
    // CHAPTER FOOTER
    // ========================================

    gsap.to('.architecture-footer', {

      opacity: 1,
      duration: 1.2,
      ease: 'power2.out',

      scrollTrigger: {
        trigger: '.architecture-footer',
        start: 'top 95%',
        toggleActions: 'play none none none',
      },

    });

  }, section);


  // Clean up animations when the component unmounts.

  return () => context.revert();

}


import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createSkillsAnimations(
  section: HTMLElement
) {
  const context = gsap.context(() => {

    // Respect accessibility preferences
    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      return;
    }

    // ========================================
    // INITIAL ANIMATION STATES
    // ========================================

    gsap.set('.skills-heading', {
      opacity: 0,
      y: 40,
    });

    gsap.set('.skills-mechanism', {
      opacity: 0,
      scale: 0.8,
    });

    gsap.set('.skills-introduction', {
      opacity: 0,
      y: 25,
    });

    gsap.set('.skill-card', {
      opacity: 0,
      y: 50,
    });

    gsap.set('.drum-watermark', {
      opacity: 0,
    });

    gsap.set('.skills-footer', {
      opacity: 0,
    });


    // ========================================
    // CHAPTER ENTRANCE
    // ========================================

    const entranceTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
    });


    // Reveal the chapter heading
    entranceTimeline.to('.skills-heading', {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
    });


    // Reveal the mechanical gears
    entranceTimeline.to(
      '.skills-mechanism',
      {
        opacity: 1,
        scale: 1,
        duration: 1.3,
        ease: 'power2.out',
      },
      '-=0.3'
    );


    // Reveal the cultural watermark
    entranceTimeline.to(
      '.drum-watermark',
      {
        opacity: 0.065,
        duration: 2,
        ease: 'power2.out',
      },
      '-=1'
    );


    // Reveal the introduction
    entranceTimeline.to(
      '.skills-introduction',
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
      },
      '-=1.2'
    );


    // ========================================
    // INDIVIDUAL SKILL CARD ANIMATIONS
    // ========================================

    const cards = gsap.utils.toArray<HTMLElement>(
      '.skill-card'
    );

    cards.forEach((card) => {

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
    // CHAPTER FOOTER ANIMATION
    // ========================================

    gsap.to('.skills-footer', {
      opacity: 1,
      duration: 1.2,
      ease: 'power2.out',

      scrollTrigger: {
        trigger: '.skills-footer',
        start: 'top 95%',
        toggleActions: 'play none none none',
      },
    });

  }, section);


  // Clean up animations when component unmounts
  return () => {
    context.revert();
  };
}

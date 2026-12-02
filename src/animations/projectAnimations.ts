
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createProjectAnimations(
  section: HTMLElement
) {
  const context = gsap.context(() => {

    // Respect accessibility preferences.
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) {
      return;
    }

    /* ========================================
       INITIAL ANIMATION STATES
       ======================================== */

    gsap.set('.projects-heading', {
      opacity: 0,
      y: 30,
    });

    gsap.set('.projects-lantern', {
      opacity: 0.2,
      filter: 'brightness(0.2)',
    });

    gsap.set('.projects-introduction', {
      opacity: 0,
      y: 25,
    });

    gsap.set('.project-card', {
      opacity: 0,
      y: 50,
    });

    gsap.set('.drum-watermark', {
      opacity: 0,
    });

    gsap.set('.projects-footer', {
      opacity: 0,
    });


    /* ========================================
       ILLUMINATION TIMELINE
       ======================================== */

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
    });


    /* ========================================
       REVEAL CHAPTER HEADING
       ======================================== */

    timeline.to('.projects-heading', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
    });


    /* ========================================
       IGNITE THE LANTERN
       ======================================== */

    timeline.to('.projects-lantern', {
      opacity: 1,
      filter: 'brightness(1)',
      duration: 1.8,
      ease: 'power2.inOut',
    }, '-=0.2');


    /* ========================================
       REVEAL CULTURAL WATERMARK
       ======================================== */

    timeline.to('.drum-watermark', {
      opacity: 0.065,
      duration: 2,
      ease: 'power2.out',
    }, '-=1.2');


    /* ========================================
       REVEAL INTRODUCTION
       ======================================== */

    timeline.to('.projects-introduction', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
    }, '-=1.3');


    /* ========================================
       REVEAL PROJECT CARDS
       ======================================== */

    timeline.to('.project-card', {
      opacity: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.2,
      ease: 'power3.out',
    }, '-=0.4');


    /* ========================================
       REVEAL CHAPTER FOOTER
       ======================================== */

    timeline.to('.projects-footer', {
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out',
    }, '-=0.2');

  }, section);


  /* ========================================
     CLEANUP
     ======================================== */

  return () => {
    context.revert();
  };
}


import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const navigationLinks = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'resume', label: 'Resume' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] =
    useState('home');

  const [isScrolled, setIsScrolled] =
    useState(false);

  const [menuOpen, setMenuOpen] =
    useState(false);

  useEffect(() => {
    let frameId = 0;

    function handleScroll() {
      window.cancelAnimationFrame(frameId);

      frameId = window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 40);

        const headerHeight =
          document.querySelector('.navbar')
            ?.getBoundingClientRect().height ?? 80;

        const scrollPosition =
          window.scrollY + headerHeight + 100;

        let currentSection = 'home';

        for (const link of navigationLinks) {
          const section =
            document.getElementById(link.id);

          if (!section) continue;

          const sectionTop =
            section.getBoundingClientRect().top +
            window.scrollY;

          if (scrollPosition >= sectionTop) {
            currentSection = link.id;
          }
        }

        const reachedBottom =
          window.scrollY > 0 &&
          window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 5;

        if (reachedBottom) {
          currentSection = 'contact';
        }

        setActiveSection(currentSection);
      });
    }

    handleScroll();

    window.addEventListener(
      'scroll',
      handleScroll,
      { passive: true }
    );

    window.addEventListener(
      'resize',
      handleScroll
    );

    return () => {
      window.cancelAnimationFrame(frameId);

      window.removeEventListener(
        'scroll',
        handleScroll
      );

      window.removeEventListener(
        'resize',
        handleScroll
      );
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    window.addEventListener(
      'keydown',
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      );
    };
  }, []);

  function navigateTo(sectionId: string) {
    const section =
      document.getElementById(sectionId);

    if (!section) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const headerHeight =
      document.querySelector('.navbar')
        ?.getBoundingClientRect().height ?? 80;

    const targetPosition =
      sectionId === 'home'
        ? 0
        : section.getBoundingClientRect().top +
          window.scrollY -
          headerHeight;

    setMenuOpen(false);

    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: reducedMotion
        ? 'instant'
        : 'smooth',
    });

    window.history.replaceState(
      null,
      '',
      `#${sectionId}`
    );
  }

  return (
    <header
      className={`navbar ${
        isScrolled ? 'navbar-scrolled' : ''
      }`}
    >
      {/* Personal branding */}

      <a
        href="#home"
        className="navbar-brand"
        onClick={(event) => {
          event.preventDefault();
          navigateTo('home');
        }}
      >
        Shalom Olúkúnlé
      </a>

      {/* Navigation links */}

      <nav
        id="main-navigation"
        className={`navbar-navigation ${
          menuOpen ? 'navbar-navigation-open' : ''
        }`}
        aria-label="Main navigation"
      >
        {navigationLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`navbar-link ${
              activeSection === link.id
                ? 'navbar-link-active'
                : ''
            }`}
            aria-current={
              activeSection === link.id
                ? 'location'
                : undefined
            }
            onClick={(event) => {
              event.preventDefault();
              navigateTo(link.id);
            }}
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Mobile navigation button */}

      <button
        type="button"
        className="navbar-menu-button"
        aria-label={
          menuOpen
            ? 'Close navigation'
            : 'Open navigation'
        }
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() =>
          setMenuOpen((previous) => !previous)
        }
      >
        {menuOpen ? (
          <X size={26} strokeWidth={1.5} />
        ) : (
          <Menu size={26} strokeWidth={1.5} />
        )}
      </button>
    </header>
  );
}

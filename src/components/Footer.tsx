
import {
  ArrowUp,
  Mail,
  Code2,
  BriefcaseBusiness,
} from 'lucide-react';

import {
  contactConfig,
  footerNavigation,
} from '../data/contact';

export default function Footer() {
  function returnToTop() {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion
        ? 'instant'
        : 'smooth',
    });
  }

  return (
    <footer className="voyage-footer">
      <div className="footer-divider">
        <span />
        <span className="footer-divider-diamond" />
        <span />
      </div>

      <div className="footer-brand">
        <svg
          className="footer-wheel"
          viewBox="0 0 120 120"
          aria-hidden="true"
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="60" cy="60" r="38" />

            <circle
              cx="60"
              cy="60"
              r="31"
              opacity="0.5"
            />

            <circle cx="60" cy="60" r="10" />

            {Array.from(
              { length: 8 },
              (_, index) => (
                <g
                  key={index}
                  transform={`rotate(${index * 45} 60 60)`}
                >
                  <path d="M60 22 V50" />

                  <path
                    d="M60 98 V110"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </g>
              )
            )}
          </g>

          <circle
            cx="60"
            cy="60"
            r="4"
            fill="currentColor"
          />
        </svg>

        <h2 className="footer-name">
          {contactConfig.name}
        </h2>

        <p className="footer-professional-title">
          {contactConfig.professionalTitle}
        </p>

        <p className="footer-website-name">
          THE ENGINEER'S VOYAGE
        </p>

        <p className="footer-motto">
          Rooted in heritage. Driven by curiosity.
          Guided by purpose.
        </p>
      </div>

      <nav
        className="footer-navigation"
        aria-label="Footer navigation"
      >
        {footerNavigation.map((item) => (
          <a
            key={item.href}
            href={item.href}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="footer-socials">
        <a
          href={`mailto:${contactConfig.email}`}
          aria-label="Email"
          title="Email"
        >
          <Mail size={20} />
        </a>

        <a
          href={contactConfig.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <BriefcaseBusiness size={20} />
        </a>

        <a
          href={contactConfig.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <Code2 size={20} />
        </a>

        <a
          href={contactConfig.twitter}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X"
          title="X"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M18.9 2H22L15.2 9.8L23.2 22H16.9L12 14.6L5.5 22H2.3L9.7 13.5L2 2H8.5L13 8.9L18.9 2ZM17.8 20H19.5L7.6 3.9H5.8L17.8 20Z" />
          </svg>
        </a>
      </div>

      <p className="footer-closing-statement">
        The voyage continues...
      </p>

      <button
        type="button"
        className="footer-back-to-top"
        onClick={returnToTop}
      >
        <ArrowUp size={17} />

        Return to the Beginning
      </button>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()}
          {' '}
          {contactConfig.name}.
          All rights reserved.
        </p>

        <p>
          Designed and engineered with purpose.
        </p>
      </div>
    </footer>
  );
}


import { useEffect, useRef } from 'react';

import NauticalTelescope from '../components/NauticalTelescope';
import DrumWatermark from '../components/DrumWatermark';
import ContactCard from '../components/ContactCard';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

import {
  contactConfig,
  contactLinks,
} from '../data/contact';

import {
  createContactAnimations,
} from '../animations/contactAnimations';

import '../styles/Contact.css';

export default function Contact() {
  const contactRef =
    useRef<HTMLElement>(null);

  useEffect(() => {
    if (!contactRef.current) return;

    return createContactAnimations(
      contactRef.current
    );
  }, []);

  return (
    <section
      ref={contactRef}
      id="contact"
      className="contact-page"
    >
      <DrumWatermark />

      <div className="contact-container">
        <header className="contact-heading">
          <p className="chapter-label">
            CHAPTER 06 — HORIZON
          </p>

          <h2 className="contact-title">
            Contact
          </h2>
        </header>

        <div className="contact-telescope-container">
          <NauticalTelescope />
        </div>

        <div className="contact-introduction">
          <h3>
            {contactConfig.headline}
          </h3>

          <p>
            {contactConfig.description}
          </p>

          <div className="contact-keywords">
            <span>Connections</span>

            <span className="contact-keyword-dot" />

            <span>Collaboration</span>

            <span className="contact-keyword-dot" />

            <span>Opportunities</span>
          </div>
        </div>

        <div className="contact-grid">
          {contactLinks.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
            />
          ))}
        </div>

        <ContactForm />

        <div className="contact-chapter-ending">
          <span className="chapter-line" />

          <p>
            Every horizon is the beginning
            of another journey.
          </p>

          <span className="chapter-line" />
        </div>

        <Footer />
      </div>
    </section>
  );
}

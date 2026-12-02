
import { useState } from 'react';

import type { FormEvent } from 'react';

import {
  Send,
  Mail,
  Info,
  ArrowUpRight,
} from 'lucide-react';

import { contactConfig } from '../data/contact';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialFormData: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const MAX_MESSAGE_LENGTH = 1500;

const subjects = [
  'Employment Opportunity',
  'Software Engineering',
  'Project Collaboration',
  'Cybersecurity',
  'Professional Networking',
  'Academic Inquiry',
  'General Inquiry',
  'Other',
];

export default function ContactForm() {
  const [formData, setFormData] =
    useState<ContactFormData>(initialFormData);

  const [emailOpened, setEmailOpened] =
    useState(false);

  function updateField(
    field: keyof ContactFormData,
    value: string
  ) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setEmailOpened(false);
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      return;
    }

    const subject =
      `Portfolio Inquiry: ${formData.subject}`;

    const body = [
      'Hello Shalom,',
      '',
      message,
      '',
      'Best regards,',
      name,
      '',
      `Contact email: ${email}`,
      '',
      'Sent via The Engineer’s Voyage.',
    ].join('\n');

    const mailtoUrl =
      `mailto:${contactConfig.email}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;

    setEmailOpened(true);
  }

  return (
    <div className="contact-form-section">
      <div className="contact-form-introduction">
        <p className="contact-eyebrow">
          BEGIN A CONVERSATION
        </p>

        <h3>Let's build something meaningful.</h3>

        <p>
          Whether it is an engineering opportunity,
          a project collaboration, or a conversation
          about technology, I welcome the opportunity
          to connect.
        </p>

        <div className="contact-direct-email">
          <Mail
            size={22}
            strokeWidth={1.5}
          />

          <div>
            <span>DIRECT EMAIL</span>

            <a href={`mailto:${contactConfig.email}`}>
              {contactConfig.email}
            </a>
          </div>

          <ArrowUpRight size={18} />
        </div>

        <div className="contact-form-note">
          <Info size={17} />

          <p>
            This form prepares your message in your
            preferred email application. You can
            review it before sending.
          </p>
        </div>
      </div>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >
        <h3 className="contact-form-title">
          Send a Message
        </h3>

        <div className="contact-form-row">
          <div className="contact-form-field">
            <label htmlFor="contact-name">
              Full Name
              <span>*</span>
            </label>

            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={(event) =>
                updateField(
                  'name',
                  event.target.value
                )
              }
              maxLength={100}
              required
            />
          </div>

          <div className="contact-form-field">
            <label htmlFor="contact-email">
              Email Address
              <span>*</span>
            </label>

            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(event) =>
                updateField(
                  'email',
                  event.target.value
                )
              }
              maxLength={150}
              required
            />
          </div>
        </div>

        <div className="contact-form-field">
          <label htmlFor="contact-subject">
            Subject
            <span>*</span>
          </label>

          <select
            id="contact-subject"
            name="subject"
            value={formData.subject}
            onChange={(event) =>
              updateField(
                'subject',
                event.target.value
              )
            }
            required
          >
            <option value="" disabled>
              Select an inquiry category
            </option>

            {subjects.map((subject) => (
              <option
                key={subject}
                value={subject}
              >
                {subject}
              </option>
            ))}
          </select>
        </div>

        <div className="contact-form-field">
          <label htmlFor="contact-message">
            Message
            <span>*</span>
          </label>

          <textarea
            id="contact-message"
            name="message"
            rows={7}
            placeholder="Tell me what you have in mind..."
            value={formData.message}
            onChange={(event) =>
              updateField(
                'message',
                event.target.value
              )
            }
            maxLength={MAX_MESSAGE_LENGTH}
            required
          />

          <span className="contact-character-count">
            {formData.message.length}
            {' / '}
            {MAX_MESSAGE_LENGTH}
          </span>
        </div>

        <button
          type="submit"
          className="contact-submit-button"
        >
          Open Email Draft

          <Send
            size={18}
            strokeWidth={1.7}
          />
        </button>

        {emailOpened && (
          <div
            className="contact-form-feedback"
            role="status"
          >
            Your email draft has been requested.
            Complete the message in your email
            application to send it. If nothing opens,
            use the direct email address.
          </div>
        )}

        <p className="contact-form-privacy">
          Your information is not stored by this
          website.
        </p>
      </form>
    </div>
  );
}

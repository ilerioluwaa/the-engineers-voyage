
import {
  Mail,
  BriefcaseBusiness,
  Code2,
  ArrowUpRight,
  Copy,
  Check,
} from 'lucide-react';

import { useEffect, useRef, useState } from 'react';

import type {
  ContactLink,
} from '../data/contact';

interface ContactCardProps {
  contact: ContactLink;
}

function PlatformIcon({
  platform,
}: {
  platform: ContactLink['id'];
}) {
  if (platform === 'twitter') {
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M18.9 2H22L15.2 9.8L23.2 22H16.9L12 14.6L5.5 22H2.3L9.7 13.5L2 2H8.5L13 8.9L18.9 2ZM17.8 20H19.5L7.6 3.9H5.8L17.8 20Z" />
      </svg>
    );
  }

  const icons = {
    email: Mail,
    linkedin: BriefcaseBusiness,
    github: Code2,
  };

  const Icon = icons[platform];

  return (
    <Icon
      size={32}
      strokeWidth={1.4}
      aria-hidden="true"
    />
  );
}

export default function ContactCard({
  contact,
}: ContactCardProps) {
  const [copied, setCopied] = useState(false);

  const [copyError, setCopyError] =
    useState(false);

  const timeoutRef =
    useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(
        contact.username
      );

      setCopied(true);
      setCopyError(false);

      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = window.setTimeout(
        () => setCopied(false),
        2500
      );
    } catch {
      setCopyError(true);
    }
  }

  return (
    <article className="contact-card">
      <div className="contact-card-header">
        <div className="contact-card-icon">
          <PlatformIcon platform={contact.id} />
        </div>

        <a
          href={contact.url}
          target={
            contact.external ? '_blank' : undefined
          }
          rel={
            contact.external
              ? 'noopener noreferrer'
              : undefined
          }
          className="contact-external-link"
          aria-label={`Open ${contact.title}`}
        >
          <ArrowUpRight size={22} />
        </a>
      </div>

      <h3 className="contact-card-title">
        {contact.title}
      </h3>

      <p className="contact-card-description">
        {contact.description}
      </p>

      <div className="contact-card-bottom">
        <a
          href={contact.url}
          target={
            contact.external ? '_blank' : undefined
          }
          rel={
            contact.external
              ? 'noopener noreferrer'
              : undefined
          }
          className="contact-username"
        >
          {contact.username}
        </a>

        {contact.id === 'email' && (
          <button
            type="button"
            className="contact-copy-button"
            onClick={copyEmail}
            aria-label="Copy email address"
            title={
              copied
                ? 'Email copied'
                : 'Copy email address'
            }
          >
            {copied ? (
              <Check size={16} />
            ) : (
              <Copy size={16} />
            )}
          </button>
        )}
      </div>

      {copied && (
        <p
          className="contact-copy-feedback"
          role="status"
        >
          Email address copied.
        </p>
      )}

      {copyError && (
        <p
          className="contact-copy-feedback"
          role="status"
        >
          Please copy the email address manually.
        </p>
      )}
    </article>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioData } from "@/lib/portfolio";
import { RevealSection } from "./RevealSection";

export function ContactSection() {
  const { contact, socialLinks } = portfolioData;
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleCopy() {
    try {
      if (navigator.clipboard?.writeText) {
        void navigator.clipboard.writeText(contact.email);
      }
    } catch {
      // Clipboard API unavailable
    }

    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setCopied(false);
    }, 1200);
  }

  return (
    <RevealSection id="contact" className="contact-section">
      <div className="contact-inner">
        <h2 className="contact-heading">
          {contact.headingLine1}
          <br />
          {contact.headingLine2}
        </h2>

        <button
          type="button"
          className="email-pill"
          id="copy-email-btn"
          onClick={handleCopy}
          aria-label={`Copy email address ${contact.email}`}
        >
          <span>{contact.email}</span>
          <span className="email-copy-icon" id="copy-icon" aria-hidden="true">
            {copied ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            )}
          </span>
        </button>

        <div className="contact-socials">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              {social.label}
            </a>
          ))}
        </div>

        <p className="copyright">{contact.copyright}</p>
      </div>
    </RevealSection>
  );
}

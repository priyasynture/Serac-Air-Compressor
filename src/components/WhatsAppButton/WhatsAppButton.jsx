'use client';
import { WhatsAppIcon } from '../Icons';
import './WhatsAppButton.css';

/**
 * Floating bottom-right icon-only WhatsApp quick-contact button.
 */
export function WhatsAppButton({ href, label }) {
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label || 'Chat on WhatsApp'}
      title={label || 'Chat on WhatsApp'}
      className="whatsapp-float"
    >
      <WhatsAppIcon className="whatsapp-float__icon" />
    </a>
  );
}

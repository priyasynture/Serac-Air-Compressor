'use client';
import { DownloadIcon } from '../Icons';
import './BrochureTab.css';

/**
 * Fixed vertical Brochure download tab anchored to the left viewport edge.
 */
export function BrochureTab({ brochure }) {
  if (!brochure) return null;

  return (
    <a
      href={brochure.href}
      download={brochure.downloadName || true}
      aria-label={brochure.ariaLabel || `Download ${brochure.label}`}
      className="brochure-tab"
    >
      <span className="brochure-tab__icon" aria-hidden="true">
        <DownloadIcon />
      </span>
      <span className="brochure-tab__label">{brochure.label}</span>
    </a>
  );
}

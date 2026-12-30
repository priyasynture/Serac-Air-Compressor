'use client';
import { useReveal } from '../../hooks/useReveal';
import { Button } from '../Button/Button';
import { PhoneIcon } from '../Icons';
import './EnquiryCtaSection.css';

/**
 * Full-width Enquiry CTA band with subtle machine background photo and overlay.
 */
export function EnquiryCtaSection({ enquiryCta, onNavigate }) {
  const [sectionRef, isVisible] = useReveal();

  if (!enquiryCta) return null;

  return (
    <section
      ref={sectionRef}
      className={`enquiry-cta reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-label="Enquiry Call to Action"
    >
      {enquiryCta.backgroundImage && (
        <img
          src={enquiryCta.backgroundImage}
          alt=""
          width={1344}
          height={756}
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="enquiry-cta__bg"
        />
      )}
      <div className="enquiry-cta__overlay" aria-hidden="true" />

      <div className="container enquiry-cta__inner">
        <p className="enquiry-cta__message">{enquiryCta.message}</p>

        <div className="enquiry-cta__actions">
          <Button
            href={enquiryCta.primaryHref}
            variant="light"
            showArrow
            onClick={(event) => onNavigate(event, enquiryCta.primaryHref)}
          >
            {enquiryCta.primaryLabel}
          </Button>
          <Button
            href={enquiryCta.secondaryHref}
            variant="outline-light"
            iconStart={<PhoneIcon />}
          >
            {enquiryCta.secondaryLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}

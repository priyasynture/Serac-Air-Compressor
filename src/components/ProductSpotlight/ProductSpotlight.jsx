'use client';
import { useReveal } from '../../hooks/useReveal';
import { Button } from '../Button/Button';
import { CheckIcon } from '../Icons';
import './ProductSpotlight.css';

/**
 * Large spotlight feature card highlighting the VFD Screw Air Compressor (5HP to 200HP).
 */
export function ProductSpotlight({ spotlight, onNavigate }) {
  const [sectionRef, isVisible] = useReveal();

  if (!spotlight) return null;

  return (
    <section
      ref={sectionRef}
      className={`spotlight-section reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="spotlight-heading"
    >
      <div className="container">
        <article className="spotlight-card">
          {spotlight.image?.src && (
            <div className="spotlight-card__media">
              <div className="spotlight-card__frame">
                <img
                  src={spotlight.image.src}
                  alt={spotlight.image.alt}
                  width={spotlight.image.width}
                  height={spotlight.image.height}
                  loading="lazy"
                  decoding="async"
                  className="spotlight-card__img"
                />
              </div>
            </div>
          )}

          <div className="spotlight-card__content">
            <div className="section-eyebrow">
              <span className="section-eyebrow__line" aria-hidden="true" />
              <span>{spotlight.eyebrow}</span>
            </div>

            <h2 id="spotlight-heading" className="spotlight-card__title">
              {spotlight.title}
            </h2>
            <p className="spotlight-card__desc">{spotlight.description}</p>

            <ul className="spotlight-card__benefits">
              {spotlight.benefits.map((benefit) => (
                <li key={benefit} className="spotlight-card__benefit">
                  <span className="spotlight-card__check" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="spotlight-card__actions">
              <Button
                href={spotlight.primaryHref}
                variant="primary"
                showArrow
                onClick={(event) => onNavigate(event, spotlight.primaryHref)}
              >
                {spotlight.primaryLabel}
              </Button>
              <Button
                href={spotlight.secondaryHref}
                variant="secondary"
                onClick={(event) => onNavigate(event, spotlight.secondaryHref)}
              >
                {spotlight.secondaryLabel}
              </Button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

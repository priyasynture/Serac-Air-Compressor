'use client';
import { useReveal } from '../../hooks/useReveal';
import { Button } from '../Button/Button';
import { CheckIcon } from '../Icons';
import './AboutSection.css';

/**
 * Home Page Section: Two-column About Us section (left text + Know More CTA, right image).
 */
export function AboutSection({ about, onNavigate }) {
  const [sectionRef, isVisible] = useReveal();

  if (!about) return null;

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`about-section reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="container about-section__grid">
        <div className="about-section__content">
          <div className="section-eyebrow">
            <span className="section-eyebrow__line" aria-hidden="true" />
            <span>{about.eyebrow}</span>
          </div>

          <h2 id="about-heading" className="section-title">
            {about.heading}
          </h2>

          <p className="about-section__desc">{about.description}</p>

          {Array.isArray(about.highlights) && about.highlights.length > 0 && (
            <ul className="about-section__highlights">
              {about.highlights.map((item) => (
                <li key={item} className="about-section__highlight-item">
                  <span className="about-section__check" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {about.ctaLabel && (
            <div className="about-section__action">
              <Button
                href={about.ctaHref}
                variant="primary"
                showArrow
                onClick={(event) => onNavigate(event, about.ctaHref)}
              >
                {about.ctaLabel}
              </Button>
            </div>
          )}
        </div>

        {about.image?.src && (
          <div className="about-section__media">
            <div className="about-section__frame">
              <img
                src={about.image.src}
                alt={about.image.alt}
                width={about.image.width}
                height={about.image.height}
                loading="lazy"
                decoding="async"
                data-parallax="0.06"
                className="about-section__img"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

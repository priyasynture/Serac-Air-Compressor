'use client';
import { useReveal } from '../../hooks/useReveal';
import { IndustryIcon } from '../Icons';
import './IndustryGrid.css';

/**
 * 8-item "Industries We Serve" icon grid sourced from machineSections.industriesGrid.
 */
export function IndustryGrid({ industries }) {
  const [sectionRef, isVisible] = useReveal();

  if (!industries || !Array.isArray(industries.items)) return null;

  return (
    <section
      ref={sectionRef}
      className={`industries-section reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="industries-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow__line" aria-hidden="true" />
            <span>{industries.eyebrow}</span>
          </div>
          <h2 id="industries-heading" className="section-title">
            {industries.heading}
          </h2>
          {industries.subheading && (
            <p className="section-subtitle">{industries.subheading}</p>
          )}
        </div>

        <ul className="industries-grid">
          {industries.items.map((item) => (
            <li key={item.id} className="industry-card">
              <span className="industry-card__icon-box" aria-hidden="true">
                <IndustryIcon iconId={item.iconId} />
              </span>
              <h3 className="industry-card__name">{item.name}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

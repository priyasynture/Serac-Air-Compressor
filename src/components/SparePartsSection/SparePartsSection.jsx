'use client';
import { useState } from 'react';
import { useReveal } from '../../hooks/useReveal';
import { Button } from '../Button/Button';
import { ShieldCheckIcon } from '../Icons';
import './SparePartsSection.css';

/**
 * Home & Spare-Parts Section: Screw Compressor Spare Parts Solutions.
 * Clicking any card dynamically inspects its machine function, maintenance
 * benefit, and prepares an OEM spare part enquiry.
 */
export function SparePartsSection({ spares, onEnquire }) {
  const [sectionRef, isVisible] = useReveal();
  const items = spares?.items || [];
  const [selectedId, setSelectedId] = useState(() => items[0]?.id || '');

  if (!spares || items.length === 0) {
    return null;
  }

  const activePart = items.find((item) => item.id === selectedId) || items[0];

  return (
    <section
      id="spare-parts"
      ref={sectionRef}
      className={`spares-section reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="spares-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow__line" aria-hidden="true" />
            <span>{spares.eyebrow}</span>
          </div>
          <h2 id="spares-heading" className="section-title">
            {spares.heading}
          </h2>
          {spares.subheading && (
            <p className="section-subtitle">{spares.subheading}</p>
          )}
        </div>

        {/* Dynamic Selected Spare Part Inspector */}
        {activePart && (
          <div
            className="spare-inspector"
            role="region"
            aria-live="polite"
            aria-label="Selected spare part details"
          >
            <div className="spare-inspector__media">
              <img
                src={activePart.image}
                alt={activePart.name}
                width={activePart.width}
                height={activePart.height}
                loading="lazy"
                decoding="async"
                className="spare-inspector__img"
              />
            </div>

            <div className="spare-inspector__info">
              {activePart.role && (
                <div className="spare-inspector__meta">
                  <span className="spare-inspector__role">{activePart.role}</span>
                </div>
              )}

              <h3 className="spare-inspector__title">{activePart.name}</h3>

              {activePart.benefit && (
                <p className="spare-inspector__desc">{activePart.benefit}</p>
              )}

              {activePart.serviceHint && (
                <p className="spare-inspector__hint">
                  <ShieldCheckIcon className="spare-inspector__shield" />
                  <span>{activePart.serviceHint}</span>
                </p>
              )}
            </div>

            {typeof onEnquire === 'function' && (
              <div className="spare-inspector__action">
                <Button
                  variant="primary"
                  size="sm"
                  showArrow
                  onClick={(event) =>
                    onEnquire(
                      event,
                      'Screw Compressor Spare Parts',
                      `Spare Part Requirement: ${activePart.name}`
                    )
                  }
                >
                  Enquire {activePart.name}
                </Button>
              </div>
            )}
          </div>
        )}

        <ul className="spares-grid">
          {items.map((part) => {
            const isSelected = activePart && part.id === activePart.id;
            return (
              <li
                key={part.id}
                className={`spare-card ${isSelected ? 'spare-card--selected' : ''}`}
              >
                <button
                  type="button"
                  className="spare-card__trigger"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(part.id)}
                >
                  <div className="spare-card__frame">
                    <img
                      src={part.image}
                      alt={part.name}
                      width={part.width}
                      height={part.height}
                      loading="lazy"
                      decoding="async"
                      className="spare-card__img"
                    />
                  </div>
                  <div className="spare-card__meta">
                    <h3 className="spare-card__name">{part.name}</h3>
                    {part.role && <span className="spare-card__role">{part.role}</span>}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

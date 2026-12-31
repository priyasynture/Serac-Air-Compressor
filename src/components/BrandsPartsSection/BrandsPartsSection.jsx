'use client';
import { useState } from 'react';
import { useReveal } from '../../hooks/useReveal';
import { Button } from '../Button/Button';
import './BrandsPartsSection.css';

/**
 * Clean borderless "Parts Available For" logo showcase displaying only the
 * individual brand logos (no card boxes, no text labels below).
 */
export function BrandsPartsSection({ brandParts, onEnquire }) {
  const [sectionRef, isVisible] = useReveal();
  const [selectedBrand, setSelectedBrand] = useState('All');

  if (!brandParts) return null;

  const brandLogos =
    Array.isArray(brandParts.brandLogos) && brandParts.brandLogos.length > 0
      ? brandParts.brandLogos
      : (brandParts.allBrands || []).map((name) => ({
          id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          name,
          logo: '',
        }));

  const handleSelectBrand = (name) => {
    setSelectedBrand((prev) => (prev === name ? 'All' : name));
  };

  return (
    <section
      id="brands-parts"
      ref={sectionRef}
      className={`brands-parts-section reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="brands-parts-heading"
    >
      <div className="container">
        <div className="brands-parts__top">
          <div className="section-header brands-parts__header">
            <div className="section-eyebrow">
              <span className="section-eyebrow__line" aria-hidden="true" />
              <span>{brandParts.eyebrow}</span>
            </div>
            <h2 id="brands-parts-heading" className="section-title">
              {brandParts.heading}
            </h2>
          </div>

          {selectedBrand !== 'All' && (
            <div className="brands-parts__selected-cta">
              <Button
                variant="primary"
                size="sm"
                showArrow
                onClick={(event) =>
                  onEnquire?.(
                    event,
                    'Screw Air Compressor Spare Parts',
                    `Parts available for: ${selectedBrand}`
                  )
                }
              >
                Enquire Parts for {selectedBrand}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setSelectedBrand('All')}
              >
                Clear
              </Button>
            </div>
          )}
        </div>

        <ul className="brands-logo-wall" aria-label="Parts available for brands">
          {brandLogos.map((brand) => {
            const isActive = selectedBrand === brand.name;
            return (
              <li key={brand.id} className="brand-logo-item">
                <button
                  type="button"
                  title={`Parts available for ${brand.name}`}
                  aria-label={`Parts available for ${brand.name}`}
                  aria-pressed={isActive}
                  className={`brand-logo-btn ${isActive ? 'brand-logo-btn--active' : ''}`}
                  onClick={() => handleSelectBrand(brand.name)}
                >
                  {brand.logo ? (
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      loading="lazy"
                      decoding="async"
                      className="brand-logo-img"
                    />
                  ) : (
                    <span className="brand-logo-fallback">{brand.name}</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

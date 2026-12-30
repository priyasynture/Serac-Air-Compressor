'use client';
import { useState } from 'react';
import { useReveal } from '../../hooks/useReveal';
import { Button } from '../Button/Button';
import './BrandsPartsSection.css';

/**
 * Dynamic "Parts Available For" section showcasing all 19 supported compressor
 * brands with live search filtering, clickable brand chips, real brochure kit
 * previews, and direct spare-parts enquiry routing.
 */
export function BrandsPartsSection({ brandParts, onEnquire, onOpenVideo }) {
  const [sectionRef, isVisible] = useReveal();
  const [query, setQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');

  if (!brandParts) return null;

  const allBrands = brandParts.allBrands || [];
  const featuredKits = brandParts.featuredKits || [];
  const normalizedQuery = query.trim().toLowerCase();

  const filteredBrands = allBrands.filter((brand) =>
    brand.toLowerCase().includes(normalizedQuery)
  );

  const visibleKits = featuredKits.filter((kit) => {
    const matchesSelected =
      selectedBrand === 'All' ||
      kit.brand.toLowerCase().includes(selectedBrand.toLowerCase());
    const matchesQuery =
      !normalizedQuery ||
      kit.brand.toLowerCase().includes(normalizedQuery) ||
      kit.label.toLowerCase().includes(normalizedQuery);
    return matchesSelected && matchesQuery;
  });

  const handleSelectBrand = (brand) => {
    setSelectedBrand((prev) => (prev === brand ? 'All' : brand));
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
            {brandParts.subheading && (
              <p className="section-subtitle">{brandParts.subheading}</p>
            )}
          </div>

          <div className="brands-parts__search-wrap">
            <label htmlFor="brand-search-input" className="brands-parts__sr-only">
              Search compressor brand
            </label>
            <input
              id="brand-search-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search brand (e.g. Atlas Copco, ELGI, Kaeser)..."
              className="brands-parts__search"
            />
          </div>
        </div>

        <div className="brands-parts__overview">
          {brandParts.gridImage?.src && (
            <button
              type="button"
              className="brands-parts__grid-card"
              onClick={() =>
                onOpenVideo?.({
                  id: 'brands-grid-preview',
                  title: 'Parts Available For — Supported Brands',
                  category: 'Parts Available For',
                  poster: brandParts.gridImage.src,
                  alt: brandParts.gridImage.alt,
                  isPhotoPreview: true,
                  enquiryProduct: 'Screw Air Compressor Spare Parts',
                  summary: `Replacement parts available for: ${allBrands.join(', ')}.`,
                })
              }
              aria-label="Inspect full supported brands overview"
            >
              <img
                src={brandParts.gridImage.src}
                alt={brandParts.gridImage.alt}
                width={brandParts.gridImage.width}
                height={brandParts.gridImage.height}
                loading="lazy"
                decoding="async"
                className="brands-parts__grid-img"
              />
            </button>
          )}

          <div className="brands-parts__chips-wrap">
            <p className="brands-parts__chips-label">
              Showing {filteredBrands.length} of {allBrands.length} brands (click a brand to filter or enquire):
            </p>
            <ul className="brands-parts__chips" aria-label="Supported compressor brands">
              <li>
                <button
                  type="button"
                  className={`brands-parts__chip ${selectedBrand === 'All' ? 'brands-parts__chip--active' : ''}`}
                  aria-pressed={selectedBrand === 'All'}
                  onClick={() => setSelectedBrand('All')}
                >
                  All Brands
                </button>
              </li>
              {filteredBrands.map((brand) => {
                const isActive = selectedBrand === brand;
                return (
                  <li key={brand}>
                    <button
                      type="button"
                      className={`brands-parts__chip ${isActive ? 'brands-parts__chip--active' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => handleSelectBrand(brand)}
                    >
                      {brand}
                    </button>
                  </li>
                );
              })}
            </ul>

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
              </div>
            )}
          </div>
        </div>

        {visibleKits.length > 0 && (
          <ul className="brands-kits-grid" aria-label="Brand spare parts kits">
            {visibleKits.map((kit) => (
              <li key={kit.id} className="brand-kit-card">
                <button
                  type="button"
                  className="brand-kit-card__media"
                  onClick={() =>
                    onOpenVideo?.({
                      id: kit.id,
                      title: kit.label,
                      category: 'Parts Available For',
                      poster: kit.image,
                      alt: kit.label,
                      isPhotoPreview: true,
                      enquiryProduct: 'Screw Air Compressor Spare Parts',
                      summary: `${kit.label}. Supplied by SERAC Air India Pvt. Ltd.`,
                    })
                  }
                  aria-label={`Preview ${kit.label}`}
                >
                  <img
                    src={kit.image}
                    alt={kit.label}
                    width={kit.width}
                    height={kit.height}
                    loading="lazy"
                    decoding="async"
                    className="brand-kit-card__img"
                  />
                </button>
                <div className="brand-kit-card__footer">
                  <span className="brand-kit-card__tag">Parts available for</span>
                  <h3 className="brand-kit-card__name">{kit.brand}</h3>
                  <Button
                    variant="secondary"
                    size="sm"
                    showArrow
                    onClick={(event) =>
                      onEnquire?.(
                        event,
                        'Screw Air Compressor Spare Parts',
                        `Parts available for: ${kit.brand}`
                      )
                    }
                  >
                    Enquire
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

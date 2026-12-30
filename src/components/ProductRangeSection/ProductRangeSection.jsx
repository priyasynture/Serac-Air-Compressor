'use client';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { CheckIcon } from '../Icons';
import './ProductRangeSection.css';

/**
 * Interactive Machine Card featuring transparent PNG image with hover lift/zoom,
 * model title, short description, clean 4-6 spec list, interactive technical-level
 * tabs, and a "Get Quote" button pre-filling the enquiry form.
 */
function MachineCard({
  machine,
  primaryCtaLabel = 'Get Quote',
  secondaryCtaLabel = 'View Details',
  onNavigate,
  onEnquire,
}) {
  const levels =
    Array.isArray(machine.levels) && machine.levels.length > 0
      ? machine.levels
      : [
          { id: 'lvl-specs', label: 'Technical Specs', isSpecTab: true },
        ];
  const [activeLevelId, setActiveLevelId] = useState(() =>
    levels.find((l) => l.isSpecTab)?.id || levels[0]?.id
  );

  const specs = Array.isArray(machine.specs) ? machine.specs : [];
  const activeLevel = levels.find((l) => l.id === activeLevelId) || levels[0];
  const imgSrc = machine.image?.src || machine.image;
  const imgAlt = machine.image?.alt || machine.title;

  return (
    <article className="machine-card" aria-label={machine.title}>
      <div className="machine-card__frame">
        <img
          src={imgSrc}
          alt={imgAlt}
          width={machine.image?.width || 480}
          height={machine.image?.height || 360}
          loading="lazy"
          decoding="async"
          className="machine-card__img"
        />
      </div>

      <div className="machine-card__body">
        <div className="machine-card__head">
          {machine.code && <span className="machine-card__tag">Model {machine.code}</span>}
          <h3 className="machine-card__title">{machine.title}</h3>
          {(machine.description || machine.summary) && (
            <p className="machine-card__desc">{machine.description || machine.summary}</p>
          )}
        </div>

        {/* Interactive Technical Level Tabs */}
        <div
          className="machine-card__tabs"
          role="tablist"
          aria-label={`Technical levels for ${machine.title}`}
        >
          {levels.map((level) => {
            const isActive = level.id === activeLevel.id;
            return (
              <button
                key={level.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`machine-card__tab ${isActive ? 'machine-card__tab--active' : ''}`}
                onClick={() => setActiveLevelId(level.id)}
              >
                {level.label}
              </button>
            );
          })}
        </div>

        <div className="machine-card__panel" role="tabpanel">
          {activeLevel.isSpecTab || specs.length > 0 && activeLevel.id === 'lvl-specs' ? (
            <dl className="machine-card__specs">
              {specs.map((spec) => (
                <div key={spec.label} className="machine-card__spec-row">
                  <dt className="machine-card__spec-label">{spec.label}</dt>
                  <dd className="machine-card__spec-value">{spec.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <div className="machine-card__level-content">
              {activeLevel.summary && (
                <p className="machine-card__level-summary">{activeLevel.summary}</p>
              )}
              {Array.isArray(activeLevel.points) && activeLevel.points.length > 0 && (
                <ul className="machine-card__uses">
                  {activeLevel.points.map((point) => (
                    <li key={point} className="machine-card__use-item">
                      <span className="machine-card__check" aria-hidden="true">
                        <CheckIcon />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="machine-card__actions">
          <Button
            variant="primary"
            size="sm"
            showArrow
            onClick={(event) =>
              onEnquire(
                event,
                machine.enquiryProduct || machine.title,
                `Requesting quote for ${machine.title}`
              )
            }
          >
            {primaryCtaLabel}
          </Button>

          <Button
            href={machine.detailsHref || '/products'}
            variant="secondary"
            size="sm"
            onClick={(event) => onNavigate(event, machine.detailsHref || '/products')}
          >
            {secondaryCtaLabel}
          </Button>
        </div>
      </div>
    </article>
  );
}

/**
 * Home Page Section: Interactive Machine Range & Technical Levels
 * Renders exactly 2 responsive columns on desktop, stacked on mobile.
 */
export function ProductRangeSection({ machineCatalog, onNavigate, onEnquire }) {
  const items = Array.isArray(machineCatalog?.items) ? machineCatalog.items : [];

  if (!machineCatalog || items.length === 0) {
    return null;
  }

  return (
    <section
      id="products"
      className="products-section"
      aria-labelledby="products-heading"
    >
      <div className="container">
        <div className="products-section__top">
          <div className="section-header products-section__header">
            <div className="section-eyebrow">
              <span className="section-eyebrow__line" aria-hidden="true" />
              <span>{machineCatalog.eyebrow}</span>
            </div>
            <h2 id="products-heading" className="section-title">
              {machineCatalog.heading}
            </h2>
            {machineCatalog.subheading && (
              <p className="section-subtitle">{machineCatalog.subheading}</p>
            )}
          </div>

          <div className="products-section__controls">
            <Button
              href="/products"
              variant="secondary"
              size="sm"
              showArrow
              onClick={(event) => onNavigate(event, '/products')}
            >
              Full Catalog
            </Button>
          </div>
        </div>

        <div className="products-grid products-grid--two-col">
          {items.map((machine) => (
            <MachineCard
              key={machine.id}
              machine={machine}
              primaryCtaLabel={machineCatalog.primaryCtaLabel || 'Get Quote'}
              secondaryCtaLabel={machineCatalog.secondaryCtaLabel || 'View Details'}
              onNavigate={onNavigate}
              onEnquire={onEnquire}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

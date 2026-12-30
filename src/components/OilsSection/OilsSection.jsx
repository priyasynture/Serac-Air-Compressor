'use client';
import { useState } from 'react';
import { useReveal } from '../../hooks/useReveal';
import { Button } from '../Button/Button';
import { ShieldCheckIcon } from '../Icons';
import './OilsSection.css';

/**
 * Dynamic Compressor Oils showcase featuring interactive oil tabs
 * (Screw Air Compressor Oil & Piston Air Compressor Oil SC 300),
 * Photo / Spec-Label view toggle, Part No., MRP, working hours, and enquiry action.
 */
export function OilsSection({ oils, onEnquire }) {
  const [sectionRef, isVisible] = useReveal();
  const items = oils?.items || [];
  const [activeId, setActiveId] = useState(() => items[0]?.id || '');
  const [viewMode, setViewMode] = useState('photo');

  if (!oils || items.length === 0) return null;

  const activeOil = items.find((item) => item.id === activeId) || items[0];
  const displayMedia = viewMode === 'label' && activeOil.labelImage ? activeOil.labelImage : activeOil.photo;

  return (
    <section
      id="compressor-oils"
      ref={sectionRef}
      className={`oils-section reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="oils-heading"
    >
      <div className="container">
        <div className="oils-section__top">
          <div className="section-header oils-section__header">
            <div className="section-eyebrow">
              <span className="section-eyebrow__line" aria-hidden="true" />
              <span>{oils.eyebrow}</span>
            </div>
            <h2 id="oils-heading" className="section-title">
              {oils.heading}
            </h2>
            {oils.subheading && (
              <p className="section-subtitle">{oils.subheading}</p>
            )}
          </div>

          <div className="ds-tablist oils-section__tabs" role="tablist" aria-label="Select compressor oil type">
            {items.map((oil) => {
              const isSelected = oil.id === activeOil.id;
              return (
                <button
                  key={oil.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`ds-tab ${isSelected ? 'ds-tab--active' : ''}`}
                  onClick={() => {
                    setActiveId(oil.id);
                    setViewMode('photo');
                  }}
                >
                  {oil.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="oil-panel" role="tabpanel" aria-label={activeOil.title}>
          <div className="oil-panel__media-col">
            <div className="oil-panel__frame">
              <img
                src={displayMedia.src}
                alt={displayMedia.alt}
                width={displayMedia.width}
                height={displayMedia.height}
                loading="lazy"
                decoding="async"
                className="oil-panel__img"
              />
            </div>

            {activeOil.labelImage && (
              <div className="oil-panel__view-toggle" role="group" aria-label="Switch oil image view">
                <button
                  type="button"
                  className={`oil-panel__toggle-btn ${viewMode === 'photo' ? 'oil-panel__toggle-btn--active' : ''}`}
                  aria-pressed={viewMode === 'photo'}
                  onClick={() => setViewMode('photo')}
                >
                  Product Photo
                </button>
                <button
                  type="button"
                  className={`oil-panel__toggle-btn ${viewMode === 'label' ? 'oil-panel__toggle-btn--active' : ''}`}
                  aria-pressed={viewMode === 'label'}
                  onClick={() => setViewMode('label')}
                >
                  Spec Label
                </button>
              </div>
            )}
          </div>

          <div className="oil-panel__info">
            <span className="oil-panel__subtitle">{activeOil.subtitle}</span>
            <h3 className="oil-panel__title">{activeOil.title}</h3>

            <dl className="oil-specs">
              <div className="oil-specs__item">
                <dt>Net Volume</dt>
                <dd>{activeOil.volume}</dd>
              </div>
              <div className="oil-specs__item">
                <dt>Part No.</dt>
                <dd>{activeOil.partNo}</dd>
              </div>
              <div className="oil-specs__item">
                <dt>MRP</dt>
                <dd>{activeOil.mrp}</dd>
              </div>
              <div className="oil-specs__item">
                <dt>Service Life</dt>
                <dd>{activeOil.workingLife}</dd>
              </div>
            </dl>

            <ul className="oil-panel__features">
              {activeOil.features.map((feat) => (
                <li key={feat} className="oil-panel__feature">
                  <ShieldCheckIcon className="oil-panel__check" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {activeOil.warning && (
              <p className="oil-panel__warning" role="note">
                Note: {activeOil.warning}
              </p>
            )}

            <div className="oil-panel__actions">
              <Button
                variant="primary"
                showArrow
                onClick={(event) =>
                  onEnquire?.(
                    event,
                    activeOil.enquiryProduct,
                    `Enquiry for ${activeOil.title} (Part No. ${activeOil.partNo}, ${activeOil.volume})`
                  )
                }
              >
                Enquire Now
              </Button>
            </div>
          </div>
        </div>

        {Array.isArray(oils.compatibleWith) && oils.compatibleWith.length > 0 && (
          <div className="oil-compat">
            <span className="oil-compat__label">Compatible with:</span>
            <ul className="oil-compat__list">
              {oils.compatibleWith.map((item) => (
                <li key={item} className="oil-compat__pill">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

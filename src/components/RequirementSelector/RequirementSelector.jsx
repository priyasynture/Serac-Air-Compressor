'use client';
import { useState } from 'react';
import { useReveal } from '../../hooks/useReveal';
import { Button } from '../Button/Button';
import { PlayIcon, SlidersIcon } from '../Icons';
import './RequirementSelector.css';

/**
 * Compact Interactive System Selector allowing buyers to pair compressor load,
 * air dryer type, and receiver/piping setup with essential specs only.
 */
export function RequirementSelector({ selector, videos, onEnquire, onOpenVideo }) {
  const [sectionRef, isVisible] = useReveal();
  const demandOptions = selector?.demandOptions || [];
  const dryerOptions = selector?.dryerOptions || [];
  const distributionOptions = selector?.distributionOptions || [];

  const [selectedDemandId, setSelectedDemandId] = useState(
    () => demandOptions[0]?.id || ''
  );
  const [selectedDryerId, setSelectedDryerId] = useState(
    () => dryerOptions[0]?.id || ''
  );
  const [selectedDistId, setSelectedDistId] = useState(
    () => distributionOptions[0]?.id || ''
  );

  if (!selector || demandOptions.length === 0) return null;

  const activeDemand =
    demandOptions.find((item) => item.id === selectedDemandId) || demandOptions[0];
  const activeDryer =
    dryerOptions.find((item) => item.id === selectedDryerId) || dryerOptions[0];
  const activeDist =
    distributionOptions.find((item) => item.id === selectedDistId) ||
    distributionOptions[0];

  const matchingVideo =
    (videos || []).find((vid) => vid.id === activeDemand?.videoId) || (videos || [])[0];

  const assembledSummary = [
    `Compressor: ${activeDemand.recommendedCompressor} (${activeDemand.capacity})`,
    activeDryer ? `Dryer: ${activeDryer.label} (${activeDryer.capacity})` : '',
    activeDist ? `Storage & Piping: ${activeDist.label}` : '',
  ]
    .filter(Boolean)
    .join(' | ');

  return (
    <section
      id="system-selector"
      ref={sectionRef}
      className={`selector-section reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="selector-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow__line" aria-hidden="true" />
            <span>{selector.eyebrow}</span>
          </div>
          <h2 id="selector-heading" className="section-title">
            {selector.heading}
          </h2>
        </div>

        <div className="selector-layout">
          <div className="selector-panel">
            <div className="selector-group">
              <div className="selector-group__head">
                <SlidersIcon className="selector-group__icon" />
                <span className="selector-group__label">1. Air Demand Pattern</span>
              </div>
              <div className="selector-options selector-options--3" role="radiogroup" aria-label="Air demand pattern">
                {demandOptions.map((option) => {
                  const isActive = option.id === activeDemand.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      className={`selector-pill ${isActive ? 'selector-pill--active' : ''}`}
                      onClick={() => setSelectedDemandId(option.id)}
                    >
                      <span className="selector-pill__title">{option.label}</span>
                      <span className="selector-pill__hint">{option.hint}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {dryerOptions.length > 0 && (
              <div className="selector-group">
                <span className="selector-group__label">2. Moisture Removal Dryer</span>
                <div className="selector-options" role="radiogroup" aria-label="Air dryer type">
                  {dryerOptions.map((option) => {
                    const isActive = activeDryer && option.id === activeDryer.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        className={`selector-pill ${isActive ? 'selector-pill--active' : ''}`}
                        onClick={() => setSelectedDryerId(option.id)}
                      >
                        <span className="selector-pill__title">{option.label}</span>
                        <span className="selector-pill__hint">{option.capacity}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {distributionOptions.length > 0 && (
              <div className="selector-group">
                <span className="selector-group__label">3. Air Storage & Piping</span>
                <div
                  className="selector-options"
                  role="radiogroup"
                  aria-label="Storage and distribution"
                >
                  {distributionOptions.map((option) => {
                    const isActive = activeDist && option.id === activeDist.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        className={`selector-pill ${isActive ? 'selector-pill--active' : ''}`}
                        onClick={() => setSelectedDistId(option.id)}
                      >
                        <span className="selector-pill__title">{option.label}</span>
                        <span className="selector-pill__hint">{option.capacity}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <aside
            className="selector-summary"
            role="region"
            aria-live="polite"
            aria-label="Recommended compressed air system"
          >
            <div className="selector-summary__kicker">RECOMMENDED SERAC PACKAGE</div>

            <h3 className="selector-summary__title">
              {activeDemand.recommendedCompressor}
            </h3>

            <dl className="selector-summary__specs">
              <div className="selector-summary__spec-row">
                <dt className="selector-summary__spec-label">Compressor Range</dt>
                <dd className="selector-summary__spec-val">{activeDemand.capacity}</dd>
              </div>

              {activeDryer && (
                <div className="selector-summary__spec-row">
                  <dt className="selector-summary__spec-label">Air Treatment</dt>
                  <dd className="selector-summary__spec-val">
                    {activeDryer.label} ({activeDryer.capacity})
                  </dd>
                </div>
              )}

              {activeDist && (
                <div className="selector-summary__spec-row">
                  <dt className="selector-summary__spec-label">Storage & Piping</dt>
                  <dd className="selector-summary__spec-val">{activeDist.label}</dd>
                </div>
              )}

              {selector.sparesSummary && (
                <div className="selector-summary__spec-row">
                  <dt className="selector-summary__spec-label">OEM Spares Kit</dt>
                  <dd className="selector-summary__spec-val">{selector.sparesSummary}</dd>
                </div>
              )}
            </dl>

            <div className="selector-summary__actions">
              <Button
                variant="primary"
                size="sm"
                showArrow
                onClick={(event) =>
                  onEnquire(event, activeDemand.enquiryProduct, assembledSummary)
                }
              >
                Request Selected Quote
              </Button>

              {matchingVideo && typeof onOpenVideo === 'function' && (
                <button
                  type="button"
                  className="selector-video-btn"
                  onClick={() => onOpenVideo(matchingVideo)}
                >
                  <PlayIcon />
                  <span>Watch Reel</span>
                </button>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

'use client';
import { useState } from 'react';
import { useReveal } from '../../hooks/useReveal';
import { Button } from '../Button/Button';
import { WrenchIcon } from '../Icons';
import './PlantAirGuideSection.css';

/**
 * Home Page Section: Turnkey Plant Air Network Layout & Preventive OEM Maintenance Guide.
 * Switches smoothly between the 5-stage piping architecture and spare-parts care checklist.
 */
export function PlantAirGuideSection({ guide, onEnquire }) {
  const [sectionRef, isVisible] = useReveal();
  const [activeTab, setActiveTab] = useState('layout');

  if (!guide) return null;

  const tabs = guide.tabs || [];
  const layoutChain = guide.layoutChain || [];
  const maintenanceChecklist = guide.maintenanceChecklist || [];

  return (
    <section
      id="plant-guide"
      ref={sectionRef}
      className={`plant-guide reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="plant-guide-heading"
    >
      <div className="container">
        <div className="plant-guide__top">
          <div className="section-header plant-guide__header">
            <div className="section-eyebrow">
              <span className="section-eyebrow__line" aria-hidden="true" />
              <span>{guide.eyebrow}</span>
            </div>
            <h2 id="plant-guide-heading" className="section-title">
              {guide.heading}
            </h2>
            {guide.subheading && (
              <p className="section-subtitle">{guide.subheading}</p>
            )}
          </div>

          <div className="plant-guide__tabs" role="tablist" aria-label="Plant air guide views">
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`plant-guide__tab ${isSelected ? 'plant-guide__tab--active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {activeTab === 'layout' ? (
          <ol className="plant-layout-chain" aria-label="Turnkey plant air flow">
            {layoutChain.map((stage) => (
              <li key={stage.id} className="plant-stage-card">
                <h3 className="plant-stage-card__title">{stage.title}</h3>
                <p className="plant-stage-card__equipment">{stage.equipment}</p>
                {stage.role && <p className="plant-stage-card__role">{stage.role}</p>}
              </li>
            ))}
          </ol>
        ) : (
          <div className="plant-maintenance">
            <ul className="plant-maintenance__grid">
              {maintenanceChecklist.map((item) => (
                <li key={item.id} className="maintenance-card">
                  <div className="maintenance-card__head">
                    <span className="maintenance-card__icon" aria-hidden="true">
                      <WrenchIcon />
                    </span>
                    <span className="maintenance-card__focus">{item.focus}</span>
                  </div>
                  <h3 className="maintenance-card__title">{item.partGroup}</h3>
                  <p className="maintenance-card__summary">{item.summary}</p>
                </li>
              ))}
            </ul>

            <div className="plant-maintenance__footer">
              <Button
                variant="primary"
                size="sm"
                showArrow
                onClick={(event) =>
                  onEnquire(
                    event,
                    'Screw Compressor Spare Parts',
                    'Preventive maintenance spare parts kit request'
                  )
                }
              >
                Order Preventive Maintenance Spares
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

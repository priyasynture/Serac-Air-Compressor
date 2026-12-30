'use client';
import { useState } from 'react';
import { useReveal } from '../../hooks/useReveal';
import { Button } from '../Button/Button';
import './PurchaseValueSection.css';

/**
 * Interactive Home Section: Tabbed machine & OEM spare parts value cards,
 * paired with a clean single-row machine-stage protection strip.
 */
export function PurchaseValueSection({ purchaseValue, onNavigate }) {
  const [sectionRef, isVisible] = useReveal();
  const tabs = purchaseValue?.tabs || [];
  const [activeTabId, setActiveTabId] = useState(() => tabs[0]?.id || 'machines');

  if (!purchaseValue || tabs.length === 0) return null;

  const activeTab = tabs.find((tab) => tab.id === activeTabId) || tabs[0];

  return (
    <section
      id="purchase-value"
      ref={sectionRef}
      className={`purchase-section reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="purchase-value-heading"
    >
      <div className="container">
        <div className="purchase-section__top">
          <div className="section-header purchase-section__header">
            <div className="section-eyebrow">
              <span className="section-eyebrow__line" aria-hidden="true" />
              <span>{purchaseValue.eyebrow}</span>
            </div>
            <h2 id="purchase-value-heading" className="section-title">
              {purchaseValue.heading}
            </h2>
          </div>

          <div
            className="purchase-tabs"
            role="tablist"
            aria-label="Purchase value perspective"
          >
            {tabs.map((tab) => {
              const isSelected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`purchase-tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`purchase-panel-${tab.id}`}
                  className={`purchase-tab ${isSelected ? 'purchase-tab--active' : ''}`}
                  onClick={() => setActiveTabId(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="purchase-main">
          <div
            role="tabpanel"
            id={`purchase-panel-${activeTab.id}`}
            aria-labelledby={`purchase-tab-${activeTab.id}`}
            className="purchase-panel"
          >
            <div className="purchase-cards">
              {activeTab.cards.map((card) => (
                <article key={card.id} className="purchase-card">
                  <h3 className="purchase-card__title">{card.title}</h3>
                  <p className="purchase-card__desc">{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width Single-Line Horizontal Machine Stage Protection Strip */}
        <div className="purchase-synergy" aria-label={purchaseValue.synergyTitle}>
          <div className="purchase-synergy__bar">
            <h3 className="purchase-synergy__title">{purchaseValue.synergyTitle}</h3>
            <Button
              href={purchaseValue.ctaHref}
              variant="light"
              size="sm"
              showArrow
              onClick={(event) => onNavigate(event, purchaseValue.ctaHref)}
            >
              {purchaseValue.ctaLabel}
            </Button>
          </div>

          <ul className="purchase-synergy__row">
            {purchaseValue.synergyPairs.map((pair) => (
              <li key={pair.id} className="purchase-synergy__item">
                <span className="purchase-synergy__stage">{pair.stage}</span>
                <strong className="purchase-synergy__parts">{pair.parts}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

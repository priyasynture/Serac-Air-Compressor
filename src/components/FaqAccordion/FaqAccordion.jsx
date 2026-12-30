'use client';
import { useState } from 'react';
import { useReveal } from '../../hooks/useReveal';
import { ChevronDownIcon } from '../Icons';
import './FaqAccordion.css';

/**
 * Accessible 5-question FAQ accordion with smooth height transition.
 */
export function FaqAccordion({ faq }) {
  const [sectionRef, isVisible] = useReveal();
  const [openId, setOpenId] = useState(() => faq?.items?.[0]?.id || null);

  if (!faq || !Array.isArray(faq.items) || faq.items.length === 0) return null;

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className={`faq-section reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="faq-heading"
    >
      <div className="container faq-section__inner">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow__line" aria-hidden="true" />
            <span>{faq.eyebrow}</span>
          </div>
          <h2 id="faq-heading" className="section-title">
            {faq.heading}
          </h2>
          {faq.subheading && (
            <p className="section-subtitle">{faq.subheading}</p>
          )}
        </div>

        <ul className="faq-list">
          {faq.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <li key={item.id} className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
                <h3 className="faq-item__heading">
                  <button
                    id={buttonId}
                    type="button"
                    className="faq-item__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span>{item.question}</span>
                    <ChevronDownIcon className="faq-item__chevron" />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-item__panel"
                >
                  <div className="faq-item__panel-inner">
                    <p className="faq-item__answer">{item.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

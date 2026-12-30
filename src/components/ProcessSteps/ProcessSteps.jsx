'use client';
import { useReveal } from '../../hooks/useReveal';
import { ChevronRightIcon } from '../Icons';
import './ProcessSteps.css';

/**
 * 4-stage continuous compressed-air flow chain with numbered medallions
 * and directional chain links between Air Intake -> Compression -> Oil Separation -> Cooling.
 */
export function ProcessSteps({ processSteps }) {
  const [sectionRef, isVisible] = useReveal();

  if (!processSteps || !Array.isArray(processSteps.steps)) return null;

  return (
    <section
      ref={sectionRef}
      className={`process-section reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="process-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow__line" aria-hidden="true" />
            <span>{processSteps.eyebrow}</span>
          </div>
          <h2 id="process-heading" className="section-title">
            {processSteps.heading}
          </h2>
          {processSteps.subheading && (
            <p className="section-subtitle">{processSteps.subheading}</p>
          )}
        </div>

        <ol className="process-chain">
          {processSteps.steps.map((step, index) => {
            const isLast = index === processSteps.steps.length - 1;
            return (
              <li key={step.id} className="process-link">
                <div className="process-link__track" aria-hidden="true">
                  <span className="process-link__node">{step.number}</span>
                  {!isLast && (
                    <span className="process-link__bridge">
                      <span className="process-link__line" />
                      <span className="process-link__arrow">
                        <ChevronRightIcon />
                      </span>
                    </span>
                  )}
                </div>

                <div className="process-link__card">
                  <h3 className="process-link__title">{step.title}</h3>
                  <p className="process-link__desc">{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

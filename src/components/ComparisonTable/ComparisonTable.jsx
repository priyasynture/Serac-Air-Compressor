'use client';
import { useReveal } from '../../hooks/useReveal';
import './ComparisonTable.css';

/**
 * Side-by-side architecture comparison: Fixed Speed vs VFD Screw Compressor.
 * Renders the two drive systems as distinct comparison panels for effortless scanning.
 */
export function ComparisonTable({ comparison }) {
  const [sectionRef, isVisible] = useReveal();

  if (!comparison || !Array.isArray(comparison.rows)) return null;

  const fixedTitle = comparison.headers?.[1] || 'Fixed Speed Screw Compressor';
  const vfdTitle = comparison.headers?.[2] || 'VFD Screw Compressor';

  return (
    <section
      ref={sectionRef}
      className={`comparison-section reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="comparison-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow__line" aria-hidden="true" />
            <span>{comparison.eyebrow}</span>
          </div>
          <h2 id="comparison-heading" className="section-title">
            {comparison.heading}
          </h2>
          {comparison.subheading && (
            <p className="section-subtitle">{comparison.subheading}</p>
          )}
        </div>

        <div className="compare-grid">
          {/* Fixed Speed Drive Panel */}
          <article className="compare-panel" aria-label={fixedTitle}>
            <div className="compare-panel__header compare-panel__header--fixed">
              <h3 className="compare-panel__title">{fixedTitle}</h3>
            </div>

            <dl className="compare-panel__list">
              {comparison.rows.map((row) => (
                <div key={`fixed-${row.id}`} className="compare-panel__row">
                  <dt className="compare-panel__label">{row.parameter}</dt>
                  <dd className="compare-panel__val">{row.fixed}</dd>
                </div>
              ))}
            </dl>
          </article>

          {/* VFD Drive Panel */}
          <article
            className="compare-panel compare-panel--vfd"
            aria-label={vfdTitle}
          >
            <div className="compare-panel__header compare-panel__header--vfd">
              <h3 className="compare-panel__title">{vfdTitle}</h3>
            </div>

            <dl className="compare-panel__list">
              {comparison.rows.map((row) => (
                <div key={`vfd-${row.id}`} className="compare-panel__row">
                  <dt className="compare-panel__label">{row.parameter}</dt>
                  <dd className="compare-panel__val compare-panel__val--vfd">
                    {row.vfd}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}

'use client';
import { useReveal } from '../../hooks/useReveal';
import './ManufacturingSection.css';

/**
 * Manufacturing & Testing facility showcase with click-to-inspect lightbox
 * reusing the existing VideoModal previewer.
 */
export function ManufacturingSection({ manufacturing, onOpenVideo }) {
  const [sectionRef, isVisible] = useReveal();
  const items = manufacturing?.items || [];

  if (!manufacturing || items.length === 0) return null;

  return (
    <section
      id="manufacturing"
      ref={sectionRef}
      className={`mfg-section reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="mfg-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow__line" aria-hidden="true" />
            <span>{manufacturing.eyebrow}</span>
          </div>
          <h2 id="mfg-heading" className="section-title">
            {manufacturing.heading}
          </h2>
          {manufacturing.subheading && (
            <p className="section-subtitle">{manufacturing.subheading}</p>
          )}
        </div>

        <ul className="mfg-grid">
          {items.map((item) => (
            <li key={item.id} className="mfg-card">
              <button
                type="button"
                className="mfg-card__trigger"
                onClick={() =>
                  onOpenVideo?.({
                    id: item.id,
                    title: item.caption,
                    category: item.tag,
                    poster: item.image,
                    alt: item.alt,
                    isPhotoPreview: true,
                    enquiryProduct: 'Screw Air Compressor Spare Parts',
                    summary: `${item.caption} — SERAC Air India Pvt. Ltd. in-house manufacturing and quality testing.`,
                  })
                }
                aria-label={`Inspect ${item.caption}`}
              >
                <div className="mfg-card__frame">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                    className="mfg-card__img"
                  />
                </div>
                <div className="mfg-card__footer">
                  <span className="mfg-card__tag">{item.tag}</span>
                  <h3 className="mfg-card__caption">{item.caption}</h3>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

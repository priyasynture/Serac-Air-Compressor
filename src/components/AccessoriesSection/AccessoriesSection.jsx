'use client';
import { useReveal } from '../../hooks/useReveal';
import './AccessoriesSection.css';

/**
 * Home Page Section: Accessories grid (4:3 image + animated name).
 */
export function AccessoriesSection({ accessories }) {
  const [sectionRef, isVisible] = useReveal();

  if (!accessories || !Array.isArray(accessories.items) || accessories.items.length === 0) {
    return null;
  }

  return (
    <section
      id="accessories"
      ref={sectionRef}
      className={`accessories-section reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="accessories-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow__line" aria-hidden="true" />
            <span>{accessories.eyebrow}</span>
          </div>
          <h2 id="accessories-heading" className="section-title">
            {accessories.heading}
          </h2>
          {accessories.subheading && (
            <p className="section-subtitle">{accessories.subheading}</p>
          )}
        </div>

        <ul className="accessories-grid">
          {accessories.items.map((item) => (
            <li key={item.id} className="accessory-card">
              <div className="accessory-card__frame">
                <img
                  src={item.image}
                  alt={item.name}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className="accessory-card__img"
                />
              </div>
              <h3 className="accessory-card__name">{item.name}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

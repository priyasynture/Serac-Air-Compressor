'use client';
import { useReveal } from '../../hooks/useReveal';
import { CheckIcon } from '../Icons';
import './WhyChooseUsSection.css';

/**
 * Home Page Section: Why Choose Us (2-column split following reference layout).
 */
export function WhyChooseUsSection({ whyChooseUs }) {
  const [sectionRef, isVisible] = useReveal();

  if (!whyChooseUs) return null;

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      className={`why-section reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="why-heading"
    >
      <div className="container why-section__grid">
        <div className="why-section__left">
          <div className="section-eyebrow">
            <span className="section-eyebrow__line" aria-hidden="true" />
            <span>{whyChooseUs.eyebrow}</span>
          </div>
          <h2 id="why-heading" className="why-section__title">
            {whyChooseUs.heading}
          </h2>

          {whyChooseUs.image?.src && (
            <div className="why-section__frame">
              <img
                src={whyChooseUs.image.src}
                alt={whyChooseUs.image.alt}
                width={whyChooseUs.image.width}
                height={whyChooseUs.image.height}
                loading="lazy"
                decoding="async"
                data-parallax="0.06"
                className="why-section__img"
              />
            </div>
          )}
        </div>

        <ul className="why-list">
          {whyChooseUs.items.map((item) => (
            <li key={item.id} className="why-card">
              <span className="why-card__check" aria-hidden="true">
                <CheckIcon />
              </span>
              <div className="why-card__body">
                <h3 className="why-card__title">{item.title}</h3>
                <p className="why-card__desc">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

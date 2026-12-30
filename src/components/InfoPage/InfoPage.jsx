'use client';
import { Button } from '../Button/Button';
import { PageBanner } from '../PageBanner/PageBanner';
import './InfoPage.css';

/**
 * Reusable config-driven corporate page used for Industries and Clientele routes.
 * Renders PageBanner cleanly above the content grid (no cards inside the banner section).
 */
export function InfoPage({ pageData, onNavigate }) {
  if (!pageData) return null;

  return (
    <article className="info-page" aria-labelledby="info-page-heading">
      <PageBanner
        crumb={pageData.crumb}
        eyebrow={pageData.eyebrow}
        heading={pageData.heading}
        headingId="info-page-heading"
        intro={pageData.intro}
        bannerImage={pageData.bannerImage}
        onNavigate={onNavigate}
      />

      <section className="info-page__body" aria-label={pageData.crumb}>
        <div className="container">
          <ul className="info-page__grid">
            {pageData.cards.map((card) => (
              <li key={card.id} className="info-page__card">
                <h2 className="info-page__card-title">{card.title}</h2>
                <p className="info-page__card-desc">{card.description}</p>
              </li>
            ))}
          </ul>

          <div className="info-page__actions">
            <Button
              href={pageData.ctaHref}
              variant="primary"
              showArrow
              onClick={(event) => onNavigate(event, pageData.ctaHref)}
            >
              {pageData.ctaLabel}
            </Button>
            <Button
              href="/contact"
              variant="secondary"
              onClick={(event) => onNavigate(event, '/contact')}
            >
              Enquire Now
            </Button>
          </div>
        </div>
      </section>
    </article>
  );
}

'use client';
import { Button } from '../Button/Button';
import { ChevronLeftIcon } from '../Icons';
import './WhyChooseUsPage.css';

/**
 * Dedicated Why Choose Us page sourced from siteConfig.whyChooseUs.
 * Displays a horizontal 3-card highlights bar, a balanced 2+3 architectural
 * differentiator grid, and an engineering consultation CTA bar.
 */
export function WhyChooseUsPage({ whyChooseUs, onNavigate }) {
  if (!whyChooseUs) return null;

  return (
    <article className="wcu-page" aria-labelledby="wcu-page-heading">
      <header className="wcu-page__header">
        <div className="container">
          <nav className="wcu-page__breadcrumb" aria-label="Breadcrumb">
            <a
              href="/"
              className="wcu-page__back-link"
              onClick={(event) => onNavigate(event, '/')}
            >
              <ChevronLeftIcon />
              <span>Back to Home</span>
            </a>
            <span className="wcu-page__crumb-sep" aria-hidden="true">/</span>
            <span className="wcu-page__crumb-current" aria-current="page">
              Why Choose Us
            </span>
          </nav>

          <div className="wcu-page__intro">
            <div className="wcu-page__eyebrow">
              <span className="wcu-page__eyebrow-line" aria-hidden="true" />
              <span>{whyChooseUs.eyebrow}</span>
            </div>

            <h1 id="wcu-page-heading" className="wcu-page__title">
              {whyChooseUs.heading}
            </h1>

            {whyChooseUs.subheading && (
              <p className="wcu-page__subtitle">{whyChooseUs.subheading}</p>
            )}
          </div>

          {Array.isArray(whyChooseUs.highlights) && (
            <ul className="wcu-page__stats" aria-label="Service highlights">
              {whyChooseUs.highlights.map((stat) => (
                <li key={stat.id} className="wcu-page__stat">
                  <span className="wcu-page__stat-value">{stat.value}</span>
                  <span className="wcu-page__stat-label">{stat.label}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>

      <section className="wcu-page__body" aria-label="Core reasons to choose SERAC AIR INDIA">
        <div className="container">
          <ul className="wcu-page__grid">
            {whyChooseUs.items.map((item, index) => {
              const isFeatured = index < 2;
              return (
                <li
                  key={item.id}
                  className={`wcu-page__card ${isFeatured ? 'wcu-page__card--featured' : ''}`}
                >
                  <h2 className="wcu-page__card-title">{item.title}</h2>
                  <p className="wcu-page__card-desc">{item.description}</p>
                </li>
              );
            })}
          </ul>

          <div className="wcu-page__cta-bar">
            <div className="wcu-page__cta-copy">
              <h2 className="wcu-page__cta-title">
                Ready to Configure Your Plant Air System?
              </h2>
              <p className="wcu-page__cta-sub">
                Review our full compressor, dryer, and piping range or speak directly with our engineering team.
              </p>
            </div>
            <div className="wcu-page__cta-actions">
              <Button
                href={whyChooseUs.ctaHref}
                variant="primary"
                showArrow
                onClick={(event) => onNavigate(event, whyChooseUs.ctaHref)}
              >
                {whyChooseUs.ctaLabel}
              </Button>
              <Button
                href={whyChooseUs.secondaryCtaHref}
                variant="secondary"
                onClick={(event) => onNavigate(event, whyChooseUs.secondaryCtaHref)}
              >
                {whyChooseUs.secondaryCtaLabel}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}

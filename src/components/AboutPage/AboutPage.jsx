'use client';
import { Button } from '../Button/Button';
import { ChevronLeftIcon } from '../Icons';
import './AboutPage.css';

/**
 * Dedicated About Us page rendered when navigating to /about or About dropdown routes.
 * Displays vertical 25+ stats cards, highlighted important sentences, manufactured range,
 * and engineering/quality pillars from siteConfig.
 */
export function AboutPage({ aboutPage, aboutSummary, onNavigate }) {
  if (!aboutPage) return null;

  return (
    <article className="about-page" aria-labelledby="about-page-heading">
      <header className="about-page__header">
        <div className="container">
          <nav className="about-page__breadcrumb" aria-label="Breadcrumb">
            <a
              href="/"
              className="about-page__back-link"
              onClick={(event) => onNavigate(event, '/')}
            >
              <ChevronLeftIcon />
              <span>Back to Home</span>
            </a>
            <span className="about-page__crumb-sep" aria-hidden="true">/</span>
            <span className="about-page__crumb-current" aria-current="page">
              About Us
            </span>
          </nav>

          <div className="about-page__hero-grid">
            <div className="about-page__hero-main">
              <div className="about-page__eyebrow">
                <span className="about-page__eyebrow-line" aria-hidden="true" />
                <span>{aboutPage.eyebrow}</span>
              </div>

              <h1 id="about-page-heading" className="about-page__title">
                {aboutPage.heading}
              </h1>

              <p className="about-page__lead">{aboutPage.lead}</p>
            </div>

            {Array.isArray(aboutSummary?.stats) && (
              <ul className="about-page__stats" aria-label="Key capabilities">
                {aboutSummary.stats.map((stat) => (
                  <li key={stat.id} className="about-page__stat">
                    <span className="about-page__stat-value">{stat.value}</span>
                    <span className="about-page__stat-label">{stat.label}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </header>

      <section className="about-page__body" aria-label="Company introduction and product scope">
        <div className="container about-page__body-grid">
          <div className="about-page__narrative">
            <h2 className="about-page__subhead">Company Overview</h2>
            {aboutPage.paragraphs.map((segments, idx) => (
              <p key={idx} className="about-page__paragraph">
                {Array.isArray(segments)
                  ? segments.map((seg, sIdx) =>
                      seg.highlight ? (
                        <strong key={sIdx} className="about-page__highlight">
                          {seg.text}
                        </strong>
                      ) : (
                        <span key={sIdx}>{seg.text}</span>
                      )
                    )
                  : segments}
              </p>
            ))}

            <div className="about-page__actions">
              <Button
                href={aboutPage.ctaHref}
                variant="primary"
                showArrow
                onClick={(event) => onNavigate(event, aboutPage.ctaHref)}
              >
                {aboutPage.ctaLabel}
              </Button>
              <Button
                href={aboutPage.secondaryCtaHref}
                variant="secondary"
                onClick={(event) => onNavigate(event, aboutPage.secondaryCtaHref)}
              >
                {aboutPage.secondaryCtaLabel}
              </Button>
            </div>
          </div>

          <aside className="about-page__range-card" aria-labelledby="manufactured-range-title">
            <h2 id="manufactured-range-title" className="about-page__range-title">
              {aboutPage.manufacturedTitle}
            </h2>
            <ul className="about-page__range-list">
              {aboutPage.manufacturedItems.map((item) => (
                <li key={item} className="about-page__range-item">
                  <span className="about-page__range-marker" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section
        id="about-quality"
        className="about-page__pillars"
        aria-labelledby="about-pillars-heading"
      >
        <div className="container">
          <div className="about-page__eyebrow">
            <span className="about-page__eyebrow-line" aria-hidden="true" />
            <span>QUALITY &amp; ENGINEERING</span>
          </div>
          <h2 id="about-pillars-heading" className="about-page__pillars-heading">
            {aboutPage.pillarsTitle}
          </h2>

          <ul className="about-page__pillars-grid">
            {aboutPage.pillars.map((pillar) => (
              <li key={pillar.id} className="about-page__pillar-card">
                <h3 className="about-page__pillar-title">{pillar.title}</h3>
                <p className="about-page__pillar-desc">{pillar.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}

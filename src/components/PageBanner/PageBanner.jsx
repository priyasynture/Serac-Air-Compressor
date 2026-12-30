'use client';
import './PageBanner.css';

/**
 * Reusable subpage banner section matching the clean dark-navy overlay style:
 * sharp machinery background photo, dark readability gradient, Home / Page breadcrumb,
 * bold white heading, and concise 1-line intro (no cards inside this section).
 */
export function PageBanner({
  crumb,
  heading,
  headingId,
  intro,
  bannerImage,
  onNavigate,
}) {
  return (
    <section className="page-banner" aria-labelledby={headingId}>
      {bannerImage?.src && (
        <div className="page-banner__bg-wrap" aria-hidden="true">
          <img
            src={bannerImage.src}
            alt=""
            width={bannerImage.width}
            height={bannerImage.height}
            loading="eager"
            decoding="async"
            className="page-banner__bg-img"
          />
        </div>
      )}

      <div className="page-banner__overlay" aria-hidden="true" />

      <div className="container page-banner__inner">
        <nav className="page-banner__breadcrumb" aria-label="Breadcrumb">
          <a
            href="/"
            className="page-banner__back-link"
            onClick={(event) => onNavigate(event, '/')}
          >
            Home
          </a>
          <span className="page-banner__crumb-sep" aria-hidden="true">/</span>
          <span className="page-banner__crumb-current" aria-current="page">
            {crumb}
          </span>
        </nav>

        <h1 id={headingId} className="page-banner__title">
          {heading}
        </h1>

        {intro && <p className="page-banner__intro">{intro}</p>}
      </div>
    </section>
  );
}

'use client';
import { useReveal } from '../../hooks/useReveal';
import { Button } from '../Button/Button';
import { ArrowUpRightIcon } from '../Icons';
import './BlogsPreviewSection.css';

/**
 * Home Page Section: Asymmetric Editorial Technical Insights Showcase.
 * Pairs a featured engineering article card with an interactive indexed list
 * that opens any guide inside the slide-over ArticleReader.
 */
export function BlogsPreviewSection({ blogs, onOpenArticle, onNavigate }) {
  const [sectionRef, isVisible] = useReveal();
  const articles = blogs?.articles || [];

  if (!blogs || articles.length === 0) return null;

  const featured = articles.find((item) => item.featured) || articles[0];
  const indexArticles = articles
    .filter((item) => item.id !== featured.id)
    .slice(0, 4);

  return (
    <section
      id="blogs-preview"
      ref={sectionRef}
      className={`insights-section reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="insights-heading"
    >
      <div className="container">
        <div className="insights-section__top">
          <div className="section-header insights-section__header">
            <div className="section-eyebrow">
              <span className="section-eyebrow__line" aria-hidden="true" />
              <span>{blogs.eyebrow}</span>
            </div>
            <h2 id="insights-heading" className="section-title">
              {blogs.homeHeading}
            </h2>
            {blogs.homeSubheading && (
              <p className="section-subtitle">{blogs.homeSubheading}</p>
            )}
          </div>

          <Button
            href={blogs.viewAllHref}
            variant="secondary"
            size="sm"
            showArrow
            onClick={(event) => onNavigate(event, blogs.viewAllHref)}
          >
            {blogs.viewAllLabel}
          </Button>
        </div>

        <div className="insights-editorial">
          {/* Left: Featured Editorial Card */}
          <article className="insight-feature">
            {featured.image?.src && (
              <div
                className="insight-feature__frame"
                onClick={() => onOpenArticle(featured)}
              >
                <img
                  src={featured.image.src}
                  alt={featured.image.alt}
                  width={featured.image.width}
                  height={featured.image.height}
                  loading="lazy"
                  decoding="async"
                  className="insight-feature__img"
                />
              </div>
            )}

            <div className="insight-feature__body">
              <div className="insight-feature__meta">
                <span className="insight-feature__time">{featured.readTime}</span>
              </div>

              <h3 className="insight-feature__title">{featured.title}</h3>
              <p className="insight-feature__summary">{featured.summary}</p>

              <div className="insight-feature__actions">
                <Button
                  variant="primary"
                  size="sm"
                  showArrow
                  onClick={() => onOpenArticle(featured)}
                >
                  Read Technical Note
                </Button>
              </div>
            </div>
          </article>

          {/* Right: Indexed Editorial List */}
          <ul className="insight-index-list">
            {indexArticles.map((article) => (
              <li key={article.id} className="insight-index-item">
                <button
                  type="button"
                  className="insight-index-card"
                  onClick={() => onOpenArticle(article)}
                >
                  <div className="insight-index-card__top">
                    <span className="insight-index-card__time">
                      {article.readTime}
                    </span>
                  </div>

                  <div className="insight-index-card__main">
                    <h3 className="insight-index-card__title">{article.title}</h3>
                    <span className="insight-index-card__action" aria-hidden="true">
                      <ArrowUpRightIcon className="insights-arrow" />
                    </span>
                  </div>

                  <p className="insight-index-card__summary">{article.summary}</p>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

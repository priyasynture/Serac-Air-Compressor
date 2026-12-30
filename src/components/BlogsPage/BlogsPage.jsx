'use client';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { CheckIcon } from '../Icons';
import { PageBanner } from '../PageBanner/PageBanner';
import './BlogsPage.css';

/**
 * Editorial /blogs page with dedicated PageBanner above the filterable
 * Featured Guide and article cards grid.
 */
export function BlogsPage({ blogs, onOpenArticle, onNavigate }) {
  const categories = blogs?.categories || [];
  const articles = blogs?.articles || [];
  const [activeCat, setActiveCat] = useState('all');

  if (!blogs || articles.length === 0) return null;

  const filtered =
    activeCat === 'all'
      ? articles
      : articles.filter((item) => item.categoryId === activeCat);

  const leadArticle = filtered[0] || null;
  const remainingArticles = filtered.slice(1);

  return (
    <article className="blogs-page" aria-labelledby="blogs-page-heading">
      <PageBanner
        crumb="Blogs"
        eyebrow={blogs.eyebrow}
        heading={blogs.heading}
        headingId="blogs-page-heading"
        intro={blogs.subheading}
        bannerImage={blogs.bannerImage}
        onNavigate={onNavigate}
      />

      <section className="blogs-page__body" aria-label="Technical articles">
        <div className="container">
          <div
            className="blogs-page__filters"
            role="tablist"
            aria-label="Filter technical guides"
          >
            {categories.map((cat) => {
              const isSelected = activeCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`blogs-filter-btn ${
                    isSelected ? 'blogs-filter-btn--active' : ''
                  }`}
                  onClick={() => setActiveCat(cat.id)}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Asymmetrical Featured / Lead Technical Note */}
          {leadArticle && (
            <article className="blogs-lead">
              {leadArticle.image?.src && (
                <div className="blogs-lead__media">
                  <img
                    src={leadArticle.image.src}
                    alt={leadArticle.image.alt}
                    width={leadArticle.image.width}
                    height={leadArticle.image.height}
                    loading="eager"
                    decoding="async"
                    className="blogs-lead__img"
                  />
                </div>
              )}

              <div className="blogs-lead__content">
                <div className="blogs-lead__meta">
                  <span className="blogs-lead__time">{leadArticle.readTime}</span>
                </div>

                <h2 className="blogs-lead__title">{leadArticle.title}</h2>
                <p className="blogs-lead__summary">{leadArticle.summary}</p>

                {Array.isArray(leadArticle.takeaways) && (
                  <ul className="blogs-lead__takeaways">
                    {leadArticle.takeaways.slice(0, 3).map((point) => (
                      <li key={point} className="blogs-lead__takeaway">
                        <span className="blogs-lead__check" aria-hidden="true">
                          <CheckIcon />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="blogs-lead__actions">
                  <Button
                    variant="primary"
                    showArrow
                    onClick={() => onOpenArticle(leadArticle)}
                  >
                    Read Full Technical Note
                  </Button>
                </div>
              </div>
            </article>
          )}

          {/* Secondary Editorial Guides */}
          {remainingArticles.length > 0 && (
            <div className="blogs-grid">
              {remainingArticles.map((article) => (
                <article key={article.id} className="blogs-card">
                  {article.image?.src && (
                    <div
                      className="blogs-card__frame"
                      onClick={() => onOpenArticle(article)}
                    >
                      <img
                        src={article.image.src}
                        alt={article.image.alt}
                        width={article.image.width}
                        height={article.image.height}
                        loading="lazy"
                        decoding="async"
                        className="blogs-card__img"
                      />
                    </div>
                  )}

                  <div className="blogs-card__body">
                    <div className="blogs-card__meta">
                      <span className="blogs-card__time">{article.readTime}</span>
                    </div>

                    <h2 className="blogs-card__title">{article.title}</h2>
                    <p className="blogs-card__summary">{article.summary}</p>

                    <div className="blogs-card__actions">
                      <Button
                        variant="secondary"
                        size="sm"
                        showArrow
                        onClick={() => onOpenArticle(article)}
                      >
                        Read Technical Guide
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="blogs-page__footer-cta">
            <Button
              href="/spare-parts"
              variant="primary"
              showArrow
              onClick={(event) => onNavigate(event, '/spare-parts')}
            >
              View Spare Parts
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

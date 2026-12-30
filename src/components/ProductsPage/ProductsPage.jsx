'use client';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { ChevronLeftIcon } from '../Icons';
import './ProductsPage.css';

/**
 * Dedicated /products page featuring separate categorized tabs, live search,
 * individual clean product/machine cards (one photo per card, no brochure
 * collage screenshots), short 1-line descriptions, lightbox preview, and enquire actions.
 */
export function ProductsPage({
  productCatalog,
  selectedCategoryId,
  onSelectCategory,
  onNavigate,
  onEnquire,
  onOpenVideo,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const categories = productCatalog?.categories || [];
  const activeFilter = selectedCategoryId || 'all';
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesCategory = (cat) => activeFilter === 'all' || cat.id === activeFilter;

  const visibleCategories = categories
    .filter(matchesCategory)
    .map((cat) => ({
      ...cat,
      items: (cat.items || []).filter((item) => {
        if (!normalizedQuery) return true;
        return (
          item.name.toLowerCase().includes(normalizedQuery) ||
          (item.info || '').toLowerCase().includes(normalizedQuery) ||
          cat.title.toLowerCase().includes(normalizedQuery)
        );
      }),
    }))
    .filter((cat) => cat.items.length > 0);

  const totalCount = visibleCategories.reduce((sum, cat) => sum + cat.items.length, 0);

  return (
    <article className="products-page" aria-labelledby="products-page-heading">
      <header className="products-page__header">
        <div className="container">
          <nav className="products-page__breadcrumb" aria-label="Breadcrumb">
            <a
              href="/"
              className="products-page__back-link"
              onClick={(event) => onNavigate(event, '/')}
            >
              <ChevronLeftIcon />
              <span>Back to Home</span>
            </a>
            <span className="products-page__crumb-sep" aria-hidden="true">/</span>
            <span className="products-page__crumb-current" aria-current="page">
              Products
            </span>
          </nav>

          <div className="products-page__head-row">
            <div>
              <div className="products-page__eyebrow">
                <span className="products-page__eyebrow-line" aria-hidden="true" />
                <span>{productCatalog?.eyebrow || 'OUR PRODUCT CATALOG'}</span>
              </div>

              <h1 id="products-page-heading" className="products-page__title">
                {productCatalog?.heading || 'Compressed Air Machines, Spare Parts & Oils'}
              </h1>
              {productCatalog?.subheading && (
                <p className="products-page__subtitle">{productCatalog.subheading}</p>
              )}
            </div>

            <div className="products-page__search-wrap">
              <label htmlFor="products-search-input" className="products-page__sr-only">
                Search products
              </label>
              <input
                id="products-search-input"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search machine, part, or oil..."
                className="products-page__search"
              />
            </div>
          </div>

          <div className="products-page__filters" role="tablist" aria-label="Product category tabs">
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              className={`products-page__filter-btn ${activeFilter === 'all' ? 'products-page__filter-btn--active' : ''}`}
              onClick={() => onSelectCategory('all')}
            >
              All Products
            </button>
            {categories.map((cat) => {
              const isSelected = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`products-page__filter-btn ${isSelected ? 'products-page__filter-btn--active' : ''}`}
                  onClick={() => onSelectCategory(cat.id)}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <section className="products-page__body" aria-label="Categorized product catalog">
        <div className="container">
          {visibleCategories.length === 0 ? (
            <div className="products-page__empty">
              <p>No matching products found for &ldquo;{searchQuery}&rdquo;.</p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  onSelectCategory('all');
                }}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="products-cat-groups">
              {visibleCategories.map((cat) => (
                <section
                  key={cat.id}
                  id={`cat-${cat.id}`}
                  className="products-cat-group"
                  aria-labelledby={`cat-heading-${cat.id}`}
                >
                  <div className="products-cat-group__head">
                    <div>
                      <h2 id={`cat-heading-${cat.id}`} className="products-cat-group__title">
                        {cat.title}
                      </h2>
                      {cat.description && (
                        <p className="products-cat-group__desc">{cat.description}</p>
                      )}
                    </div>
                    <span className="products-cat-group__count">
                      {cat.items.length} {cat.items.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  <ul className="products-item-grid">
                    {cat.items.map((item) => (
                      <li key={item.id} className="product-item-card">
                        <button
                          type="button"
                          className="product-item-card__media"
                          onClick={() =>
                            onOpenVideo?.({
                              id: item.id,
                              title: item.name,
                              category: cat.title,
                              poster: item.image,
                              alt: item.name,
                              isPhotoPreview: true,
                              enquiryProduct: item.enquiryProduct || item.name,
                              summary: `${item.name} — ${item.info}`,
                            })
                          }
                          aria-label={`Preview ${item.name}`}
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            width={item.width}
                            height={item.height}
                            loading="lazy"
                            decoding="async"
                            className="product-item-card__img"
                          />
                        </button>

                        <div className="product-item-card__body">
                          <h3 className="product-item-card__name">{item.name}</h3>
                          {item.info && <p className="product-item-card__info">{item.info}</p>}
                          <div className="product-item-card__actions">
                            <Button
                              variant="secondary"
                              size="sm"
                              showArrow
                              onClick={(event) =>
                                onEnquire?.(
                                  event,
                                  item.enquiryProduct || item.name,
                                  `Enquiry for ${item.name} (${cat.title})`
                                )
                              }
                            >
                              Enquire
                            </Button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}

              <p className="products-page__result-note">
                Showing {totalCount} {totalCount === 1 ? 'product' : 'products'} across{' '}
                {visibleCategories.length}{' '}
                {visibleCategories.length === 1 ? 'category' : 'categories'}.
              </p>
            </div>
          )}
        </div>
      </section>
    </article>
  );
}

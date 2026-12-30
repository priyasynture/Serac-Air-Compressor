'use client';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { IndustryIcon } from '../Icons';
import { PageBanner } from '../PageBanner/PageBanner';
import './ClientelePage.css';

/**
 * Dedicated Clientele & Industrial Partnerships page.
 * Renders real client logo tiles from siteConfig.infoPages.clientele.clientLogos
 * when populated, paired with filterable sector installations and service commitments.
 */
export function ClientelePage({ clientele, onNavigate, onEnquire }) {
  const [selectedGroup, setSelectedGroup] = useState('All');

  if (!clientele) return null;

  const clientLogos = Array.isArray(clientele.clientLogos) ? clientele.clientLogos : [];
  const sectorDeployments = Array.isArray(clientele.sectorDeployments)
    ? clientele.sectorDeployments
    : [];
  const commitments = Array.isArray(clientele.cards) ? clientele.cards : [];
  const hasRealLogos = clientLogos.length > 0;

  const filterGroups = hasRealLogos
    ? ['All', ...new Set(clientLogos.map((item) => item.sector).filter(Boolean))]
    : ['All', ...new Set(sectorDeployments.map((item) => item.filterGroup).filter(Boolean))];

  const visibleLogos =
    selectedGroup === 'All'
      ? clientLogos
      : clientLogos.filter((item) => item.sector === selectedGroup);

  const visibleDeployments =
    selectedGroup === 'All'
      ? sectorDeployments
      : sectorDeployments.filter((item) => item.filterGroup === selectedGroup);

  return (
    <article className="clientele-page" aria-labelledby="clientele-page-heading">
      <PageBanner
        crumb={clientele.crumb}
        eyebrow={clientele.eyebrow}
        heading={clientele.heading}
        headingId="clientele-page-heading"
        intro={clientele.intro}
        bannerImage={clientele.bannerImage}
        onNavigate={onNavigate}
      />

      {/* Section 1: Real Client Logos (when configured) & Sector Deployments */}
      <section className="clientele-page__showcase" aria-labelledby="clientele-logos-heading">
        <div className="container">
          <div className="clientele-page__top">
            <div className="section-header clientele-page__header">
              <div className="section-eyebrow">
                <span className="section-eyebrow__line" aria-hidden="true" />
                <span>{clientele.logosSection?.eyebrow || 'CLIENT PORTFOLIO'}</span>
              </div>
              <h2 id="clientele-logos-heading" className="section-title">
                {clientele.logosSection?.heading || 'Industrial Sectors & Client Installations'}
              </h2>
              {clientele.logosSection?.subheading && (
                <p className="section-subtitle">{clientele.logosSection.subheading}</p>
              )}
            </div>

            {filterGroups.length > 1 && (
              <div
                className="ds-tablist clientele-page__filters"
                role="tablist"
                aria-label="Filter clientele by application or sector"
              >
                {filterGroups.map((group) => {
                  const isActive = selectedGroup === group;
                  return (
                    <button
                      key={group}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`ds-tab ${isActive ? 'ds-tab--active' : ''}`}
                      onClick={() => setSelectedGroup(group)}
                    >
                      {group}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {hasRealLogos && (
            <ul className="clientele-logo-grid" aria-label="Client organization logos">
              {visibleLogos.map((client) => (
                <li key={client.id} className="clientele-logo-card">
                  <div className="clientele-logo-card__frame">
                    <img
                      src={client.logoSrc}
                      alt={`${client.name} logo`}
                      width={client.width || 320}
                      height={client.height || 180}
                      loading="lazy"
                      decoding="async"
                      className="clientele-logo-card__img"
                    />
                  </div>
                  <div className="clientele-logo-card__meta">
                    <h3 className="clientele-logo-card__name">{client.name}</h3>
                    {(client.sector || client.location) && (
                      <p className="clientele-logo-card__sub">
                        {[client.sector, client.location].filter(Boolean).join(' · ')}
                      </p>
                    )}
                    {client.systemSupplied && (
                      <p className="clientele-logo-card__system">{client.systemSupplied}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}

          {(!hasRealLogos || visibleDeployments.length > 0) && (
            <ul
              className={`clientele-sector-grid ${hasRealLogos ? 'clientele-sector-grid--spaced' : ''}`}
              aria-label="Industry compressed air deployments"
            >
              {visibleDeployments.map((item) => (
                <li key={item.id} className="clientele-sector-card">
                  <div className="clientele-sector-card__head">
                    <span className="clientele-sector-card__icon" aria-hidden="true">
                      <IndustryIcon iconId={item.iconId} />
                    </span>
                    <div>
                      <span className="clientele-sector-card__group">{item.filterGroup}</span>
                      <h3 className="clientele-sector-card__title">{item.sector}</h3>
                    </div>
                  </div>

                  <p className="clientele-sector-card__system">{item.systemTitle}</p>
                  <p className="clientele-sector-card__desc">{item.summary}</p>

                  <div className="clientele-sector-card__actions">
                    <Button
                      variant="secondary"
                      size="sm"
                      showArrow
                      onClick={(event) =>
                        onEnquire?.(
                          event,
                          item.enquiryProduct,
                          `Requirement for ${item.sector}: ${item.systemTitle}`
                        )
                      }
                    >
                      Enquire for Sector
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Section 2: Service & Partnership Commitments */}
      <section className="clientele-page__commitments" aria-labelledby="clientele-commitments-heading">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">
              <span className="section-eyebrow__line" aria-hidden="true" />
              <span>AFTER-SALES &amp; QUALITY</span>
            </div>
            <h2 id="clientele-commitments-heading" className="section-title">
              {clientele.commitmentsHeading || 'What Every SERAC Client Relies On'}
            </h2>
          </div>

          <ul className="clientele-commitments-grid">
            {commitments.map((card) => (
              <li key={card.id} className="clientele-commitment-card">
                {card.tag && <span className="clientele-commitment-card__tag">{card.tag}</span>}
                <h3 className="clientele-commitment-card__title">{card.title}</h3>
                <p className="clientele-commitment-card__desc">{card.description}</p>
              </li>
            ))}
          </ul>

          <div className="clientele-page__actions">
            <Button
              href={clientele.ctaHref}
              variant="primary"
              showArrow
              onClick={(event) => onNavigate(event, clientele.ctaHref)}
            >
              {clientele.ctaLabel}
            </Button>
            <Button
              href="/products"
              variant="secondary"
              onClick={(event) => onNavigate(event, '/products')}
            >
              Explore Product Range
            </Button>
          </div>
        </div>
      </section>
    </article>
  );
}

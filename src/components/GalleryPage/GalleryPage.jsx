'use client';
import { useState } from 'react';
import { PlayIcon } from '../Icons';
import { PageBanner } from '../PageBanner/PageBanner';
import './GalleryPage.css';

const GALLERY_FILTERS = [
  { id: 'all', label: 'All Media' },
  { id: 'equipment', label: 'Machinery & Dryers' },
  { id: 'spares', label: 'Spares & Accessories' },
  { id: 'videos', label: 'Plant & Machine Videos' },
];

/**
 * Equipment, Spares & Video gallery sourced from siteConfig and machineSections.
 * Displays PageBanner cleanly above filterable photo & video cards.
 */
export function GalleryPage({
  galleryPage,
  productCategories,
  machines,
  spares,
  oils,
  manufacturing,
  accessories,
  videos,
  onOpenVideo,
  onNavigate,
}) {
  const [activeTab, setActiveTab] = useState('all');

  const photoItems = [
    ...(productCategories || []).map((cat) => ({
      id: `gal-${cat.id}`,
      group: 'equipment',
      title: cat.title,
      tag: cat.tag,
      src: cat.image.src,
      alt: cat.image.alt,
      width: cat.image.width,
      height: cat.image.height,
    })),
    ...(machines || []).map((mach) => ({
      id: `gal-${mach.id}`,
      group: 'equipment',
      title: mach.title,
      tag: mach.categoryLabel || 'Screw Air Compressor',
      src: mach.image?.src || mach.image,
      alt: mach.image?.alt || mach.title,
      width: mach.image?.width || 480,
      height: mach.image?.height || 360,
    })),
    ...(manufacturing || []).map((mfg) => ({
      id: `gal-${mfg.id}`,
      group: 'equipment',
      title: mfg.caption,
      tag: mfg.tag || 'Manufacturing',
      src: mfg.image,
      alt: mfg.alt || mfg.caption,
      width: mfg.width || 195,
      height: mfg.height || 192,
    })),
    ...(spares?.items || []).map((part) => ({
      id: `gal-${part.id}`,
      group: 'spares',
      title: part.name,
      tag: 'Spare Part',
      src: part.image,
      alt: part.name,
      width: part.width,
      height: part.height,
    })),
    ...(oils || []).map((oil) => ({
      id: `gal-${oil.id}`,
      group: 'spares',
      title: oil.title || oil.name,
      tag: 'Compressor Oil',
      src: oil.photo?.src || oil.image,
      alt: oil.photo?.alt || oil.title || oil.name,
      width: oil.photo?.width || 251,
      height: oil.photo?.height || 248,
    })),
    ...(accessories?.items || []).map((acc) => ({
      id: `gal-${acc.id}`,
      group: 'spares',
      title: acc.name,
      tag: 'Accessory',
      src: acc.image,
      alt: acc.name,
      width: acc.width,
      height: acc.height,
    })),
    ...(galleryPage?.extraItems || []),
  ];

  const videoList = Array.isArray(videos) ? videos : [];

  const visiblePhotos =
    activeTab === 'videos'
      ? []
      : activeTab === 'all'
        ? photoItems
        : photoItems.filter((item) => item.group === activeTab);

  const visibleVideos =
    activeTab === 'all' || activeTab === 'videos' ? videoList : [];

  return (
    <article className="gallery-page" aria-labelledby="gallery-page-heading">
      <PageBanner
        crumb="Gallery"
        eyebrow={galleryPage.eyebrow}
        heading={galleryPage.heading}
        headingId="gallery-page-heading"
        intro={galleryPage.intro}
        bannerImage={galleryPage.bannerImage}
        onNavigate={onNavigate}
      />

      <section className="gallery-page__body" aria-label="Equipment photo and video gallery">
        <div className="container">
          <div className="gallery-filters" role="tablist" aria-label="Filter gallery media">
            {GALLERY_FILTERS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`gallery-filter-btn ${
                    isSelected ? 'gallery-filter-btn--active' : ''
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {visibleVideos.length > 0 && (
            <div className="gallery-videos-block">
              {activeTab === 'all' && (
                <h2 className="gallery-section-label">Plant & Equipment Videos</h2>
              )}
              <ul className="gallery-videos-grid">
                {visibleVideos.map((video) => (
                  <li key={video.id} className="gallery-video-card">
                    <button
                      type="button"
                      className="gallery-video-card__trigger"
                      onClick={() => onOpenVideo?.(video)}
                      aria-label={`Play ${video.title}`}
                    >
                      <div className="gallery-video-card__frame">
                        <img
                          src={video.poster}
                          alt={video.title}
                          width={1280}
                          height={800}
                          loading="lazy"
                          decoding="async"
                          className="gallery-video-card__img"
                        />
                        <div className="gallery-video-card__scrim" aria-hidden="true" />
                        <span className="gallery-video-card__play" aria-hidden="true">
                          <PlayIcon />
                        </span>
                        {video.duration && (
                          <span className="gallery-video-card__duration">{video.duration}</span>
                        )}
                      </div>
                      <div className="gallery-card__footer">
                        <span className="gallery-card__tag">{video.category}</span>
                        <h3 className="gallery-card__title">{video.title}</h3>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {visiblePhotos.length > 0 && (
            <div>
              {activeTab === 'all' && (
                <h2 className="gallery-section-label">Machinery, Spares & Accessories</h2>
              )}
              <ul className="gallery-grid">
                {visiblePhotos.map((item) => (
                  <li key={item.id} className="gallery-card">
                    <button
                      type="button"
                      className="gallery-card__trigger"
                      onClick={() =>
                        onOpenVideo?.({
                          id: item.id,
                          title: item.title,
                          category: item.tag,
                          poster: item.src,
                          alt: item.alt,
                          isPhotoPreview: true,
                          enquiryProduct: item.title,
                          summary: `${item.title} (${item.tag}) — manufactured and supplied by SERAC AIR INDIA PVT. LTD.`,
                        })
                      }
                      aria-label={`Inspect ${item.title}`}
                    >
                      <div className="gallery-card__frame">
                        <img
                          src={item.src}
                          alt={item.alt}
                          width={item.width}
                          height={item.height}
                          loading="lazy"
                          decoding="async"
                          className="gallery-card__img"
                        />
                      </div>
                      <div className="gallery-card__footer">
                        <h2 className="gallery-card__title">{item.title}</h2>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </article>
  );
}

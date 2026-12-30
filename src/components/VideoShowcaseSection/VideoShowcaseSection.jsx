'use client';
import { useReveal } from '../../hooks/useReveal';
import { Button } from '../Button/Button';
import { PlayIcon } from '../Icons';
import './VideoShowcaseSection.css';

/**
 * Home Page Section: Dark industrial Plant & Machine Video Showcase strip.
 * Clicking any video card opens the VideoModal for MP4 playback or interactive reel preview.
 */
export function VideoShowcaseSection({ videoShowcase, onOpenVideo, onNavigate }) {
  const [sectionRef, isVisible] = useReveal();

  if (!videoShowcase || !Array.isArray(videoShowcase.videos) || videoShowcase.videos.length === 0) {
    return null;
  }

  return (
    <section
      id="videos"
      ref={sectionRef}
      className={`video-showcase reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="video-showcase-heading"
    >
      <div className="container">
        <div className="video-showcase__top">
          <div className="section-header video-showcase__header">
            <div className="section-eyebrow video-showcase__eyebrow">
              <span className="section-eyebrow__line" aria-hidden="true" />
              <span>{videoShowcase.eyebrow}</span>
            </div>

            <h2 id="video-showcase-heading" className="section-title video-showcase__title">
              {videoShowcase.heading}
            </h2>

            {videoShowcase.subheading && (
              <p className="section-subtitle video-showcase__subtitle">
                {videoShowcase.subheading}
              </p>
            )}
          </div>

          <div className="video-showcase__cta">
            <Button
              href="/gallery"
              variant="primary"
              size="sm"
              showArrow
              onClick={(event) => onNavigate(event, '/gallery')}
            >
              Open Full Media Gallery
            </Button>
          </div>
        </div>

        <ul className="video-showcase__grid">
          {videoShowcase.videos.map((video) => (
            <li key={video.id} className="video-card">
              <button
                type="button"
                className="video-card__trigger"
                onClick={() => onOpenVideo(video)}
                aria-label={`Play ${video.title}`}
              >
                <div className="video-card__media">
                  <img
                    src={video.poster}
                    alt={video.title}
                    width={1280}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="video-card__img"
                  />
                  <div className="video-card__scrim" aria-hidden="true" />
                  <span className="video-card__play" aria-hidden="true">
                    <PlayIcon />
                  </span>
                  {video.duration && (
                    <span className="video-card__duration">{video.duration}</span>
                  )}
                </div>

                <div className="video-card__body">
                  <span className="video-card__category">{video.category}</span>
                  <h3 className="video-card__title">{video.title}</h3>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

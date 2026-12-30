'use client';
import { useEffect, useRef, useState } from 'react';
import { Button } from '../Button/Button';
import { ChevronLeftIcon, ChevronRightIcon } from '../Icons';
import './Hero.css';

/**
 * Hero section combining:
 * - Softly blurred full-bleed cleanroom background image (Layer 1)
 * - Directional white readability gradient overlay (Layer 2)
 * - Left-aligned typography/CTAs + unboxed sharp machine cutout on the right (Layer 3)
 */
export function Hero({ heroConfig, activeIndex: controlledIndex, onSlideChange, onNavigate }) {
  const slides = heroConfig?.slides || [];
  const autoPlayIntervalMs = heroConfig?.autoPlayIntervalMs ?? 0;
  const bg = heroConfig?.backgroundImage;
  const fg = heroConfig?.foregroundImage;

  const [internalIndex, setInternalIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const heroRef = useRef(null);
  const bgLayerRef = useRef(null);

  useEffect(() => {
    const bgNode = bgLayerRef.current;
    if (!bgNode || typeof window === 'undefined') return undefined;

    const desktopQuery = window.matchMedia(
      '(min-width: 1025px) and (hover: hover) and (pointer: fine)'
    );
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = null;

    const applyParallax = () => {
      rafId = null;
      if (!desktopQuery.matches || motionQuery.matches) {
        bgNode.style.setProperty('--hero-parallax-y', '0px');
        return;
      }
      const heroHeight = heroRef.current?.offsetHeight || 900;
      if (window.scrollY > heroHeight + 160) return;
      const offset = Math.min(Math.max(window.scrollY * 0.12, 0), 56);
      bgNode.style.setProperty('--hero-parallax-y', `${offset.toFixed(1)}px`);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(applyParallax);
    };

    applyParallax();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', applyParallax, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', applyParallax);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const activeIndex =
    typeof controlledIndex === 'number' ? controlledIndex : internalIndex;

  const updateIndex = (nextIndex) => {
    setInternalIndex(nextIndex);
    onSlideChange?.(nextIndex);
  };

  const hasMultipleSlides = slides.length > 1;

  useEffect(() => {
    if (!hasMultipleSlides || autoPlayIntervalMs <= 0 || isPaused) {
      return undefined;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const timerId = window.setTimeout(() => {
      const nextIndex = (activeIndex + 1) % slides.length;
      setInternalIndex(nextIndex);
      onSlideChange?.(nextIndex);
    }, autoPlayIntervalMs);

    return () => window.clearTimeout(timerId);
  }, [hasMultipleSlides, autoPlayIntervalMs, isPaused, activeIndex, slides.length, onSlideChange]);

  if (slides.length === 0) return null;

  const currentSlide = slides[activeIndex] || slides[0];

  const handlePrev = () => {
    updateIndex((activeIndex - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    updateIndex((activeIndex + 1) % slides.length);
  };

  const slideNumber = String(activeIndex + 1).padStart(2, '0');
  const totalSlides = String(slides.length).padStart(2, '0');

  return (
    <section
      ref={heroRef}
      className={`hero ${isPaused ? 'hero--paused' : ''} ${fg?.src ? '' : 'hero--no-visual'}`}
      aria-label="Featured Machinery Showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Layer 1: Full-bleed blurred background image (z-index: 1) */}
      {bg?.src && (
        <div ref={bgLayerRef} className="hero__bg-layer">
          <picture className="hero__bg-picture">
            {bg.webpSrc && <source type="image/webp" srcSet={bg.webpSrc} />}
            <img
              src={bg.src}
              alt={bg.alt}
              width={bg.width}
              height={bg.height}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="hero__bg-image"
            />
          </picture>
        </div>
      )}

      {/* Layer 2: Readability gradient overlay (z-index: 2) */}
      <div className="hero__overlay" aria-hidden="true" />

      {/* Layer 3: Sharp foreground content + unboxed machine cutout (z-index: 3) */}
      <div className="container hero__container">
        <div key={currentSlide.id} className="hero__content">
          {currentSlide.eyebrow && (
            <div className="hero__eyebrow hero__stagger-1">
              <span className="hero__eyebrow-line" aria-hidden="true" />
              <span className="hero__eyebrow-text">{currentSlide.eyebrow}</span>
            </div>
          )}

          <h1 className="hero__title hero__stagger-2">
            <span className="hero__title-line">{currentSlide.headlineLine1}</span>
            <span className="hero__title-line hero__title-line--accent">
              {currentSlide.headlineLine2}
            </span>
          </h1>

          {currentSlide.subtext && (
            <p className="hero__subtext hero__stagger-3">{currentSlide.subtext}</p>
          )}

          {(currentSlide.primaryCta || currentSlide.secondaryCta) && (
            <div className="hero__actions hero__stagger-4">
              {currentSlide.primaryCta && (
                <Button
                  href={currentSlide.primaryCta.href}
                  variant="primary"
                  showArrow
                  onClick={(event) => onNavigate(event, currentSlide.primaryCta.href)}
                >
                  {currentSlide.primaryCta.label}
                </Button>
              )}
              {currentSlide.secondaryCta && (
                <Button
                  href={currentSlide.secondaryCta.href}
                  variant="secondary"
                  onClick={(event) => onNavigate(event, currentSlide.secondaryCta.href)}
                >
                  {currentSlide.secondaryCta.label}
                </Button>
              )}
            </div>
          )}
        </div>

        {fg?.src && (
          <div className="hero__visual">
            <img
              src={fg.src}
              alt={fg.alt}
              width={fg.width}
              height={fg.height}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="hero__machine-cutout"
            />
          </div>
        )}

        <div className="hero__footer">
          {currentSlide.tagline && (
            <p className="hero__tagline">
              <span>{currentSlide.tagline.prefix} </span>
              <span className="hero__tagline-accent">
                {currentSlide.tagline.highlight}
              </span>
            </p>
          )}

          {hasMultipleSlides && (
            <div className="hero__slider-bar" aria-label="Hero slide controls">
              <span className="hero__slide-counter" aria-live="polite">
                {slideNumber} / {totalSlides}
              </span>

              <div className="hero__dots" role="group" aria-label="Select slide">
                {slides.map((slide, index) => {
                  const isSelected = index === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      className={`hero__dot ${isSelected ? 'hero__dot--active' : ''}`}
                      aria-label={`Show slide ${index + 1}: ${slide.headlineLine1} ${slide.headlineLine2}`}
                      aria-pressed={isSelected}
                      onClick={() => updateIndex(index)}
                    />
                  );
                })}
              </div>

              <div className="hero__arrows">
                <button
                  type="button"
                  className="hero__arrow-btn"
                  aria-label="Previous machinery slide"
                  onClick={handlePrev}
                >
                  <ChevronLeftIcon />
                </button>
                <button
                  type="button"
                  className="hero__arrow-btn"
                  aria-label="Next machinery slide"
                  onClick={handleNext}
                >
                  <ChevronRightIcon />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

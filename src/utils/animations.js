/**
 * Vanilla JS motion & scroll controller (IntersectionObserver + passive scroll + rAF).
 * Zero heavy dependencies; respects prefers-reduced-motion and touch devices.
 */

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return true;
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

export function isDesktopNonTouch() {
  if (typeof window === 'undefined') return false;
  return Boolean(
    window.matchMedia?.('(min-width: 1025px) and (hover: hover) and (pointer: fine)').matches
  );
}

const STAGGER_GRID_SELECTORS = [
  '.products-grid',
  '.plant-layout-chain',
  '.plant-maintenance__grid',
  '.info-page__grid',
  '.about-page__pillars-grid',
  '.wcu-page__grid',
  '.wcu-page__stats',
  '.gallery-videos-grid',
  '.gallery-grid',
  '.clientele-logo-grid',
  '.clientele-sector-grid',
  '.clientele-commitments-grid',
];

const CARD_HOVER_SELECTORS = [
  '.machine-card',
  '.accessory-card',
  '.spare-card',
  '.why-card',
  '.purchase-card',
  '.plant-stage-card',
  '.maintenance-card',
  '.compare-panel',
  '.spotlight-card',
  '.info-page__card',
  '.about-page__pillar-card',
  '.about-page__card',
  '.wcu-page__card',
  '.wcu-page__stat',
  '.blogs-lead',
  '.blogs-card',
  '.insight-feature',
  '.insight-index-card',
  '.gallery-video-card',
  '.gallery-card',
  '.clientele-logo-card',
  '.clientele-sector-card',
  '.clientele-commitment-card',
  '.industry-card',
  '.process-step',
  '.faq-item',
  '.video-card',
];

const FADE_UP_STANDALONE_SELECTORS = [
  '.products-section__top',
  '.plant-guide__top',
  '.spotlight-card',
  '.product-showcase',
  '.contact-page__form-card',
  '.contact-page__info-card',
  '.contact-page__map-card',
  '.about-page__card',
  '.clientele-page__top',
];

const IMAGE_REVEAL_SELECTORS = [
  '.about-section__frame',
  '.why-section__frame',
  '.spotlight-card__frame',
  '.machine-card__frame',
  '.accessory-card__frame',
  '.spare-card__frame',
  '.blogs-card__frame',
  '.insight-feature__frame',
  '.gallery-card__frame',
  '.gallery-video-card__frame',
  '.video-card__media',
  '.product-showcase__frame',
  '.clientele-logo-card__frame',
];

const HEADING_ACCENT_SELECTORS = [
  '.section-title',
  '.why-section__title',
  '.spotlight-card__title',
];

/**
 * Attaches data-animate attributes, stagger delays, and one-time IntersectionObserver reveals.
 */
export function initScrollAnimations(root = document) {
  if (!root || typeof window === 'undefined') return () => {};

  const reduced = prefersReducedMotion();

  HEADING_ACCENT_SELECTORS.forEach((selector) => {
    root.querySelectorAll(selector).forEach((el) => {
      el.setAttribute('data-animate-heading', '');
    });
  });

  CARD_HOVER_SELECTORS.forEach((selector) => {
    root.querySelectorAll(selector).forEach((el) => {
      el.setAttribute('data-animate-card', '');
    });
  });

  STAGGER_GRID_SELECTORS.forEach((selector) => {
    root.querySelectorAll(selector).forEach((grid) => {
      const items = Array.from(grid.children);
      items.forEach((item, index) => {
        if (!item.classList.contains('reveal') && !item.closest('.reveal')) {
          item.setAttribute('data-animate', 'fade-up');
          item.style.setProperty('--animate-delay', `${Math.min(index * 100, 500)}ms`);
        } else if (item.classList.contains('machine-card') || item.closest('#plant-guide')) {
          item.setAttribute('data-animate', 'fade-up');
          item.style.setProperty('--animate-delay', `${Math.min(index * 100, 500)}ms`);
        }
      });
    });
  });

  FADE_UP_STANDALONE_SELECTORS.forEach((selector) => {
    root.querySelectorAll(selector).forEach((el) => {
      if (!el.hasAttribute('data-animate')) {
        el.setAttribute('data-animate', 'fade-up');
      }
    });
  });

  IMAGE_REVEAL_SELECTORS.forEach((selector) => {
    root.querySelectorAll(selector).forEach((el) => {
      el.setAttribute('data-animate-img', '');
    });
  });

  const targets = root.querySelectorAll(
    '[data-animate], [data-animate-img], [data-animate-heading]'
  );

  if (reduced || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.setAttribute('data-animate-state', 'visible'));
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-animate-state', 'visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
  );

  targets.forEach((el) => {
    if (el.getAttribute('data-animate-state') !== 'visible') {
      observer.observe(el);
    }
  });

  return () => observer.disconnect();
}

/**
 * Fades lazy/deferred images in smoothly once decoded without causing layout shift.
 */
export function initImageLoadFade(root = document) {
  if (!root || typeof window === 'undefined') return () => {};

  const reduced = prefersReducedMotion();
  const imgs = Array.from(root.querySelectorAll('img')).filter(
    (img) => !img.closest('.hero') && img.getAttribute('loading') !== 'eager'
  );

  const cleanups = [];

  imgs.forEach((img) => {
    if (reduced || (img.complete && img.naturalWidth > 0)) {
      img.setAttribute('data-img-fade', 'true');
      img.setAttribute('data-img-loaded', 'true');
      return;
    }

    img.setAttribute('data-img-fade', 'true');
    img.setAttribute('data-img-loaded', 'false');

    const markLoaded = () => img.setAttribute('data-img-loaded', 'true');
    img.addEventListener('load', markLoaded, { once: true });
    img.addEventListener('error', markLoaded, { once: true });

    cleanups.push(() => {
      img.removeEventListener('load', markLoaded);
      img.removeEventListener('error', markLoaded);
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

/**
 * Animates numeric values on [data-count-up] elements once when entering the viewport.
 */
export function initCountUps(root = document) {
  if (!root || typeof window === 'undefined') return () => {};

  const nodes = Array.from(root.querySelectorAll('[data-count-up]'));
  if (nodes.length === 0) return () => {};

  const reduced = prefersReducedMotion();
  if (reduced || !('IntersectionObserver' in window)) {
    nodes.forEach((el) => {
      el.textContent = el.getAttribute('data-count-up') || el.textContent;
    });
    return () => {};
  }

  let rafIds = [];
  const animateNode = (el) => {
    const rawTarget = Number(el.getAttribute('data-count-up'));
    if (!Number.isFinite(rawTarget)) return;
    const duration = 700;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(rawTarget * eased));
      if (t < 1) {
        const id = window.requestAnimationFrame(tick);
        rafIds.push(id);
      }
    };

    rafIds.push(window.requestAnimationFrame(tick));
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateNode(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  nodes.forEach((el) => observer.observe(el));

  return () => {
    observer.disconnect();
    rafIds.forEach((id) => window.cancelAnimationFrame(id));
    rafIds = [];
  };
}

/**
 * Drives the thin top scroll-progress bar cleanly with transform: scaleX(...) via rAF.
 */
export function initScrollProgress(barEl) {
  if (!barEl || typeof window === 'undefined') return () => {};

  let rafId = null;

  const updateBar = () => {
    rafId = null;
    const doc = document.documentElement;
    const scrollable = Math.max(doc.scrollHeight - window.innerHeight, 0);
    const ratio = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
    barEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
  };

  const onScroll = () => {
    if (rafId !== null) return;
    rafId = window.requestAnimationFrame(updateBar);
  };

  updateBar();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    if (rafId !== null) window.cancelAnimationFrame(rafId);
  };
}

/**
 * Light desktop-only parallax for elements marked with data-parallax="0.06".
 * Automatically disabled on touch devices, small screens, and prefers-reduced-motion.
 */
export function initParallax(root = document) {
  if (!root || typeof window === 'undefined') return () => {};

  const nodes = Array.from(root.querySelectorAll('[data-parallax]'));
  if (nodes.length === 0) return () => {};

  let rafId = null;

  const updateParallax = () => {
    rafId = null;
    if (!isDesktopNonTouch() || prefersReducedMotion()) {
      nodes.forEach((el) => el.style.setProperty('--parallax-y', '0px'));
      return;
    }

    const viewportCenter = window.innerHeight * 0.5;
    nodes.forEach((el) => {
      const speed = parseFloat(el.getAttribute('data-parallax') || '0.06');
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;
      const deltaFromCenter = rect.top + rect.height * 0.5 - viewportCenter;
      const offset = Math.max(Math.min(-deltaFromCenter * speed, 14), -14);
      el.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
    });
  };

  const onScroll = () => {
    if (rafId !== null) return;
    rafId = window.requestAnimationFrame(updateParallax);
  };

  updateParallax();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    if (rafId !== null) window.cancelAnimationFrame(rafId);
  };
}

/**
 * Smooth scrolling for in-page hash anchor links, respecting sticky header and reduced motion.
 */
export function initSmoothAnchorLinks() {
  if (typeof document === 'undefined') return () => {};

  const handleClick = (event) => {
    const anchor = event.target.closest?.('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  document.addEventListener('click', handleClick);
  return () => document.removeEventListener('click', handleClick);
}

/**
 * Convenience initializer for page mount / route transitions + dynamic tab/filter switches.
 */
export function initSiteAnimations(root = document) {
  let cleanups = [
    initScrollAnimations(root),
    initImageLoadFade(root),
    initCountUps(root),
    initParallax(root),
    initSmoothAnchorLinks(),
  ];

  let rescanRaf = null;
  let mutationObserver = null;

  if (typeof MutationObserver !== 'undefined' && root instanceof Element) {
    mutationObserver = new MutationObserver((mutations) => {
      const hasAddedElements = mutations.some((m) =>
        Array.from(m.addedNodes).some((n) => n.nodeType === 1)
      );
      if (!hasAddedElements || rescanRaf !== null) return;

      rescanRaf = window.requestAnimationFrame(() => {
        rescanRaf = null;
        cleanups.push(initScrollAnimations(root));
        cleanups.push(initImageLoadFade(root));
      });
    });

    mutationObserver.observe(root, { childList: true, subtree: true });
  }

  return () => {
    if (mutationObserver) mutationObserver.disconnect();
    if (rescanRaf !== null) window.cancelAnimationFrame(rescanRaf);
    cleanups.forEach((fn) => fn());
    cleanups = [];
  };
}

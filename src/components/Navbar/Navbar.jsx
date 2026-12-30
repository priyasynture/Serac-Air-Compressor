'use client';
import { useEffect, useRef, useState } from 'react';
import { initScrollProgress } from '../../utils/animations';
import { Button } from '../Button/Button';
import { MenuIcon } from '../Icons';
import { MobileDrawer } from '../MobileDrawer/MobileDrawer';
import { NavItem } from '../NavItem/NavItem';
import './Navbar.css';

/**
 * Sticky corporate navigation bar.
 * Driven completely by config props: logo on left, centered menu items, CTA on right.
 * Shrinks slightly and deepens shadow on scroll.
 */
export function Navbar({
  company,
  navigation,
  navCta,
  brochure,
  currentPath,
  onNavigate,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const hamburgerRef = useRef(null);
  const progressBarRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    const cleanupProgress = initScrollProgress(progressBarRef.current);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cleanupProgress();
    };
  }, []);

  return (
    <>
      <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__progress" aria-hidden="true">
          <span ref={progressBarRef} className="navbar__progress-bar" />
        </div>
        <div className="container navbar__inner">
          <a
            href={company.logo.href}
            className="navbar__brand"
            aria-label={`${company.name} home`}
            onClick={(event) => onNavigate(event, company.logo.href)}
          >
            <img
              src={company.logo.src}
              alt={company.logo.alt}
              width={company.logo.width}
              height={company.logo.height}
              className="navbar__logo"
              loading="eager"
              decoding="async"
            />
          </a>

          <nav aria-label="Main Navigation" className="navbar__nav">
            <ul className="navbar__list">
              {navigation.map((item) => (
                <NavItem
                  key={item.id}
                  item={item}
                  currentPath={currentPath}
                  onNavigate={onNavigate}
                />
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <Button
              href={navCta.href}
              variant="cta"
              showArrowBox
              ariaLabel={navCta.ariaLabel}
              className="navbar__cta"
              onClick={(event) => onNavigate(event, navCta.href)}
            >
              {navCta.label}
            </Button>

            <button
              ref={hamburgerRef}
              type="button"
              className="navbar__hamburger"
              aria-label="Open navigation menu"
              aria-expanded={isMobileOpen}
              onClick={() => setIsMobileOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        navigation={navigation}
        navCta={navCta}
        brochure={brochure}
        companyName={company.name}
        currentPath={currentPath}
        onNavigate={onNavigate}
        returnFocusRef={hamburgerRef}
      />
    </>
  );
}

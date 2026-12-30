'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { Dropdown } from '../Dropdown/Dropdown';
import { ChevronDownIcon } from '../Icons';
import './NavItem.css';

function isRouteActive(item, currentPath) {
  if (item.href === currentPath) return true;
  if (!Array.isArray(item.children)) return false;
  return item.children.some((child) => isRouteActive(child, currentPath));
}

/**
 * Single top-level desktop navigation item.
 * Supports plain links and hover/keyboard-accessible dropdown parents.
 */
export function NavItem({ item, currentPath, onNavigate }) {
  const hasChildren = Array.isArray(item.children) && item.children.length > 0;
  const [isOpen, setIsOpen] = useState(false);
  const closeTimerRef = useRef(null);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const menuId = useId();

  const isActive = isRouteActive(item, currentPath);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = () => {
    clearCloseTimer();
    setIsOpen(true);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
    }, 120);
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, [isOpen]);

  const handleCloseAndFocus = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (event) => {
    if (!hasChildren) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setIsOpen(true);
      window.requestAnimationFrame(() => {
        const firstLink = containerRef.current?.querySelector(
          `#${CSS.escape(menuId)} a[role="menuitem"]`
        );
        firstLink?.focus();
      });
    } else if (event.key === 'Escape') {
      setIsOpen(false);
    }
  };

  if (!hasChildren) {
    return (
      <li className="nav-item">
        <a
          href={item.href}
          aria-current={isActive ? 'page' : undefined}
          className={`nav-item__link ${isActive ? 'nav-item__link--active' : ''}`}
          onClick={(event) => onNavigate(event, item.href)}
        >
          <span>{item.label}</span>
        </a>
      </li>
    );
  }

  return (
    <li
      ref={containerRef}
      className={`nav-item nav-item--has-dropdown ${isOpen ? 'nav-item--open' : ''}`}
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      <div className="nav-item__control">
        <a
          href={item.href}
          aria-current={currentPath === item.href ? 'page' : undefined}
          className={`nav-item__link ${isActive ? 'nav-item__link--active' : ''}`}
          onClick={(event) => {
            onNavigate(event, item.href);
            setIsOpen(false);
          }}
        >
          <span>{item.label}</span>
        </a>
        <button
          ref={triggerRef}
          type="button"
          className={`nav-item__chevron-btn ${isOpen ? 'nav-item__chevron-btn--open' : ''}`}
          aria-label={`Toggle ${item.label} submenu`}
          aria-expanded={isOpen}
          aria-haspopup="true"
          aria-controls={menuId}
          onClick={() => setIsOpen((prev) => !prev)}
          onKeyDown={handleTriggerKeyDown}
        >
          <ChevronDownIcon className="nav-item__chevron" />
        </button>
      </div>

      {isOpen && (
        <Dropdown
          id={menuId}
          items={item.children}
          currentPath={currentPath}
          onNavigate={onNavigate}
          onClose={handleCloseAndFocus}
        />
      )}
    </li>
  );
}

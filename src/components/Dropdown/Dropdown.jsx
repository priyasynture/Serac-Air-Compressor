'use client';
import { useRef } from 'react';
import './Dropdown.css';

/**
 * Recursive desktop dropdown menu displaying option labels only,
 * with active-route highlighting and vertical arrow-key navigation.
 */
export function Dropdown({
  id,
  items,
  currentPath,
  onNavigate,
  onClose,
  depth = 0,
}) {
  const listRef = useRef(null);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose?.();
      return;
    }

    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
      return;
    }

    const links = listRef.current?.querySelectorAll('a[role="menuitem"]');
    if (!links || links.length === 0) return;

    const currentIndex = Array.from(links).indexOf(document.activeElement);
    if (currentIndex === -1) return;

    event.preventDefault();
    const nextIndex =
      event.key === 'ArrowDown'
        ? (currentIndex + 1) % links.length
        : (currentIndex - 1 + links.length) % links.length;
    links[nextIndex].focus();
  };

  return (
    <ul
      id={id}
      ref={listRef}
      role="menu"
      className={depth > 0 ? 'dropdown__sublist' : 'dropdown'}
      onKeyDown={handleKeyDown}
    >
      {items.map((child) => {
        const isActive = currentPath === child.href;
        const hasNested = Array.isArray(child.children) && child.children.length > 0;

        return (
          <li key={child.id} role="none" className="dropdown__item">
            <a
              href={child.href}
              role="menuitem"
              aria-current={isActive ? 'page' : undefined}
              className={`dropdown__link ${isActive ? 'dropdown__link--active' : ''}`}
              onClick={(event) => {
                onNavigate(event, child.href);
                onClose?.();
              }}
            >
              <span className="dropdown__title">{child.label}</span>
            </a>

            {hasNested && (
              <Dropdown
                items={child.children}
                currentPath={currentPath}
                onNavigate={onNavigate}
                onClose={onClose}
                depth={depth + 1}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}

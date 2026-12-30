'use client';
import { useRef, useState } from 'react';
import { useDialogA11y } from '../../hooks/useDialogA11y';
import { Button } from '../Button/Button';
import { ChevronDownIcon, CloseIcon, DownloadIcon } from '../Icons';
import './MobileDrawer.css';

function isRouteActive(item, currentPath) {
  if (item.href === currentPath) return true;
  if (!Array.isArray(item.children)) return false;
  return item.children.some((child) => isRouteActive(child, currentPath));
}

function DrawerNavItem({
  item,
  currentPath,
  expandedMap,
  onToggleExpand,
  onSelectLink,
  depth = 0,
}) {
  const hasChildren = Array.isArray(item.children) && item.children.length > 0;
  const isExpanded = Boolean(expandedMap[item.id]);
  const isActive = isRouteActive(item, currentPath);
  const subMenuId = `mobile-submenu-${item.id}`;

  return (
    <li className={`drawer-item ${depth > 0 ? 'drawer-item--nested' : ''}`}>
      <div className="drawer-item__row">
        <a
          href={item.href}
          aria-current={currentPath === item.href ? 'page' : undefined}
          className={`drawer-item__link ${isActive ? 'drawer-item__link--active' : ''}`}
          onClick={(event) => onSelectLink(event, item.href)}
        >
          {item.label}
        </a>

        {hasChildren && (
          <button
            type="button"
            className={`drawer-item__toggle ${isExpanded ? 'drawer-item__toggle--open' : ''}`}
            aria-expanded={isExpanded}
            aria-controls={subMenuId}
            aria-label={`Expand ${item.label} submenu`}
            onClick={() => onToggleExpand(item.id)}
          >
            <ChevronDownIcon className="drawer-item__chevron" />
          </button>
        )}
      </div>

      {hasChildren && isExpanded && (
        <ul id={subMenuId} className="drawer-sublist">
          {item.children.map((child) => (
            <DrawerNavItem
              key={child.id}
              item={child}
              currentPath={currentPath}
              expandedMap={expandedMap}
              onToggleExpand={onToggleExpand}
              onSelectLink={onSelectLink}
              depth={depth + 1}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

/**
 * Slide-in mobile navigation drawer with accordion dropdowns,
 * body scroll lock, outside-click/Escape dismissal, and focus restoration.
 */
export function MobileDrawer({
  isOpen,
  onClose,
  navigation,
  navCta,
  brochure,
  companyName,
  currentPath,
  onNavigate,
  returnFocusRef,
}) {
  const [expandedMap, setExpandedMap] = useState({});
  const drawerRef = useRef(null);
  const closeButtonRef = useRef(null);

  useDialogA11y(isOpen, drawerRef, onClose, {
    initialFocusRef: closeButtonRef,
    returnFocusRef,
  });

  const handleToggleExpand = (id) => {
    setExpandedMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSelectLink = (event, href) => {
    onNavigate(event, href);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="mobile-drawer-root" role="dialog" aria-modal="true" aria-label={`${companyName} navigation menu`}>
      <div
        className="mobile-drawer__backdrop"
        aria-hidden="true"
        onClick={onClose}
      />

      <aside ref={drawerRef} className="mobile-drawer">
        <div className="mobile-drawer__header">
          <span className="mobile-drawer__title">{companyName}</span>
          <button
            ref={closeButtonRef}
            type="button"
            className="mobile-drawer__close"
            aria-label="Close navigation menu"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>

        <nav aria-label="Mobile Navigation" className="mobile-drawer__nav">
          <ul className="mobile-drawer__list">
            {navigation.map((item) => (
              <DrawerNavItem
                key={item.id}
                item={item}
                currentPath={currentPath}
                expandedMap={expandedMap}
                onToggleExpand={handleToggleExpand}
                onSelectLink={handleSelectLink}
              />
            ))}
          </ul>
        </nav>

        <div className="mobile-drawer__footer">
          <Button
            href={navCta.href}
            variant="cta"
            showArrowBox
            ariaLabel={navCta.ariaLabel}
            className="mobile-drawer__cta"
            onClick={(event) => handleSelectLink(event, navCta.href)}
          >
            {navCta.label}
          </Button>

          {brochure && (
            <a
              href={brochure.href}
              download={brochure.downloadName}
              aria-label={brochure.ariaLabel}
              className="mobile-drawer__brochure"
              onClick={onClose}
            >
              <DownloadIcon />
              <span>Download {brochure.label}</span>
            </a>
          )}
        </div>
      </aside>
    </div>
  );
}

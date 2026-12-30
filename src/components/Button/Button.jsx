'use client';
import { ArrowUpRightIcon } from '../Icons';
import './Button.css';

/**
 * Standardized button/link component:
 * - "primary": SERAC Gold CTA
 * - "secondary" | "outline": Clean light surface control
 * - "soft": Tinted inline toggle/action
 * - "light": High-contrast gold action for dark surfaces
 * - "outline-light": Translucent action for dark surfaces
 * - "cta": Navbar pill CTA with arrow box
 */
export function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  showArrowBox = false,
  showArrow = false,
  iconStart = null,
  disabled = false,
  isLoading = false,
  ariaLabel,
  ariaExpanded,
  ariaPressed,
  tabIndex,
  target,
  rel,
  className = '',
  onClick,
  type = 'button',
}) {
  const normalizedVariant = variant === 'outline' ? 'secondary' : variant;
  const isInactive = Boolean(disabled || isLoading);

  const classes = [
    'btn',
    `btn--${normalizedVariant}`,
    size === 'sm' ? 'btn--sm' : '',
    fullWidth ? 'btn--full' : '',
    isLoading ? 'btn--loading' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {isLoading && <span className="btn__spinner" aria-hidden="true" />}
      {!isLoading && iconStart && (
        <span className="btn__start-icon" aria-hidden="true">
          {iconStart}
        </span>
      )}
      <span className="btn__label">{children}</span>
      {showArrow && !isLoading && <ArrowUpRightIcon className="btn__icon" />}
      {showArrowBox && (
        <span className="btn__icon-box" aria-hidden="true">
          <ArrowUpRightIcon className="btn__icon" />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={isInactive ? undefined : href}
        target={target}
        rel={rel}
        className={classes}
        aria-label={ariaLabel}
        aria-disabled={isInactive ? 'true' : undefined}
        aria-busy={isLoading ? 'true' : undefined}
        tabIndex={isInactive ? -1 : tabIndex}
        onClick={isInactive ? (event) => event.preventDefault() : onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={isInactive}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-pressed={ariaPressed}
      aria-busy={isLoading ? 'true' : undefined}
      tabIndex={tabIndex}
      onClick={onClick}
    >
      {content}
    </button>
  );
}

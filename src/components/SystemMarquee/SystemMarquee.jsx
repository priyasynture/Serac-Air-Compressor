'use client';
import './SystemMarquee.css';

/**
 * Subtle infinite horizontal tech-stack & equipment strip that pauses on hover.
 * Respects prefers-reduced-motion by rendering a clean static wrapped list.
 */
export function SystemMarquee({ marquee }) {
  const items = marquee?.items || [];
  if (items.length === 0) return null;

  return (
    <section
      className="marquee-section"
      aria-label={marquee.label || 'Compressed Air Technology Range'}
    >
      <div className="marquee-viewport" tabIndex={0} aria-label={marquee.label}>
        <div className="marquee-track">
          <ul className="marquee-group">
            {items.map((item) => (
              <li key={item.id} className="marquee-pill">
                <span className="marquee-pill__dot" aria-hidden="true" />
                <span className="marquee-pill__name">{item.name}</span>
              </li>
            ))}
          </ul>

          <ul className="marquee-group" aria-hidden="true">
            {items.map((item) => (
              <li key={`${item.id}-dup`} className="marquee-pill">
                <span className="marquee-pill__dot" aria-hidden="true" />
                <span className="marquee-pill__name">{item.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

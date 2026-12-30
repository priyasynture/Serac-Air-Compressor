'use client';
import { useCountUp } from '../../hooks/useCountUp';
import { useReveal } from '../../hooks/useReveal';
import './StatsStrip.css';

function StatItem({ stat, isVisible }) {
  const count = useCountUp(stat.target, isVisible, 750);

  return (
    <li className="stats-strip__item">
      <span className="stats-strip__value">
        {stat.prefix}
        {count}
        <span className="stats-strip__suffix">{stat.suffix}</span>
      </span>
      <span className="stats-strip__label">{stat.label}</span>
    </li>
  );
}

/**
 * Animated key facts strip directly below the Hero.
 */
export function StatsStrip({ stats }) {
  const [stripRef, isVisible] = useReveal({ threshold: 0.2 });

  if (!Array.isArray(stats) || stats.length === 0) return null;

  return (
    <section
      ref={stripRef}
      className={`stats-strip reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-label="Key Capacity Highlights"
    >
      <div className="container">
        <ul className="stats-strip__grid">
          {stats.map((stat) => (
            <StatItem key={stat.id} stat={stat} isVisible={isVisible} />
          ))}
        </ul>
      </div>
    </section>
  );
}

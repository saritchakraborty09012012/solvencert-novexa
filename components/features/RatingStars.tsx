import React from 'react';
import { Star } from 'lucide-react';

/**
 * Amber star row that fills to the exact value (e.g. 4.52 → four full stars
 * plus 52% of the fifth), not to the nearest whole star.
 */
export default function RatingStars({
  value,
  size = 14,
  className,
}: {
  value: number;
  size?: number;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(5, value));
  // Round to 2 decimals so 4.52 renders as 90.4%, not 90.39999999999999%.
  const width = `${Math.round((clamped / 5) * 10000) / 100}%`;

  return (
    <span
      role="img"
      aria-label={`${value.toFixed(2)} out of 5 stars`}
      className={`relative inline-flex ${className ?? ''}`}
    >
      {/* Empty track */}
      <span className="flex gap-0.5 text-[var(--border)]" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star key={n} size={size} className="flex-shrink-0" />
        ))}
      </span>
      {/* Filled overlay, clipped to the exact fraction */}
      <span
        className="absolute inset-y-0 left-0 flex gap-0.5 overflow-hidden text-amber-400"
        style={{ width }}
        aria-hidden="true"
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <Star key={n} size={size} className="flex-shrink-0" fill="currentColor" />
        ))}
      </span>
    </span>
  );
}

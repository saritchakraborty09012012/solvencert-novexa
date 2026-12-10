import React from 'react';
import { Star } from 'lucide-react';

/** Amber star row; fills the nearest whole star for a 0–5 value. */
export default function RatingStars({
  value,
  size = 14,
  className,
}: {
  value: number;
  size?: number;
  className?: string;
}) {
  const filled = Math.max(0, Math.min(5, Math.round(value)));
  return (
    <span
      role="img"
      aria-label={`${value.toFixed(2)} out of 5 stars`}
      className={`inline-flex items-center gap-0.5 ${className ?? ''}`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          className={n <= filled ? 'text-amber-400' : 'text-[var(--border)]'}
          fill={n <= filled ? 'currentColor' : 'none'}
        />
      ))}
    </span>
  );
}

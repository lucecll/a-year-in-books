import { useState } from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  value: number | null;
  onChange: (rating: number | null) => void;
  maxRating?: number;
}

export function StarRating({
  value,
  onChange,
  maxRating = 5,
}: StarRatingProps) {
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);

  const displayedRating = hoveredRating ?? value ?? 0;

  function handleClick(rating: number) {
    onChange(value === rating ? null : rating);
  }

  return (
    <div
      className="flex items-center gap-2"
      onMouseLeave={() => setHoveredRating(null)}
      role="group"
      aria-label="Book rating"
    >
      {Array.from({ length: maxRating }, (_, index) => {
        const rating = index + 1;
        const isFilled = rating <= displayedRating;

        return (
          <button
            key={rating}
            type="button"
            onClick={() => handleClick(rating)}
            onMouseEnter={() => setHoveredRating(rating)}
            onFocus={() => setHoveredRating(rating)}
            onBlur={() => setHoveredRating(null)}
            aria-label={`Rate ${rating} out of ${maxRating} stars`}
            aria-pressed={value === rating}
            className="cursor-pointer rounded-md p-1 transition-transform duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
          >
            <Star
              size={28}
              strokeWidth={1.5}
              className={`transition-colors duration-150 ${
                isFilled
                  ? 'fill-gold text-gold'
                  : 'fill-transparent text-burgundy/40'
              }`}
            />
          </button>
        );
      })}

      <span className="ml-3 min-w-12 text-sm text-dark-brown/60">
        {value === null ? 'Not rated' : `${value}/${maxRating}`}
      </span>
    </div>
  );
}
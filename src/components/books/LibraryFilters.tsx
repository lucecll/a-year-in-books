import { RotateCcw, Search } from 'lucide-react';

import { BOOK_GENRES } from '../../constants/genres';

import {
  INITIAL_BOOK_FILTERS,
  type BookFilters,
} from '../../utils/filterBooks';

interface LibraryFiltersProps {
  filters: BookFilters;
  onChange: (filters: BookFilters) => void;
  availableYears: number[];
}

const inputClassName =
  'w-full rounded-lg border border-burgundy/15 bg-warm-white px-4 py-3 text-sm text-dark-brown outline-none transition-colors focus:border-burgundy';

const labelClassName =
  'mb-2 block text-sm font-medium text-dark-brown';

export function LibraryFilters({
  filters,
  onChange,
  availableYears,
}: LibraryFiltersProps) {
  function updateFilter<K extends keyof BookFilters>(
    field: K,
    value: BookFilters[K],
    ) {
    onChange({
        ...filters,
        [field]: value,
    });
  }

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.year !== null ||
    filters.genre !== '' ||
    filters.rating !== null;

  return (
    <section className="rounded-xl border border-burgundy/10 bg-warm-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-serif text-xl text-burgundy">
          Explore Your Library
        </h3>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => onChange({ ...INITIAL_BOOK_FILTERS })}
            className="flex items-center gap-2 text-sm text-burgundy hover:text-burgundy-light"
          >
            <RotateCcw size={15} />
            Reset filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {/* Search */}
        <div>
          <label htmlFor="book-search" className={labelClassName}>
            Search title or author
          </label>

          <div className="relative">
            <Search
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-burgundy/50"
            />

            <input
              id="book-search"
              type="search"
              value={filters.search}
              onChange={(event) =>
                updateFilter('search', event.target.value)
              }
              placeholder="Search your books..."
              className={`${inputClassName} pl-10`}
            />
          </div>
        </div>

        {/* Year */}
        <div>
          <label htmlFor="book-year" className={labelClassName}>
            Year Read
          </label>

          <select
            id="book-year"
            value={filters.year ?? ''}
            onChange={(event) =>
              updateFilter(
                'year',
                event.target.value === ''
                  ? null
                  : Number(event.target.value),
              )
            }
            className={inputClassName}
          >
            <option value="">All years</option>

            {availableYears.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Genre */}
        <div>
          <label htmlFor="book-genre" className={labelClassName}>
            Genre
          </label>

          <select
            id="book-genre"
            value={filters.genre}
            onChange={(event) =>
              updateFilter(
                'genre',
                event.target.value as BookFilters['genre'],
              )
            }
            className={inputClassName}
          >
            <option value="">All genres</option>

            {BOOK_GENRES.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>

        {/* Rating */}
        <div>
          <label htmlFor="book-rating" className={labelClassName}>
            Rating
          </label>

          <select
            id="book-rating"
            value={filters.rating ?? ''}
            onChange={(event) =>
              updateFilter(
                'rating',
                event.target.value === ''
                  ? null
                  : Number(event.target.value),
              )
            }
            className={inputClassName}
          >
            <option value="">All ratings</option>

            {[5, 4, 3, 2, 1].map((rating) => (
              <option key={rating} value={rating}>
                {rating} {rating === 1 ? 'star' : 'stars'}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}

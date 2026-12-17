import type { Book } from '../types/book';
import type { BookGenre } from '../types/book';

export interface BookFilters {
  search: string;
  year: number | null;
  genre: BookGenre | '';
  rating: number | null;
}

export const INITIAL_BOOK_FILTERS: BookFilters = {
  search: '',
  year: null,
  genre: '',
  rating: null,
};

export function filterBooks(
  books: Book[],
  filters: BookFilters,
): Book[] {
  const search = filters.search.trim().toLowerCase();

  return books.filter((book) => {
    const matchesSearch =
      !search ||
      book.title.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search);

    const matchesYear =
      filters.year === null ||
      Number(book.date.slice(0, 4)) === filters.year;

    const matchesGenre =
      !filters.genre || book.genre === filters.genre;

    const matchesRating =
      filters.rating === null || book.rating === filters.rating;

    return (
      matchesSearch &&
      matchesYear &&
      matchesGenre &&
      matchesRating
    );
  });
}

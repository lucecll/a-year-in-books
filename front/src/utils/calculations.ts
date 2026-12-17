import type { Book } from "../types/book";

export interface ReadingStats {
  booksRead: number;
  pagesRead: number;
  averageRating: number | null;
  favoriteGenre: string | null;
}

export function calculateReadingStats(books: Book[]): ReadingStats {
  const ratedBooks = books.filter((book) => book.rating !== null);

  const totalRatings = ratedBooks.reduce(
    (total, book) => total + (book.rating ?? 0),
    0,
  );

  const genreCounts = books.reduce<Record<string, number>>(
    (counts, book) => {
      if (book.genre) {
        counts[book.genre] = (counts[book.genre] ?? 0) + 1;
      }

      return counts;
    },
    {},
  );

  const favoriteGenre =
    Object.entries(genreCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;

  return {
    booksRead: books.length,

    pagesRead: books.reduce(
      (total, book) => total + (book.pages ?? 0),
      0,
    ),

    averageRating:
      ratedBooks.length > 0
        ? totalRatings / ratedBooks.length
        : null,

    favoriteGenre,
  };
}

export function getYearlyBooks(
  books: Book[],
  year: number,
): Book[] {
  return books.filter(
    (book) => Number(book.date.slice(0, 4)) === year,
  );
}
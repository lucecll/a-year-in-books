import type { Book } from "../types/book";

export interface MonthlyStatistic {
  month: string;
  books: number;
  pages: number;
}

export interface DistributionStatistic {
  name: string;
  value: number;
}

export interface YearlyStatistics {
  booksRead: number;
  pagesRead: number;
  averageRating: number | null;
  averagePublicationYear: number | null;
  monthly: MonthlyStatistic[];
  genres: DistributionStatistic[];
  languages: DistributionStatistic[];
  ratings: DistributionStatistic[];
}

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

function calculateAverage(values: number[]): number | null {
  if (values.length === 0) return null;

  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function calculateDistribution(
  values: string[],
): DistributionStatistic[] {
  const counts = values.reduce<Record<string, number>>(
    (result, value) => {
      if (value) {
        result[value] = (result[value] ?? 0) + 1;
      }

      return result;
    },
    {},
  );

  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function calculateYearlyStatistics(
  books: Book[],
  year: number,
): YearlyStatistics {
  const yearlyBooks = books.filter(
    (book) => book.date?.slice(0, 4) === String(year),
  );

  const monthly = MONTHS.map((month, index) => {
    const monthBooks = yearlyBooks.filter(
      (book) => Number(book.date.slice(5, 7)) === index + 1,
    );

    return {
      month,
      books: monthBooks.length,
      pages: monthBooks.reduce(
        (total, book) => total + (book.pages ?? 0),
        0,
      ),
    };
  });

  const ratings = yearlyBooks
    .map((book) => book.rating)
    .filter((rating): rating is number => rating !== null);

  const publicationYears = yearlyBooks
    .map((book) => book.publicationYear)
    .filter((year): year is number => year !== null);

  return {
    booksRead: yearlyBooks.length,

    pagesRead: yearlyBooks.reduce(
      (total, book) => total + (book.pages ?? 0),
      0,
    ),

    averageRating: calculateAverage(ratings),

    averagePublicationYear: calculateAverage(publicationYears),

    monthly,

    genres: calculateDistribution(
      yearlyBooks.map((book) => book.genre),
    ),

    languages: calculateDistribution(
      yearlyBooks.map((book) => book.language),
    ),

    ratings: calculateDistribution(
      ratings.map(String),
    ).sort((a, b) => Number(a.name) - Number(b.name)),
  };
}

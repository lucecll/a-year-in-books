import type { BOOK_GENRES } from '../constants/genres';
import type { BOOK_LANGUAGES } from '../constants/languages';
import type { BOOK_REASONS } from '../constants/reason';
import type { BOOK_SOURCES } from '../constants/sources';

export type BookGenre = (typeof BOOK_GENRES)[number];

export type BookSource = (typeof BOOK_SOURCES)[number];

export type BookReason = (typeof BOOK_REASONS)[number];

export type BookLanguage = (typeof BOOK_LANGUAGES)[number];

export interface Book {
  id: string;
  title: string;
  author: string;
  date: string;
  rating: number | null;
  genre: BookGenre;
  language: BookLanguage;
  publicationYear: number | null;
  source: BookSource;
  reason: BookReason;
  isReread: boolean;
  pages: number | null;
}

export type BookInput = Omit<Book, 'id'>;

export type BookRequest = Omit<Book, 'id'>;

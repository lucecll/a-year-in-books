import type { Book, BookInput } from '../types/book';

const STORAGE_KEY = 'a-year-in-books';

export function getBooks(): Book[] {
  try {
    const storedBooks = localStorage.getItem(STORAGE_KEY);

    if (!storedBooks) {
      return [];
    }

    const parsed: unknown = JSON.parse(storedBooks);

    return Array.isArray(parsed) ? (parsed as Book[]) : [];
  } catch {
    return [];
  }
}

function saveBooks(books: Book[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

export function addBook(input: BookInput): Book {
  const book: Book = {
    ...input,
    id: crypto.randomUUID(),
  };

  const books = getBooks();

  saveBooks([...books, book]);

  return book;
}

export function deleteBook(id: string): void {
  const books = getBooks();

  saveBooks(books.filter((book) => book.id !== id));
}
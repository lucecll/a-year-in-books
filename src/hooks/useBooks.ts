import { useCallback, useEffect, useState } from 'react';
import { getBooks } from '../services/bookStorage';
import type { Book } from '../types/book';

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshBooks = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const savedBooks = await getBooks();

      setBooks(savedBooks);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Failed to load books',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshBooks();
  }, [refreshBooks]);

  return {
    books,
    isLoading,
    error,
    refreshBooks,
  };
}
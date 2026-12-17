import { useCallback, useEffect, useRef, useState } from 'react';
import { bookService } from '../services/bookService';
import type { Book } from '../types/book';

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const requestId = useRef(0);

  const refreshBooks = useCallback(async () => {
    const currentRequest = ++requestId.current;

    setIsLoading(true);
    setError(null);

    try {
      const savedBooks = await bookService.getAll();

      if (currentRequest === requestId.current) {
        setBooks(savedBooks);
      }
    } catch (error) {
      if (currentRequest === requestId.current) {
        setError(
          error instanceof Error
            ? error.message
            : 'Failed to load books',
        );
      }
    } finally {
      if (currentRequest === requestId.current) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void refreshBooks();

    return () => {
      requestId.current++;
    };
  }, [refreshBooks]);

  return {
    books,
    isLoading,
    error,
    refreshBooks,
  };
}

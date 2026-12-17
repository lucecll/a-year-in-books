import { useMemo, useState } from 'react';
import { BookOpen, Plus } from 'lucide-react';

import { bookService } from '../../services/bookService';
import type { BookRequest } from '../../types/book';

import { BookForm } from '../../components/books/BookForm';
import { BookCard } from '../../components/books/BookCard';
import { LibraryFilters } from '../../components/books/LibraryFilters';

import {
  filterBooks,
  INITIAL_BOOK_FILTERS,
  type BookFilters,
} from '../../utils/filterBooks';

import { useBooks } from '../../hooks/useBooks';

export function LibraryPage() {
  const {
    books,
    isLoading,
    error: loadingError,
    refreshBooks,
  } = useBooks();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [mutationError, setMutationError] = useState<string | null>(null);

  const [filters, setFilters] = useState<BookFilters>({
    ...INITIAL_BOOK_FILTERS,
  });

  const availableYears = useMemo(() => {
    const years = books
      .map((book) => Number(book.date?.slice(0, 4)))
      .filter((year) => Number.isInteger(year) && year > 0);

    return [...new Set(years)].sort((a, b) => b - a);
  }, [books]);

  const filteredBooks = useMemo(
    () => filterBooks(books, filters),
    [books, filters],
  );

  async function handleAddBook(input: BookRequest) {
    try {
      setMutationError(null);

      await bookService.create(input);
      await refreshBooks();

      setIsFormOpen(false);
    } catch (error) {
      setMutationError(
        error instanceof Error
          ? error.message
          : 'Failed to add book',
      );
    }
  }

  async function handleDeleteBook(id: string) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this book?',
    );

    if (!confirmed) {
      return;
    }

    try {
      setMutationError(null);

      await bookService.delete(id);
      await refreshBooks();
    } catch (error) {
      setMutationError(
        error instanceof Error
          ? error.message
          : 'Failed to delete book',
      );
    }
  }

  const error = loadingError ?? mutationError;

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-burgundy-light">
            Your personal collection
          </p>

          <h2 className="font-serif text-4xl font-semibold text-burgundy">
            My Library
          </h2>

          <p className="mt-3 text-dark-brown/60">
            A home for every book you've read.
          </p>
        </div>

        {!isFormOpen && (
          <button
            type="button"
            onClick={() => setIsFormOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-burgundy px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-burgundy-light"
          >
            <Plus size={18} />
            Add a Book
          </button>
        )}
      </header>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {isFormOpen && (
        <BookForm
          onSubmit={handleAddBook}
          onCancel={() => setIsFormOpen(false)}
        />
      )}

      {isLoading ? (
        <div
          role="status"
          className="py-12 text-center text-dark-brown/60"
        >
          Loading your library...
        </div>
      ) : (
        <>
          {books.length > 0 && (
            <LibraryFilters
              filters={filters}
              onChange={setFilters}
              availableYears={availableYears}
            />
          )}

          <section aria-label="Your books">
            {books.length === 0 ? (
              <div className="flex flex-col items-center rounded-xl border border-dashed border-burgundy/20 bg-warm-white px-6 py-16 text-center">
                <div className="mb-5 rounded-full bg-burgundy/10 p-5 text-burgundy">
                  <BookOpen size={32} />
                </div>

                <h3 className="font-serif text-2xl text-burgundy">
                  Your library is waiting
                </h3>

                <p className="mt-3 max-w-sm text-sm text-dark-brown/60">
                  Every reading journey begins with a single book.
                  Add your first read to start building your collection.
                </p>
              </div>
            ) : filteredBooks.length === 0 ? (
              <div className="rounded-xl border border-dashed border-burgundy/20 bg-warm-white px-6 py-12 text-center">
                <h3 className="font-serif text-xl text-burgundy">
                  No matching books
                </h3>

                <p className="mt-2 text-sm text-dark-brown/60">
                  Try adjusting your search or filters.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setFilters({ ...INITIAL_BOOK_FILTERS })
                  }
                  className="mt-4 text-sm font-medium text-burgundy underline"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <>
                <p className="mb-5 text-sm text-dark-brown/60">
                  Showing {filteredBooks.length} of {books.length}{' '}
                  {books.length === 1 ? 'book' : 'books'}
                </p>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {filteredBooks.map((book) => (
                    <BookCard
                      key={book.id}
                      book={book}
                      onDelete={handleDeleteBook}
                    />
                  ))}
                </div>
              </>
            )}
          </section>
        </>
      )}
    </div>
  );
}

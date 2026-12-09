import { useState } from 'react';
import { BookOpen, Plus } from 'lucide-react';
import { addBook, deleteBook, getBooks } from '../../services/bookStorage';
import type { Book, BookInput } from '../../types/book';
import { BookForm } from '../../components/books/BookForm';
import { BookCard } from '../../components/books/BookCard';


export function LibraryPage() {
  const [books, setBooks] = useState<Book[]>(getBooks);
  const [isFormOpen, setIsFormOpen] = useState(false);

  function handleAddBook(input: BookInput) {
    const book = addBook(input);

    setBooks((previous) => [...previous, book]);
    setIsFormOpen(false);
  }

  function handleDeleteBook(id: string) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this book?',
    );

    if (!confirmed) {
      return;
    }

    deleteBook(id);

    setBooks((previous) =>
      previous.filter((book) => book.id !== id),
    );
  }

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

      {isFormOpen && (
        <BookForm
          onSubmit={handleAddBook}
          onCancel={() => setIsFormOpen(false)}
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
        ) : (
          <>
            <p className="mb-5 text-sm text-dark-brown/60">
              {books.length} {books.length === 1 ? 'book' : 'books'} in your library
            </p>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {books.map((book) => (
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
    </div>
  );
}
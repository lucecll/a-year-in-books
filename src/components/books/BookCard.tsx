import { BookOpen, RotateCcw, Star, Trash2 } from 'lucide-react';
import type { Book } from '../../types/book';


interface BookCardProps {
  book: Book;
  onDelete: (id: string) => void;
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}


export function BookCard({ book, onDelete }: BookCardProps) {
  return (
    <article className="flex flex-col rounded-xl border border-burgundy/10 bg-warm-white p-6 shadow-sm">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-xl font-semibold text-burgundy">
            {book.title}
          </h3>

          <p className="mt-1 text-sm text-dark-brown/60">
            {book.author}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onDelete(book.id)}
          aria-label={`Delete ${book.title}`}
          className="rounded-lg p-2 text-dark-brown/40 transition-colors hover:bg-red-50 hover:text-red-700"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {book.genre && (
          <span className="rounded-full bg-burgundy/10 px-3 py-1 text-xs text-burgundy">
            {book.genre}
          </span>
        )}

        {book.language && (
          <span className="rounded-full bg-cream px-3 py-1 text-xs text-dark-brown/70">
            {book.language}
          </span>
        )}

        {book.isReread && (
          <span className="flex items-center gap-1 rounded-full bg-gold/20 px-3 py-1 text-xs text-dark-brown">
            <RotateCcw size={12} />
            Reread
          </span>
        )}
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-burgundy/10 pt-4">
        <div className="flex items-center gap-4 text-sm text-dark-brown/60">
          <span>
            {formatDate(book.date)}
          </span>

          {book.pages !== null && (
            <span className="flex items-center gap-1">
              <BookOpen size={15} />
              {book.pages} pages
            </span>
          )}
        </div>

        {book.rating !== null && (
          <span className="flex items-center gap-1 font-medium text-burgundy">
            <Star size={16} className="fill-gold text-gold" />
            {book.rating}/5
          </span>
        )}
      </div>
    </article>
  );
}
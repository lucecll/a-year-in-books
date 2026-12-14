import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { BookInput, BookGenre, BookSource, BookReason, BookLanguage } from '../../types/book';
import { BOOK_GENRES } from '../../constants/genres';
import { StarRating } from '../ui/StarRating';
import { BOOK_SOURCES } from '../../constants/sources';
import { BOOK_REASONS } from '../../constants/reason';
import { BOOK_LANGUAGES } from '../../constants/languages';

interface BookFormProps {
  onSubmit: (book: BookInput) => void;
  onCancel: () => void;
}

const today = new Date().toLocaleDateString('en-CA');
const currentYear = new Date().getFullYear();

const initialValues: BookInput = {
  title: '',
  author: '',
  date: today,
  rating: null,
  genre: '',
  language: '',
  publicationYear: null,
  source: '',
  reason: '',
  isReread: false,
  pages: null,
};

const inputClassName =
  'w-full rounded-lg border border-burgundy/15 bg-warm-white px-4 py-3 text-sm text-dark-brown outline-none transition-colors focus:border-burgundy';

const labelClassName =
  'mb-2 block text-sm font-medium text-dark-brown';

export function BookForm({ onSubmit, onCancel }: BookFormProps) {
  const [values, setValues] = useState<BookInput>(initialValues);

  function updateField<K extends keyof BookInput>(
    field: K,
    value: BookInput[K],
    ) {
    setValues((previous) => ({
        ...previous,
        [field]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    onSubmit({
      ...values,
      title: values.title.trim(),
      author: values.author.trim(),
    });
  }

  return (
    <div className="rounded-xl border border-burgundy/10 bg-warm-white p-8 shadow-sm">
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h3 className="font-serif text-2xl text-burgundy">
            Add a Book
          </h3>

          <p className="mt-2 text-sm text-dark-brown/60">
            Another story for your reading journal.
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          aria-label="Close form"
          className="rounded-lg p-2 text-dark-brown/60 hover:bg-cream"
        >
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="title" className={labelClassName}>
              Title
            </label>

            <input
              id="title"
              required
              value={values.title}
              onChange={(event) =>
                updateField('title', event.target.value)
              }
              className={inputClassName}
              placeholder="Book title"
            />
          </div>

          <div>
            <label htmlFor="author" className={labelClassName}>
              Author
            </label>

            <input
              id="author"
              required
              value={values.author}
              onChange={(event) =>
                updateField('author', event.target.value)
              }
              className={inputClassName}
              placeholder="Author name"
            />
          </div>

          <div>
            <label htmlFor="dateRead" className={labelClassName}>
                Date Read
            </label>

            <input
                id="dateRead"
                type="date"
                required
                max={today}
                value={values.date}
                onChange={(event) =>
                updateField('date', event.target.value)
                }
                className={inputClassName}
            />
          </div>

          <div>
            <p className={labelClassName}>
                Rating
            </p>

            <StarRating
                value={values.rating}
                onChange={(rating) => updateField('rating', rating)}
            />
          </div>

          <div>
            <label htmlFor="genre" className={labelClassName}>
                Genre
            </label>

            <select
                id="genre"
                value={values.genre}
                onChange={(event) =>
                updateField('genre', event.target.value as BookGenre)
                }
                className={inputClassName}
            >
                <option value="">Select a genre</option>

                {BOOK_GENRES.map((genre) => (
                <option key={genre} value={genre}>
                    {genre}
                </option>
                ))}
            </select>
            </div>

          <div>
            <label htmlFor="language" className={labelClassName}>
              Language
            </label>

            <select
              id="language"
              value={values.language}
              onChange={(event) =>
                updateField(
                  'language',
                  event.target.value as BookLanguage,
                )
              }
              className={inputClassName}
            >
              <option value="">Select a language</option>

              {BOOK_LANGUAGES.map((language) => (
                <option key={language} value={language}>
                  {language}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="publicationYear"
              className={labelClassName}
            >
              Publication Year
            </label>

            <input
              id="publicationYear"
              type="number"
              min={1}
              max={currentYear}
              value={values.publicationYear ?? ''}
              onChange={(event) =>
                updateField(
                  'publicationYear',
                  event.target.value === ''
                    ? null
                    : Number(event.target.value),
                )
              }
              className={inputClassName}
            />
          </div>

          <div>
            <label htmlFor="source" className={labelClassName}>
                Source
            </label>

            <select
                id="source"
                value={values.source}
                onChange={(event) =>
                updateField('source', event.target.value as BookSource)
                }
                className={inputClassName}
            >
                <option value="">Select a source</option>

                {BOOK_SOURCES.map((source) => (
                <option key={source} value={source}>
                    {source}
                </option>
                ))}
            </select>
          </div>

          <div>
            <label htmlFor="pages" className={labelClassName}>
              Pages
            </label>

            <input
              id="pages"
              type="number"
              min={1}
              value={values.pages ?? ''}
              onChange={(event) =>
                updateField(
                  'pages',
                  event.target.value === ''
                    ? null
                    : Number(event.target.value),
                )
              }
              className={inputClassName}
              placeholder="Number of pages"
            />
          </div>

          <div>
            <label htmlFor="reason" className={labelClassName}>
                Reason for Reading
            </label>

            <select
                id="reason"
                value={values.reason}
                onChange={(event) =>
                updateField('reason', event.target.value as BookReason)
                }
                className={inputClassName}
            >
                <option value="">Select a reason</option>

                {BOOK_REASONS.map((reason) => (
                <option key={reason} value={reason}>
                    {reason}
                </option>
                ))}
            </select>
          </div>
        </div>

        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={values.isReread}
            onChange={(event) =>
              updateField('isReread', event.target.checked)
            }
            className="h-4 w-4 accent-burgundy"
          />

          <span className="text-sm text-dark-brown">
            This was a reread
          </span>
        </label>

        <div className="flex justify-end gap-3 border-t border-burgundy/10 pt-6">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-burgundy/20 px-6 py-3 text-sm font-medium text-burgundy hover:bg-cream"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-lg bg-burgundy px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-burgundy-light"
          >
            Save Book
          </button>
        </div>
      </form>
    </div>
  );
}

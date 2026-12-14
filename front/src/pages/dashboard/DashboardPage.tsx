import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  BookText,
  Library,
  Star,
} from 'lucide-react';
import { StatCard } from '../../components/ui/StatCard';
import {
  calculateReadingStats,
  getYearlyBooks,
} from '../../utils/calculations';
import { useBooks } from '../../hooks/useBooks';
import { getDisplayName } from '../../services/authService';
import type { ReadingGoal } from '../../types/readingGoal';
import { getReadingGoal } from '../../services/readingGoalService';
import { ReadingGoalCard } from '../../components/dashboard/ReadingGoal';

export function DashboardPage() {
  const currentYear = new Date().getFullYear();
  const { books, isLoading, error } = useBooks();
  
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [readingGoal, setReadingGoal] =
    useState<ReadingGoal | undefined>(undefined);

  const [isGoalLoading, setIsGoalLoading] = useState(true);
  const [goalError, setGoalError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDisplayName() {
      try {
        const name = await getDisplayName();
        setDisplayName(name);
      } catch (error) {
        console.error('Failed to load display name:', error);
      }
    }

    void loadDisplayName();
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadGoal() {
      setIsGoalLoading(true);
      setGoalError(null);
      setReadingGoal(undefined);

      try {
        const goal = await getReadingGoal(currentYear);

        if (!cancelled) {
          setReadingGoal(goal);
        }
      } catch {
        if (!cancelled) {
          setGoalError('Unable to load your reading goal.');
        }
      } finally {
        if (!cancelled) {
          setIsGoalLoading(false);
        }
      }
    }

    void loadGoal();

    return () => {
      cancelled = true;
    };
  }, [currentYear]);
  
  const stats = useMemo(() => {
    const yearlyBooks = getYearlyBooks(books, currentYear);

    return calculateReadingStats(yearlyBooks);
  }, [books, currentYear]);

  const booksRead = books.filter((book) => {
    return Number(book.date?.slice(0, 4)) === currentYear;
  }).length;

  const statCards = [
    {
      title: 'Books Read',
      value: stats.booksRead,
      description: 'This year',
      icon: Library,
    },
    {
      title: 'Pages Read',
      value: stats.pagesRead.toLocaleString(),
      description: 'This year',
      icon: BookOpen,
    },
    {
      title: 'Average Rating',
      value:
        stats.averageRating !== null
          ? `${stats.averageRating.toFixed(1)}/5`
          : '—',
      description: 'This year',
      icon: Star,
    },
    {
      title: 'Favorite Genre',
      value: stats.favoriteGenre ?? '—',
      description: 'This year',
      icon: BookText,
    },
  ];

  return (
    <div className="space-y-10">
      <header>
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-burgundy-light">
          Your reading journal
        </p>

        <h2 className="font-serif text-4xl font-semibold text-burgundy">
          Hi, {displayName ?? 'Reader'}!
        </h2>

        <h3 className="mt-4 font-serif text-2xl font-medium text-burgundy">
          Your Reading Dashboard
        </h3>

        <p className="mt-3 text-dark-brown/60">
          A little overview of your literary adventures in {currentYear}.
        </p>
      </header>

      {isGoalLoading ? (
        <p>Loading reading goal...</p>
      ) : goalError ? (
        <p role="alert">{goalError}</p>
      ) : (
        <ReadingGoalCard
          year={currentYear}
          booksRead={booksRead}
          goal={readingGoal}
          onGoalChange={setReadingGoal}
        />
      )}

      {isLoading ? (
        <div
          role="status"
          className="rounded-xl border border-burgundy/10 bg-warm-white p-8 text-center text-dark-brown/60"
        >
          Loading your reading statistics...
        </div>
      ) : error ? (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      ) : (
        <>
          <section
            aria-label="Reading statistics"
            className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4"
          >
            {statCards.map((stat) => (
              <StatCard key={stat.title} {...stat} />
            ))}
          </section>

          <section className="rounded-xl border border-burgundy/10 bg-warm-white p-8">
            <h3 className="font-serif text-2xl text-burgundy">
              Your Reading Journey
            </h3>

            <p className="mt-3 text-sm text-dark-brown/60">
              You've read {stats.booksRead}{' '}
              {stats.booksRead === 1 ? 'book' : 'books'} in {currentYear}.
              Your monthly reading activity will appear here soon.
            </p>
          </section>
        </>
      )}
    </div>
  );
}

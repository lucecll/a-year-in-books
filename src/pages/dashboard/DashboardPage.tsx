import { useMemo } from 'react';
import {
  BookOpen,
  BookText,
  Library,
  Star,
} from 'lucide-react';
import { StatCard } from '../../components/ui/StatCard';
import { getBooks } from '../../services/bookStorage';
import { calculateReadingStats, getYearlyBooks } from '../../utils/calculations';


export function DashboardPage() {
  const currentYear = new Date().getFullYear();

  const books = getBooks();

  const stats = useMemo(() => {
    const yearlyBooks = getYearlyBooks(books, currentYear);

    return calculateReadingStats(yearlyBooks);
  }, [books, currentYear]);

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
          Your Reading Dashboard
        </h2>

        <p className="mt-3 text-dark-brown/60">
          A little overview of your literary adventures in {currentYear}.
        </p>
      </header>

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
          You've read {stats.booksRead} books in {currentYear}.
          Your monthly reading activity will appear here soon.
        </p>
      </section>
    </div>
  );
}

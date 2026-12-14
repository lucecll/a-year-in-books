import { useMemo, useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  Library,
  Star,
} from 'lucide-react';
import { StatCard } from '../../components/ui/StatCard';
import { calculateYearlyStatistics } from '../../utils/yearlyStatistics';
import { ChartCard } from '../../components/statistics/ChartCard';
import { MonthlyChart } from '../../components/statistics/MonthlyChar';
import { DistributionChart } from '../../components/statistics/DistributionChart';
import { RatingChart } from '../../components/statistics/RatingChart';
import { useBooks } from '../../hooks/useBooks';

export function StatisticsPage() {
  const currentYear = new Date().getFullYear();

  const { books, isLoading, error } = useBooks();

  const [requestedYear, setRequestedYear] = useState<number | null>(null);

  const availableYears = useMemo(() => {
    const years = books
      .map((book) => Number(book.date?.slice(0, 4)))
      .filter((year) => Number.isInteger(year) && year > 0);

    return [...new Set(years)].sort((a, b) => b - a);
  }, [books]);

  const selectedYear =
    requestedYear !== null && availableYears.includes(requestedYear)
      ? requestedYear
      : availableYears[0] ?? currentYear;

  const stats = useMemo(
    () => calculateYearlyStatistics(books, selectedYear),
    [books, selectedYear],
  );

  const statCards = [
    {
      title: 'Books Read',
      value: stats.booksRead,
      icon: Library,
    },
    {
      title: 'Pages Read',
      value: stats.pagesRead.toLocaleString(),
      icon: BookOpen,
    },
    {
      title: 'Average Rating',
      value:
        stats.averageRating !== null
          ? `${stats.averageRating.toFixed(1)}/5`
          : '—',
      icon: Star,
    },
    {
      title: 'Average Publication Year',
      value:
        stats.averagePublicationYear !== null
          ? Math.round(stats.averagePublicationYear)
          : '—',
      icon: CalendarDays,
    },
  ];

  if (isLoading) {
    return (
      <div className="py-16 text-center text-dark-brown/60">
        Loading your reading statistics...
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="py-16 text-center text-burgundy"
      >
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-burgundy-light">
            Your reading habits
          </p>

          <h2 className="font-serif text-4xl font-semibold text-burgundy">
            Reading Statistics
          </h2>

          <p className="mt-3 text-dark-brown/60">
            Discover your reading journey, one year at a time.
          </p>
        </div>

        <div>
          <label
            htmlFor="statistics-year"
            className="mb-2 block text-sm font-medium text-dark-brown"
          >
            Reading Year
          </label>

          <select
            id="statistics-year"
            value={selectedYear}
            onChange={(event) =>
              setRequestedYear(Number(event.target.value))
            }
            className="rounded-lg border border-burgundy/20 bg-warm-white px-5 py-3 text-burgundy outline-none focus:border-burgundy"
          >
            {(availableYears.length > 0
              ? availableYears
              : [selectedYear]
            ).map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </header>

      <section
        aria-label="Yearly reading summary"
        className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4"
      >
        {statCards.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </section>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <ChartCard title="Books Read by Month">
          <MonthlyChart
            data={stats.monthly}
            dataKey="books"
          />
        </ChartCard>

        <ChartCard title="Pages Read by Month">
          <MonthlyChart
            data={stats.monthly}
            dataKey="pages"
          />
        </ChartCard>

        <ChartCard title="Genre Distribution">
          <DistributionChart data={stats.genres} />
        </ChartCard>

        <ChartCard title="Language Distribution">
          <DistributionChart data={stats.languages} />
        </ChartCard>

        <ChartCard title="Rating Distribution">
          <RatingChart data={stats.ratings} />
        </ChartCard>
      </div>
    </div>
  );
}

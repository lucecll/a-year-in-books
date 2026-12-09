import {
  BookOpen,
  BookText,
  Library,
  Star,
} from 'lucide-react';

import { StatCard } from '../../components/ui/StatCard';

const stats = [
  {
    title: 'Books Read',
    value: '—',
    description: 'This year',
    icon: Library,
  },
  {
    title: 'Pages Read',
    value: '—',
    description: 'This year',
    icon: BookOpen,
  },
  {
    title: 'Average Rating',
    value: '—',
    description: 'This year',
    icon: Star,
  },
  {
    title: 'Favorite Genre',
    value: '—',
    description: 'This year',
    icon: BookText,
  },
];

export function DashboardPage() {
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
          A little overview of your literary adventures.
        </p>
      </header>

      <section
        aria-label="Reading statistics"
        className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4"
      >
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </section>

      <section className="rounded-xl border border-burgundy/10 bg-warm-white p-8">
        <h3 className="font-serif text-2xl text-burgundy">
          Your Reading Journey
        </h3>

        <p className="mt-3 text-sm text-dark-brown/60">
          Your reading activity and monthly statistics will appear here
          once you've added your books.
        </p>
      </section>
    </div>
  );
}

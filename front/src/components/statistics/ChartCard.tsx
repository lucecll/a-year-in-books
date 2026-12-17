import type { ReactNode } from 'react';

interface ChartCardProps {
  title: string;
  children: ReactNode;
}

export function ChartCard({ title, children }: ChartCardProps) {
  return (
    <section className="min-w-0 rounded-xl border border-burgundy/10 bg-warm-white p-6 shadow-sm">
      <h3 className="mb-6 font-serif text-xl text-burgundy">
        {title}
      </h3>

      {children}
    </section>
  );
}
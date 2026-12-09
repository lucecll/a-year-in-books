import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
}

export function StatCard({
  title,
  value,
  description,
  icon: Icon,
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-burgundy/10 bg-warm-white p-6 shadow-sm">
      <div className="mb-5 flex items-start justify-between">
        <p className="text-sm font-medium text-dark-brown/60">
          {title}
        </p>

        <div className="rounded-lg bg-burgundy/10 p-2 text-burgundy">
          <Icon size={20} />
        </div>
      </div>

      <p className="font-serif text-4xl font-semibold text-burgundy">
        {value}
      </p>

      {description && (
        <p className="mt-2 text-xs text-dark-brown/50">
          {description}
        </p>
      )}
    </div>
  );
}
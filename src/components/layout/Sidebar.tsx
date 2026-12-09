import { BookOpen, ChartNoAxesColumn, House, Library } from 'lucide-react';
import { NavLink } from 'react-router';

const navigation = [
  {
    label: 'Dashboard',
    path: '/',
    icon: House,
    end: true,
  },
  {
    label: 'My Library',
    path: '/library',
    icon: Library,
  },
  {
    label: 'Statistics',
    path: '/statistics',
    icon: ChartNoAxesColumn,
  },
];

export function Sidebar() {
  return (
    <aside className="flex w-64 shrink-0 flex-col bg-burgundy px-6 py-8 text-cream">
      <div className="mb-14 flex items-center gap-3">
        <BookOpen size={30} className="text-gold" />

        <div>
          <h1 className="font-serif text-xl leading-tight">
            A Year
            <br />
            in Books
          </h1>
        </div>
      </div>

      <nav aria-label="Main navigation" className="flex flex-col gap-2">
        {navigation.map(({ label, path, icon: Icon, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) =>
              [
                'flex items-center gap-3 rounded-lg px-4 py-3 transition-colors',
                isActive
                  ? 'bg-burgundy-light text-white'
                  : 'text-cream/80 hover:bg-burgundy-light/50 hover:text-white',
              ].join(' ')
            }
          >
            <Icon size={19} />
            <span className="text-sm font-medium">{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-cream/20 pt-6">
        <p className="font-serif text-sm italic text-cream/60">
          Every book tells a story.
        </p>
      </div>
    </aside>
  );
}

import { Outlet } from 'react-router';
import { Sidebar } from './Sidebar';

export function AppLayout() {
  return (
    <div className="flex h-screen bg-cream">
      <Sidebar />

      <main className="min-w-0 flex-1 px-8 py-10 lg:px-12 overflow-scroll">
        <div className="mx-auto max-w-7xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

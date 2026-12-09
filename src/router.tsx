import { createBrowserRouter } from 'react-router';
import { AppLayout } from './components/layout/AppLayout';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { LibraryPage } from './pages/books/LibraryPage';
import { StatisticsPage } from './pages/statistics/StatisticsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppLayout,
    children: [
      {
        index: true,
        Component: DashboardPage,
      },
      {
        path: 'library',
        Component: LibraryPage,
      },
      {
        path: 'statistics',
        Component: StatisticsPage,
      },
    ],
  },
]);
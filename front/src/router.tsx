import { createBrowserRouter, Navigate } from 'react-router';
import { AppLayout } from './components/layout/AppLayout';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { AuthPage } from './pages/auth/AuthPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { LibraryPage } from './pages/books/LibraryPage';
import { StatisticsPage } from './pages/statistics/StatisticsPage';
import { AccountPage } from './pages/account/AccountPage';

export const router = createBrowserRouter([
  {
    path: '/auth',
    Component: AuthPage,
  },
  {
    Component: ProtectedRoute,
    children: [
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
          {
            path: 'account',
            Component: AccountPage,
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);
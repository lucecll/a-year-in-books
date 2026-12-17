import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../../hooks/useAuth';

export function ProtectedRoute() {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <p className="text-dark-brown/60">
          Loading your reading space...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/auth"
        state={{
          from: location.pathname + location.search,
        }}
        replace
      />
    );
  }

  return <Outlet />;
}

import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AuthProvider, CountsProvider, OptionsProvider, useAuth } from './context';
import { PageLoader, ToastProvider } from './ui';
import AdminLayout from './AdminLayout';
import Login from './pages/Login';
import Forbidden from './pages/Forbidden';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Appeals = lazy(() => import('./pages/Appeals'));
const AppealDetail = lazy(() => import('./pages/AppealDetail'));
const Statistics = lazy(() => import('./pages/Statistics'));
const RolesRating = lazy(() => import('./pages/RolesRating'));
const Visits = lazy(() => import('./pages/Visits'));
const Roles = lazy(() => import('./pages/Roles'));
const Users = lazy(() => import('./pages/Users'));
const Profile = lazy(() => import('./pages/Profile'));

function RequireAuth({ children }) {
  const { status, reason } = useAuth();
  const loc = useLocation();
  if (status === 'loading') return <FullLoader />;
  if (status !== 'authed') {
    // O'zi chiqqan bo'lsa — keyingi kirgan odamni eski sahifaga qaytarmaymiz
    const next = reason === 'logout' ? '' : loc.pathname + loc.search;
    return <Navigate to={`/admin/login${next && next !== '/admin' ? `?next=${encodeURIComponent(next)}` : ''}`} replace />;
  }
  return children;
}

function SuperOnly({ children }) {
  const { isSuper } = useAuth();
  return isSuper ? children : <Forbidden />;
}

function FullLoader() {
  return (
    <div className="grid min-h-screen place-items-center bg-ink-950">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-cyanx-400" />
    </div>
  );
}

function Shell() {
  return (
    <RequireAuth>
      <CountsProvider>
        <AdminLayout>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route index element={<Dashboard />} />
              <Route path="inbox" element={<SuperOnly><Appeals inbox /></SuperOnly>} />
              <Route path="appeals" element={<Appeals />} />
              <Route path="appeals/:id" element={<AppealDetail />} />
              <Route path="statistics" element={<Statistics />} />
              <Route path="statistics/roles" element={<SuperOnly><RolesRating /></SuperOnly>} />
              <Route path="statistics/visits" element={<SuperOnly><Visits /></SuperOnly>} />
              <Route path="roles" element={<SuperOnly><Roles /></SuperOnly>} />
              <Route path="users" element={<SuperOnly><Users /></SuperOnly>} />
              <Route path="profile" element={<Profile />} />
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Routes>
          </Suspense>
        </AdminLayout>
      </CountsProvider>
    </RequireAuth>
  );
}

export default function AdminApp() {
  return (
    <AuthProvider>
      <OptionsProvider>
        <ToastProvider>
          <Helmet>
            <title>Texnopark · Panel</title>
            <meta name="robots" content="noindex, nofollow" />
          </Helmet>
          <Routes>
            <Route path="login" element={<Login />} />
            <Route path="*" element={<Shell />} />
          </Routes>
        </ToastProvider>
      </OptionsProvider>
    </AuthProvider>
  );
}

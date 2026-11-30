import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LangProvider, useLang } from './i18n/LangContext';
import { LANG_PREFIX, isAdminPath } from './i18n/langUrl';
import Layout from './components/layout/Layout';
import Home from './pages/Home';

const Business = lazy(() => import('./pages/Business'));
const Challenges = lazy(() => import('./pages/Challenges'));
const Startups = lazy(() => import('./pages/Startups'));
const Infrastructure = lazy(() => import('./pages/Infrastructure'));
const Investors = lazy(() => import('./pages/Investors'));
const About = lazy(() => import('./pages/About'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Directions = lazy(() => import('./pages/Directions'));
const Direction = lazy(() => import('./pages/Direction'));
const InnoX = lazy(() => import('./pages/InnoX'));
const StartupProject = lazy(() => import('./pages/StartupProject'));
const InnovationProject = lazy(() => import('./pages/InnovationProject'));
const Resident = lazy(() => import('./pages/Resident'));
const AdminApp = lazy(() => import('./admin/AdminApp'));

function AdminFallback() {
  return (
    <div className="grid min-h-screen place-items-center bg-ink-950">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-cyanx-400" />
    </div>
  );
}

/** Eski manzil /innox/loyiha/1–26 → yangi umumiy raqamlash /yonalishlar/tanlovlar/loyiha/21–46 */
function OldInnoxProject() {
  const { n } = useParams();
  const num = Number(n);
  return <Navigate to={num >= 1 && num <= 26 ? `/yonalishlar/tanlovlar/loyiha/${num + 20}` : '/innox#mavsum'} replace />;
}

/** Admin'dan saytga o'tilganda URL'ga til prefiksini qaytaradi (/ru, /cyr) */
function LangUrlSync() {
  const { pathname } = useLocation();
  const { lang, base, resync } = useLang();
  useEffect(() => {
    if (!isAdminPath(pathname) && base !== LANG_PREFIX[lang]) resync();
  }, [pathname, lang, base, resync]);
  return null;
}

function AppRoutes() {
  // Til URL prefiksida turadi: basename o'zgarsa router yangi manzil bilan qayta o'rnatiladi
  const { base } = useLang();
  return (
    <BrowserRouter key={base} basename={base || undefined}>
      <LangUrlSync />
      <Routes>
        <Route
          path="admin/*"
          element={
            <Suspense fallback={<AdminFallback />}>
              <AdminApp />
            </Suspense>
          }
        />
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="biznes" element={<Business />} />
          <Route path="muammolar" element={<Challenges />} />
          <Route path="startaplar" element={<Startups />} />
          <Route path="infratuzilma" element={<Infrastructure />} />
          <Route path="investorlar" element={<Investors />} />
          <Route path="haqida" element={<About />} />
          <Route path="yonalishlar" element={<Directions />} />
          <Route path="yonalishlar/:slug" element={<Direction />} />
          <Route path="yonalishlar/tanlovlar/loyiha/:n" element={<StartupProject />} />
          <Route path="yonalishlar/ilm-fan/loyiha/:n" element={<InnovationProject />} />
          <Route path="yonalishlar/tadbirkorlar/rezident/:stir" element={<Resident />} />
          <Route path="malumotlar-banki" element={<Navigate to="/yonalishlar#taqvim" replace />} />
          <Route path="innox" element={<InnoX />} />
          <Route path="innox/loyiha/:n" element={<OldInnoxProject />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <LangProvider>
        <AppRoutes />
      </LangProvider>
    </HelmetProvider>
  );
}

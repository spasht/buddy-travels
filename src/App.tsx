import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MainLayout } from './components/layout/MainLayout';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const HolidaysPage = lazy(() => import('./pages/HolidaysPage'));
const DestinationDetailPage = lazy(
  () => import('./pages/destinations/DestinationDetailPage')
);
const CruisesPage = lazy(() => import('./pages/CruisesPage'));
const VisaServicesPage = lazy(() => import('./pages/visa/VisaServicesPage'));
const VisaDetailPage = lazy(() => import('./pages/visa/VisaDetailPage'));
const FlightsPage = lazy(() => import('./pages/services/FlightsPage'));
const HotelsPage = lazy(() => import('./pages/services/HotelsPage'));
const CustomizedToursPage = lazy(
  () => import('./pages/services/CustomizedToursPage')
);
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/legal/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./pages/legal/TermsPage'));
const DisclaimerPage = lazy(() => import('./pages/legal/DisclaimerPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const RouteLoader: React.FC = () => (
  <div className="flex min-h-[55vh] items-center justify-center bg-warmwhite">
    <div className="flex flex-col items-center gap-3">
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-ocean/25 border-t-ocean" />
      <p className="text-xs font-semibold uppercase tracking-widest text-muted">
        Loading Buddy Journey Travel...
      </p>
    </div>
  </div>
);

export function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <MainLayout>
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/holidays" element={<HolidaysPage />} />
              <Route path="/holidays/:slug" element={<DestinationDetailPage />} />
              <Route path="/cruises" element={<CruisesPage />} />
              <Route
                path="/cruises/genting-cruise-singapore"
                element={<DestinationDetailPage forcedSlug="genting-cruise-singapore" />}
              />
              <Route path="/visa-services" element={<VisaServicesPage />} />
              <Route path="/visa-services/:slug" element={<VisaDetailPage />} />
              <Route path="/flights" element={<FlightsPage />} />
              <Route path="/hotels" element={<HotelsPage />} />
              <Route path="/customized-tours" element={<CustomizedToursPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-and-conditions" element={<TermsPage />} />
              <Route path="/disclaimer" element={<DisclaimerPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </MainLayout>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;

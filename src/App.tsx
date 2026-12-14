import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Stay from './pages/Stay';
import Dining from './pages/Dining';
import Experiences from './pages/Experiences';
import Retreats from './pages/Retreats';
import GalleryPage from './pages/GalleryPage'; 
import TermsConditions from './pages/TermsConditions';
import BookingPage from './pages/BookingPage';
import AboutPage from './pages/AboutPage';
import Overview from './pages/Overview';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollTopUI from './components/ScrollTopUI';
import ScrollToTop from './components/ScrollToTop';

declare global {
  interface Window {
    sjn?: (...args: any[]) => void;
    gtag?: (...args: any[]) => void;
  }
}

const SOJERN_BASE_PARAMS = {
  propertyID: 'C869F4CC-BEDC-40DE-9672-F6616F1D266A',
  city: 'Abd Al Hafiz Abou Qedies',
  state: 'Aswan',
  country: 'EG',
  nearestAirport: 'ASW',
  property: 'NOPREA Boutique Hotel Aswan',
};

const PRODUCT_ROUTES = ['/stay', '/dining', '/experiences', '/retreats'];
const KNOWN_ROUTES = [
  '/',
  '/stay',
  '/dining',
  '/experiences',
  '/retreats',
  '/gallery',
  '/terms-conditions',
  '/book',
  '/about',
  '/overview',
];

const AppContent = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  useEffect(() => {
    const cleanPath = location.pathname.toLowerCase();
    const canonicalPath = KNOWN_ROUTES.includes(cleanPath) ? cleanPath : '/';
    const canonicalUrl = `https://www.nopreahotel.com${canonicalPath === '/' ? '/' : canonicalPath}`;

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);

    const twitterUrl = document.querySelector('meta[property="twitter:url"]');
    if (twitterUrl) twitterUrl.setAttribute('content', canonicalUrl);
  }, [location.pathname]);

  useEffect(() => {
    if (isAdminRoute || typeof window.sjn !== 'function') return;

    const path = location.pathname.toLowerCase();

    if (path === '/') {
      window.sjn('initAndFire', 'container', '206', 'homePage', {
        context: { vertical: 'hotel' },
        params: { ...SOJERN_BASE_PARAMS },
      });
    } else if (PRODUCT_ROUTES.includes(path)) {
      window.sjn('initAndFire', 'container', '206', 'product', {
        context: { vertical: 'hotel' },
        params: { ...SOJERN_BASE_PARAMS },
      });
    } else {
      const pageCategory = path.replace('/', '') || 'other';
      window.sjn('initAndFire', 'container', '206', 'tracking', {
        context: { vertical: 'hotel' },
        params: {
          ...SOJERN_BASE_PARAMS,
          pageCategory,
        },
      });
    }
  }, [location.pathname, isAdminRoute]);

  return (
    <>
      <ScrollToTop /> 

      {!isAdminRoute && <Navbar onNavClick={() => {}} activeSection="" />}
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stay" element={<Stay />} />
        <Route path="/dining" element={<Dining />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/retreats" element={<Retreats />} />
        <Route path="/gallery" element={<GalleryPage />} /> 
        <Route path="/terms-conditions" element={<TermsConditions />} />
        <Route path="/book" element={<BookingPage />} />
        <Route path="/about" element={<AboutPage />} /> 
        <Route path="/overview" element={<Overview />} />

        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />

        <Route path="*" element={<Home />} />
      </Routes>

      {!isAdminRoute && <Footer />}
      
      {!isAdminRoute && (
        <>
          <WhatsAppButton />
          <ScrollTopUI />
        </>
      )}
    </>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
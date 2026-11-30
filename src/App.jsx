import React from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useMode, shouldOfferPicker } from './mode.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';
import PhilosophyPage from './pages/PhilosophyPage.jsx';
import DocsPage from './pages/DocsPage.jsx';
import OfficePage from './pages/OfficePage.jsx';
import ConstitutionPage from './pages/ConstitutionPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import Assistant from './components/Assistant.jsx';
import ScenariosPage from './pages/ScenariosPage.jsx';
import BackLink from './components/BackLink.jsx';
import PickerPage from './pages/PickerPage.jsx';
import MaskedHistory from './components/MaskedHistory.jsx';
import PixelFilters from './components/PixelFilters.jsx';

// /pixel and /3d: set the mode, then redirect to the office page
// "/" shows the picker to first-time visitors (no saved mode), in place, so the address stays "/"; everyone else sees the home page.
const HomeGate = () => {
  const [offer] = React.useState(shouldOfferPicker);
  return offer ? <PickerPage /> : <HomePage />;
};

const ModeRedirect = ({ to }) => {
  const { setMode } = useMode();
  React.useEffect(() => { setMode(to); }, [to, setMode]);
  return <Navigate to="/ofis" replace />;
};

const App = () => {
  const { pathname } = useLocation();
  return (
    <div className="app-shell">
      <MaskedHistory />
      <PixelFilters />
      <ScrollToTop />
      <Header />
      {pathname !== '/' && pathname !== '/choose-your-office' && <BackLink />}
      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomeGate />} />
          <Route path="/ofis" element={<OfficePage />} />
          <Route path="/choose-your-office" element={<PickerPage />} />
          <Route path="/ofis-sec" element={<Navigate to="/choose-your-office" replace />} />
          <Route path="/pixel" element={<ModeRedirect to="px" />} />
          <Route path="/3d" element={<ModeRedirect to="3d" />} />
          <Route path="/anayasa" element={<ConstitutionPage />} />
          <Route path="/felsefe" element={<PhilosophyPage />} />
          <Route path="/senaryolar" element={<ScenariosPage />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <Assistant />
    </div>
  );
};

export default App;

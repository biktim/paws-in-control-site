import React from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useMode } from './mode.jsx';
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

// /pixel and /3d: set the mode, then redirect to the office page
const ModeRedirect = ({ to }) => {
  const { setMode } = useMode();
  React.useEffect(() => { setMode(to); }, [to, setMode]);
  return <Navigate to="/ofis" replace />;
};

const App = () => {
  const { pathname } = useLocation();
  return (
    <div className="app-shell">
      <ScrollToTop />
      <Header />
      {pathname !== '/' && <BackLink />}
      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/ofis" element={<OfficePage />} />
          <Route path="/ofis-sec" element={<PickerPage />} />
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

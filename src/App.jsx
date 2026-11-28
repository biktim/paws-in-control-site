import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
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

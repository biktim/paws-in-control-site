import React from 'react';
import ReactDOM from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import App from './App.jsx';
import { I18nProvider } from './i18n/index.jsx';
import { ThemeProvider } from './theme.jsx';
import { ModeProvider } from './mode.jsx';
import './index.css';
import './mode.css';
import './skin.css';
import '@fontsource/pixelify-sans/latin-600.css';
import '@fontsource/pixelify-sans/latin-ext-600.css';
import '@fontsource/pixelify-sans/cyrillic-600.css';

// The address bar always shows the site root. The real path only seeds the in-app router, so old links (/ofis, /docs#giris ...) still open the right page.
const entry = window.location.pathname + window.location.search + window.location.hash;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MemoryRouter initialEntries={[entry]}>
      <ThemeProvider>
        <ModeProvider>
          <I18nProvider>
            <App />
          </I18nProvider>
        </ModeProvider>
      </ThemeProvider>
    </MemoryRouter>
  </React.StrictMode>
);

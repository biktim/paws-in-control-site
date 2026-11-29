import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { I18nProvider } from './i18n/index.jsx';
import { ThemeProvider } from './theme.jsx';
import { ModeProvider } from './mode.jsx';
import './index.css';
import './mode.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <ModeProvider>
          <I18nProvider>
            <App />
          </I18nProvider>
        </ModeProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);

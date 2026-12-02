import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import './index.css';

const rootEl = document.getElementById('root') as HTMLElement;
const appTree = (
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);

if (rootEl && rootEl.hasChildNodes()) {
  ReactDOM.hydrateRoot(rootEl, appTree);
} else if (rootEl) {
  ReactDOM.createRoot(rootEl).render(appTree);
}

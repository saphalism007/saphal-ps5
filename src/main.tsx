import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { applyTheme, currentChoice, watchSystemTheme } from './lib/theme';
import { registerServiceWorker, watchForUpdates } from './lib/update';
import './index.css';

/*
  The theme is already applied by a small script in index.html, before the
  first paint. This call keeps React and that script in agreement, and the
  watcher follows the system when the owner has chosen to.
*/
applyTheme(currentChoice());
watchSystemTheme();
registerServiceWorker();
watchForUpdates();

const el = document.getElementById('root');
if (!el) throw new Error('Root element missing');
createRoot(el).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

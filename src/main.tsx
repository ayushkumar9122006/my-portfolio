import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/bricolage-grotesque/wdth.css';
import '@fontsource-variable/manrope';
import '@fontsource/jetbrains-mono/400.css';
import './styles/index.css';
import App from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import { site } from './data/site';

const fallback = (
  <p style={{ padding: 32 }}>
    Something went wrong while loading this page. You can still find my work on <a href={site.github.url}>GitHub</a>.
  </p>
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary fallback={fallback}>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);

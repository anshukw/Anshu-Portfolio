import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

// Used only by scripts/prerender.js at build time.
export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );

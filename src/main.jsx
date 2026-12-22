import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css'; // includes the self-hosted Cal Sans variable font
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './main.css';
import Home from './view/Home.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Home />
  </StrictMode>,
);

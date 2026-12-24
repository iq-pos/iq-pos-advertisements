import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import './styles/index.css';

const root = document.getElementById('root')!;
const path = window.location.pathname.replace(/(\.html|\/)$/, '') || '/';
const app = (
  <StrictMode>
    <App path={path} />
  </StrictMode>
);

// Built pages arrive prerendered. In development the root is empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

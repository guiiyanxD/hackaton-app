// Punto de entrada de la aplicacion (Vite usa main.tsx, NO index.js).
import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import './assets/styles/globals.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

import React from 'react';
import ReactDOM from 'react-dom/client';
import SecretGarden from './components/SecretGarden';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <main className="min-h-screen bg-slate-100 p-6 dark:bg-slate-950">
      <SecretGarden />
    </main>
  </React.StrictMode>
);

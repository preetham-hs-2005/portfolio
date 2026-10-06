import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

type Mode = 'light' | 'dark';
const savedMode = localStorage.getItem('portfolio-theme');
const initialMode: Mode = savedMode === 'light' || savedMode === 'dark'
  ? savedMode
  : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
document.documentElement.dataset.theme = initialMode;

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App initialMode={initialMode} />
  </React.StrictMode>,
);

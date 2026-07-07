import React from 'react';
import * as ReactDOM from 'react-dom/client';
import { App } from './App';

declare const document: any;
const container = document.getElementById('root');
if (!container) {
  throw new Error('Root element not found');
}
const root = ReactDOM.createRoot(container);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
import '@jotforminc/router-bridge/init';

import React from 'react';
import { createRoot } from 'react-dom';
import AppProviders from './store'; // Import AppProviders
import App from './components/App';
import '@jotforminc/jotform.css/reset.css';
import '@jotforminc/jotform.css';

const root = createRoot(document.getElementById('root'));
root.render(
  <AppProviders>
    <App />
  </AppProviders>
);

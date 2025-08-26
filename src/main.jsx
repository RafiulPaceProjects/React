// main.jsx — Application entry point
// - Imports React runtime
// - Mounts the root React component (App) into the #root div in index.html
// - Wraps the app in StrictMode to surface potential problems during development

import React from 'react'; // React runtime (JSX transforms and hooks)
import ReactDOM from 'react-dom/client'; // Modern root API for React 18+

// Root component of the application
import App from './app.jsx';

// Global CSS with resets, focus styles, and small utilities
import './styles/globals.css';

// Create a React root and render the App component
// document.getElementById('root') is defined in index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode helps identify side-effects and legacy patterns in dev
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
// Importing the core React library to use JSX and React components
import React from 'react';

// Importing ReactDOM, which is used to interact with the DOM and render React components
import ReactDOM from 'react-dom/client';

// Importing the main App component from App.js to render it into the DOM
import App from './App';

// Creating a root for the React app
// This uses the new React 18+ API with `createRoot`
// It targets the HTML element with id="root" in index.html
const root = ReactDOM.createRoot(document.getElementById('root'));

// Rendering the App component inside the root element
root.render(
  // React.StrictMode is a wrapper that helps highlight potential problems in the app
  // It activates additional checks and warnings for its children during development
  <React.StrictMode>
    {/* Rendering the main App component */}
    <App />
  </React.StrictMode>
);
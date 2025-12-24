import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";

import App from "./App.jsx";
import store from "./store/store.js"; // Redux store
import AppWrapper from "./Components/AppWrapper.jsx"; // <-- import your wrapper
import "./index.css";

// Ensure the root element exists before mounting the app
const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element with ID 'root' not found in index.html");
}

// Mount the application
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        {/* Wrap the entire app with AppWrapper for smooth/mobile-like scroll */}
        <AppWrapper>
          <App />
        </AppWrapper>
      </BrowserRouter>
    </Provider>
  </StrictMode>
);

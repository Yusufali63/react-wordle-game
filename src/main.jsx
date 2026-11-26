
import React from "react";
import ReactDOM from "react-dom/client";

// Import the main App component
import App from "./App";

// Import global CSS
import "./index.css";

// Render the application
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // Tailwind CSS

// Optional: hot romantic gradient background applied to body
const rootElement = document.getElementById("root");

if (rootElement) {
  // Apply a full-screen background image with gradient overlay
  document.body.style.backgroundImage =
    "linear-gradient(to bottom right, rgba(255, 50, 100, 0.6), rgba(255, 20, 120, 0.6)), url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1470&q=80')";
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.backgroundRepeat = "no-repeat";
  document.body.style.minHeight = "100vh";
  document.body.style.margin = "0";
}

ReactDOM.createRoot(rootElement!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

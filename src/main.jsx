import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

const path = window.location.pathname.replace(/\/$/, "") || "/";
const hasClientOnlyState = (path === "/projects" && window.location.search)
  || (path === "/" && window.location.hash);
if (root.dataset.prerenderedPath === path && !hasClientOnlyState) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}

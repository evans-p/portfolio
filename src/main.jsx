import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource-variable/manrope/wght.css";

import App from "./App";

import "./styles/menu.css";
import "./styles/site.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);

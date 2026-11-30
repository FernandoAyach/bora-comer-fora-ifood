import "@fontsource-variable/space-grotesk";
import "./tokens.css";
import "./app.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { AvisoSimulado } from "./AvisoSimulado";

createRoot(document.getElementById("raiz")!).render(
  <StrictMode>
    <AvisoSimulado />
    <header className="topo">
      <a className="logo" href="/">
        <img src="/marca/logo.webp" alt="BoraComerFora" width="130" height="32" />
      </a>
    </header>
    <App />
  </StrictMode>,
);

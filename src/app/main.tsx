import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "./tokens.css";
import "./app.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AvisoSimulado } from "./AvisoSimulado";
import { Entrada } from "./Entrada";

createRoot(document.getElementById("raiz")!).render(
  <StrictMode>
    <AvisoSimulado />
    <main className="app">
      <Entrada />
    </main>
  </StrictMode>,
);

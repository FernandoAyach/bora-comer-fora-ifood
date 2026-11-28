import "@fontsource-variable/space-grotesk";
import "./tokens.css";
import "./app.css";

import { MotionConfig } from "motion/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AvisoSimulado } from "./AvisoSimulado";
import { Entrada } from "./Entrada";

createRoot(document.getElementById("raiz")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <AvisoSimulado />
      <main className="app">
        <Entrada />
      </main>
    </MotionConfig>
  </StrictMode>,
);

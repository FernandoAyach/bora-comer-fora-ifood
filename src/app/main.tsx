import "@fontsource-variable/space-grotesk";
import "./tokens.css";
import "./app.css";

import { MotionConfig } from "motion/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { AvisoSimulado } from "./AvisoSimulado";
import { Prototipo } from "./prototipo/Prototipo";

// PROTÓTIPO: com ?variant= a página mostra as variantes; sem ele, o app de verdade.
const prototipo = new URLSearchParams(location.search).has("variant");

createRoot(document.getElementById("raiz")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      {prototipo ? (
        <Prototipo />
      ) : (
        <>
          <AvisoSimulado />
          <App />
        </>
      )}
    </MotionConfig>
  </StrictMode>,
);

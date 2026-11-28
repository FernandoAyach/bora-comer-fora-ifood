import { useSyncExternalStore } from "react";

// Mesmo valor do @media (min-width: 900px) em app.css.
const CONSULTA = matchMedia("(min-width: 900px)");

const assinar = (aoMudar: () => void) => {
  CONSULTA.addEventListener("change", aoMudar);
  return () => CONSULTA.removeEventListener("change", aoMudar);
};

export function useTelaGrande(): boolean {
  return useSyncExternalStore(assinar, () => CONSULTA.matches);
}

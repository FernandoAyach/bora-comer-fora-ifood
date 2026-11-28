// PROTÓTIPO descartável (branch prototipo/feed-desktop).
// Três variantes de Entrada + Feed no computador, com o "Entendi assim" num botão flutuante
// no canto superior direito. Troca por ?variant=A..C. Dados fixos em dados.ts.
import "./prototipo.css";

import { useEffect, useState } from "react";
import type { Recomendacao } from "../../shared/contrato";
import { AvisoSimulado } from "../AvisoSimulado";
import { RECOMENDACAO } from "./dados";
import { VarianteA } from "./VarianteA";
import { VarianteB } from "./VarianteB";
import { VarianteC } from "./VarianteC";

export interface PropsDaVariante {
  pedido: string;
  aoMudarPedido: (pedido: string) => void;
  recomendacao: Recomendacao | null;
  aoBuscar: () => void;
  aoRecomecar: () => void;
}

const VARIANTES = [
  { chave: "A", nome: "Palco", Componente: VarianteA },
  { chave: "B", nome: "Revista", Componente: VarianteB },
  { chave: "C", nome: "Mural", Componente: VarianteC },
];

const lerChave = () => new URLSearchParams(location.search).get("variant") ?? "A";
const estaDigitando = (alvo: EventTarget | null) => alvo instanceof HTMLElement && (alvo.matches("input, textarea") || alvo.isContentEditable);

export function Prototipo() {
  const [chave, setChave] = useState(lerChave);
  const [pedido, setPedido] = useState("lugar barato pra comer com a galera, uns 40 reais cada");
  const [recomendacao, setRecomendacao] = useState<Recomendacao | null>(() => (new URLSearchParams(location.search).has("feed") ? RECOMENDACAO : null));
  const indice = Math.max(0, VARIANTES.findIndex((v) => v.chave === chave));
  const atual = VARIANTES[indice]!;

  useEffect(() => {
    const url = new URL(location.href);
    if (recomendacao) url.searchParams.set("feed", "1");
    else url.searchParams.delete("feed");
    history.replaceState(null, "", url);
  }, [recomendacao]);

  useEffect(() => {
    function irPara(passo: number) {
      const proxima = VARIANTES[(indice + passo + VARIANTES.length) % VARIANTES.length]!;
      const url = new URL(location.href);
      url.searchParams.set("variant", proxima.chave);
      history.replaceState(null, "", url);
      setChave(proxima.chave);
    }
    function aoTeclar(evento: KeyboardEvent) {
      if (estaDigitando(evento.target) || !evento.altKey) return;
      if (evento.key === "ArrowLeft") irPara(-1);
      if (evento.key === "ArrowRight") irPara(1);
    }
    const aoClicar = (evento: Event) => irPara((evento as CustomEvent<number>).detail);
    window.addEventListener("keydown", aoTeclar);
    window.addEventListener("prototipo:ir", aoClicar);
    return () => {
      window.removeEventListener("keydown", aoTeclar);
      window.removeEventListener("prototipo:ir", aoClicar);
    };
  }, [indice]);

  const { Componente } = atual;
  const fase = recomendacao ? "feed" : "entrada";

  return (
    <>
      <AvisoSimulado />
      <Componente
        key={atual.chave}
        pedido={pedido}
        aoMudarPedido={setPedido}
        recomendacao={recomendacao}
        aoBuscar={() => setRecomendacao(RECOMENDACAO)}
        aoRecomecar={() => setRecomendacao(null)}
      />
      {import.meta.env.DEV && <Seletor rotulo={`${atual.chave} · ${atual.nome} · ${fase}`} />}
    </>
  );
}

function Seletor({ rotulo }: { rotulo: string }) {
  const ir = (passo: number) => window.dispatchEvent(new CustomEvent("prototipo:ir", { detail: passo }));
  return (
    <nav className="seletor-prototipo" aria-label="Variantes do protótipo">
      <button type="button" onClick={() => ir(-1)} aria-label="Variante anterior">
        ←
      </button>
      <span aria-live="polite">{rotulo}</span>
      <button type="button" onClick={() => ir(1)} aria-label="Próxima variante">
        →
      </button>
    </nav>
  );
}

export function useComputador() {
  const consulta = "(min-width: 900px)";
  const [computador, setComputador] = useState(() => matchMedia(consulta).matches);
  useEffect(() => {
    const mql = matchMedia(consulta);
    const aoMudar = () => setComputador(mql.matches);
    mql.addEventListener("change", aoMudar);
    return () => mql.removeEventListener("change", aoMudar);
  }, []);
  return computador;
}

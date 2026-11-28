// PROTÓTIPO: "Entendi assim" num botão flutuante no canto superior direito.
// O modo muda como ele abre: balão (A), gaveta lateral (B) ou folha central (C).
import { useEffect, useState } from "react";
import type { Entendimento } from "../../shared/contrato";
import { SEM_PREFERENCIA, dimensoes } from "../Feed";

interface EntendiFabProps {
  entendimento: Entendimento;
  modo: "balao" | "gaveta" | "folha";
  aoRecomecar: () => void;
}

export function EntendiFab({ entendimento, modo, aoRecomecar }: EntendiFabProps) {
  const [aberto, setAberto] = useState(false);
  const linhas = dimensoes(entendimento);
  const entendidas = linhas.filter(([, valor]) => valor).length;

  useEffect(() => {
    const fechar = (evento: KeyboardEvent) => evento.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, []);

  return (
    <div className={`fab fab-${modo}`} data-aberto={aberto}>
      <button type="button" className="fab-botao" aria-expanded={aberto} onClick={() => setAberto(!aberto)}>
        <span aria-hidden="true">✦</span> Entendi assim
        <span className="fab-contagem">
          {entendidas}/{linhas.length}
        </span>
      </button>
      {aberto && (
        <>
          {modo !== "balao" && <div className="fab-veu" onClick={() => setAberto(false)} />}
          <section className="fab-painel" aria-label="Entendi assim">
            <header className="fab-topo">
              <h2>Entendi assim</h2>
              <button type="button" className="fab-fechar" onClick={() => setAberto(false)} aria-label="Fechar">
                ×
              </button>
            </header>
            <dl className="fab-dimensoes">
              {linhas.map(([nome, valor]) => (
                <div key={nome}>
                  <dt>{nome}</dt>
                  <dd className={valor ? undefined : "sem-preferencia"}>{valor ?? SEM_PREFERENCIA}</dd>
                </div>
              ))}
            </dl>
            <button type="button" className="botao-principal" onClick={aoRecomecar}>
              Mudar o pedido
            </button>
          </section>
        </>
      )}
    </div>
  );
}

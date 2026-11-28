import { useRef } from "react";
import type { Entendimento } from "../shared/contrato";
import { reais } from "./formatar";

const SEM_PREFERENCIA = "sem preferência";

function dimensoes(entendimento: Entendimento): [string, string | null][] {
  const { comida, experiencia, orcamentoPorPessoa, companhia, grupo, quando, onde } = entendimento;
  const pessoas = grupo ? `${grupo} ${grupo === 1 ? "pessoa" : "pessoas"}` : null;

  return [
    ["Comida", comida],
    ["Experiência", experiencia],
    ["Orçamento", orcamentoPorPessoa ? `até ${reais(orcamentoPorPessoa)} por pessoa` : null],
    ["Companhia", [companhia, pessoas].filter(Boolean).join(", ") || null],
    ["Quando", quando],
    ["Onde", onde],
  ];
}

interface EntendiAssimProps {
  entendimento: Entendimento;
  aoRecomecar: () => void;
}

export function EntendiAssim({ entendimento, aoRecomecar }: EntendiAssimProps) {
  const gaveta = useRef<HTMLDialogElement>(null);
  const linhas = dimensoes(entendimento);
  const entendidas = linhas.filter(([, valor]) => valor).length;
  const fechar = () => gaveta.current?.close();

  return (
    <>
      <button type="button" className="entendi-botao" aria-haspopup="dialog" onClick={() => gaveta.current?.showModal()}>
        <span aria-hidden="true">✦</span> Entendi assim
        <span className="entendi-contagem" aria-label={`${entendidas} de ${linhas.length} entendidas`}>
          {entendidas}/{linhas.length}
        </span>
      </button>

      <dialog ref={gaveta} className="entendi-gaveta" aria-labelledby="entendi-titulo" onClick={(evento) => evento.target === gaveta.current && fechar()}>
        <header className="entendi-topo">
          <h2 id="entendi-titulo">Entendi assim</h2>
          <button type="button" className="entendi-fechar" onClick={fechar} aria-label="Fechar">
            ×
          </button>
        </header>
        <dl className="dimensoes">
          {linhas.map(([nome, valor]) => (
            <div key={nome} className="dimensao">
              <dt>{nome}</dt>
              <dd className={valor ? undefined : "sem-preferencia"}>{valor ?? SEM_PREFERENCIA}</dd>
            </div>
          ))}
        </dl>
        <button type="button" className="botao-principal" onClick={aoRecomecar}>
          Mudar o pedido
        </button>
      </dialog>
    </>
  );
}

import { useState } from "react";
import type { Entendimento } from "../shared/contrato";
import { reais } from "./formatar";
import { Modal } from "./Modal";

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
  const [aberto, setAberto] = useState(false);
  const linhas = dimensoes(entendimento);

  return (
    <>
      <button type="button" className="entendi-botao" aria-haspopup="dialog" onClick={() => setAberto(true)}>
        <span aria-hidden="true">✦</span> Resumo do pedido
      </button>

      {aberto && (
        <Modal titulo="Resumo do pedido" aoFechar={() => setAberto(false)}>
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
        </Modal>
      )}
    </>
  );
}

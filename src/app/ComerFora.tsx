import type { ReactNode } from "react";
import type { Experiencia } from "../shared/contrato";
import { Modal } from "./Modal";
import { Beneficio } from "./TelaDaExperiencia";

// Passo a passo do blog de parceiros do iFood (docs/pesquisa/fontes/ifood-blog-comer-fora-2026-11-26.md).
const PASSOS = [
  "No app do iFood, entre em Comer Fora, encontre o restaurante e salve o benefício na sua carteira.",
  "No restaurante, faça o check-in pelo app do iFood, ou escaneie o QR Code do display na mesa.",
  "Mostre o benefício ao garçom antes de pedir. A visita ainda vira um selo na cartela de fidelidade do lugar.",
];

interface ComerForaProps {
  experiencia: Experiencia;
  aoFechar: () => void;
  /** PROTÓTIPO: a variante B do feed põe o compartilhar aqui dentro. */
  children?: ReactNode;
}

export function ComerFora({ experiencia, aoFechar, children }: ComerForaProps) {
  return (
    <Modal titulo="Como usar o Comer Fora" aoFechar={aoFechar}>
      <p className="aviso-ficticio">
        <strong>Dados fictícios.</strong> Este restaurante existe, mas a oferta, as regras e os preços abaixo foram inventados para o
        protótipo. Não vá até lá esperando este desconto.
      </p>
      <p className="comer-fora-lugar">
        {experiencia.nome} · {experiencia.bairro}
      </p>
      <Beneficio oferta={experiencia.oferta} />
      <ol className="passos">
        {PASSOS.map((passo) => (
          <li key={passo}>{passo}</li>
        ))}
      </ol>
      {children}
    </Modal>
  );
}

export function BotaoDesconto({ aoClicar }: { aoClicar: () => void }) {
  return (
    <button type="button" className="acao-desconto" onClick={aoClicar}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4zM10 6v12" />
      </svg>
      Garantir no iFood
    </button>
  );
}

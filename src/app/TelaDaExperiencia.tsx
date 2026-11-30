import type { ReactNode } from "react";
import type { Experiencia, OfertaExibida } from "../shared/contrato";
import { distancia, reais } from "./formatar";

interface TelaDaExperienciaProps {
  experiencia: Experiencia;
  posicao: { atual: number; total: number };
  /** Os botões embaixo do benefício: o desconto e o "mandar". */
  acoes: ReactNode;
  /** PROTÓTIPO: as variantes do feed desenham o benefício junto com as ações; null o esconde aqui. */
  beneficio?: ReactNode;
}

const doisDigitos = (numero: number) => String(numero).padStart(2, "0");

export function TelaDaExperiencia({ experiencia, posicao, acoes, beneficio }: TelaDaExperienciaProps) {
  const { nome, bairro, foto, titulo, narrativa, porQueCombina, compatibilidade, precoPorPessoa, distanciaEmMetros, oferta } = experiencia;

  return (
    <article className="tela tela-experiencia" aria-label={`${titulo}, ${nome}`}>
      <img src={foto} alt="" loading={posicao.atual === 0 ? "eager" : "lazy"} />
      <div className="tela-info">
        <p className="tela-posicao" aria-hidden="true">
          {doisDigitos(posicao.atual + 1)} <span>/ {doisDigitos(posicao.total)}</span>
        </p>
        <span className="selo">{compatibilidade}</span>
        <h2 className="tela-titulo">{titulo}</h2>
        <p className="tela-lugar">
          {nome} · {bairro}
        </p>
        <p className="tela-narrativa">{narrativa}</p>
        <p className="tela-combina">
          <strong>Por que combina:</strong> {porQueCombina}
        </p>
        <p className="tela-preco">
          {reais(precoPorPessoa)} por pessoa
          {distanciaEmMetros !== null && ` · ${distancia(distanciaEmMetros)}`}
        </p>
        {beneficio === undefined ? <Beneficio oferta={oferta} /> : beneficio}
        <div className="tela-acoes">{acoes}</div>
      </div>
    </article>
  );
}

export function Beneficio({ oferta }: { oferta: OfertaExibida }) {
  const { destaque, regras, valeNoHorario, economia } = oferta;

  return (
    <div className={valeNoHorario ? "beneficio" : "beneficio beneficio-fora"}>
      <span className="beneficio-rotulo">Benefício iFood Comer Fora</span>
      <strong className="beneficio-destaque">{destaque}</strong>
      <span className="beneficio-regras">{regras}</span>
      {!valeNoHorario && <span className="beneficio-economia">Benefício não vale neste horário</span>}
      {economia && economia.mesa > 0 && (
        <span className="beneficio-economia">
          Você economiza {reais(economia.porPessoa)}
          {economia.grupo > 1 && ` · a mesa de ${economia.grupo}, ${reais(economia.mesa)}`}
        </span>
      )}
    </div>
  );
}

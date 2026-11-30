import type { ReactNode } from "react";
import type { Experiencia, OfertaExibida } from "../shared/contrato";
import { distancia, reais } from "./formatar";

interface TelaDaExperienciaProps {
  experiencia: Experiencia;
  posicao: { atual: number; total: number };
  /** O botão do desconto, dentro do cupom. */
  acao: ReactNode;
}

const doisDigitos = (numero: number) => String(numero).padStart(2, "0");

export function TelaDaExperiencia({ experiencia, posicao, acao }: TelaDaExperienciaProps) {
  const { nome, bairro, foto, titulo, narrativa, porQueCombina, compatibilidade, precoPorPessoa, distanciaEmMetros, abreEm, oferta } = experiencia;

  return (
    <article className="tela tela-experiencia" aria-label={`${titulo}, ${nome}`}>
      <img src={foto} alt="" loading={posicao.atual === 0 ? "eager" : "lazy"} />
      <div className="tela-info">
        <p className="tela-posicao" aria-hidden="true">
          {doisDigitos(posicao.atual + 1)} <span>/ {doisDigitos(posicao.total)}</span>
        </p>
        <span className="selo">{compatibilidade}</span>
        {abreEm && <span className="fechado">Fechado nesse horário · {abreEm}</span>}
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
        <Beneficio oferta={oferta}>{acao}</Beneficio>
      </div>
    </article>
  );
}

// "Desconto" e "no restaurante", sem "iFood": no teste com usuário, o iFood lembrou pedir delivery.
export function Beneficio({ oferta, children }: { oferta: OfertaExibida; children?: ReactNode }) {
  const { destaque, regras, valeNoHorario, economia } = oferta;

  return (
    <div className={valeNoHorario ? "beneficio" : "beneficio beneficio-fora"}>
      <span className="beneficio-rotulo">Desconto Comer Fora · no restaurante</span>
      <strong className="beneficio-destaque">{destaque}</strong>
      <span className="beneficio-regras">{regras}</span>
      {!valeNoHorario && <span className="beneficio-economia">Desconto não vale neste horário</span>}
      {economia && economia.mesa > 0 && (
        <span className="beneficio-economia">
          Você economiza {reais(economia.porPessoa)}
          {economia.grupo > 1 && ` · a mesa de ${economia.grupo}, ${reais(economia.mesa)}`}
        </span>
      )}
      {children}
    </div>
  );
}

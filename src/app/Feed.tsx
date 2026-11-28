import type { Experiencia, Recomendacao } from "../shared/contrato";
import { EntendiAssim } from "./EntendiAssim";
import { reais } from "./formatar";

interface FeedProps {
  recomendacao: Recomendacao;
  aoRecomecar: () => void;
}

export function Feed({ recomendacao, aoRecomecar }: FeedProps) {
  const { entendimento, experiencias } = recomendacao;

  return (
    <>
      <EntendiAssim entendimento={entendimento} aoRecomecar={aoRecomecar} />
      <main className="feed" aria-label={`${experiencias.length} experiências`}>
        {experiencias.map((experiencia, posicao) => (
          <TelaDaExperiencia key={experiencia.id} experiencia={experiencia} posicao={posicao} total={experiencias.length} />
        ))}
      </main>
    </>
  );
}

interface TelaDaExperienciaProps {
  experiencia: Experiencia;
  posicao: number;
  total: number;
}

const doisDigitos = (numero: number) => String(numero).padStart(2, "0");

function TelaDaExperiencia({ experiencia, posicao, total }: TelaDaExperienciaProps) {
  const { nome, bairro, foto, titulo, narrativa, porQueCombina, compatibilidade, precoPorPessoa, oferta } = experiencia;

  return (
    <article className="tela tela-experiencia" aria-label={`${titulo}, ${nome}`}>
      <img src={foto} alt="" loading={posicao === 0 ? "eager" : "lazy"} />
      <div className="tela-info">
        <p className="tela-posicao" aria-hidden="true">
          {doisDigitos(posicao + 1)} <span>/ {doisDigitos(total)}</span>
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
        <p className="tela-preco">{reais(precoPorPessoa)} por pessoa</p>
        <div className="beneficio">
          <span className="beneficio-rotulo">Benefício Comer Fora</span>
          <strong className="beneficio-destaque">{oferta.destaque}</strong>
          <span className="beneficio-regras">{oferta.regras}</span>
        </div>
      </div>
    </article>
  );
}

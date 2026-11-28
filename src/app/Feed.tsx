import type { Experiencia, OfertaExibida, Recomendacao } from "../shared/contrato";
import { EntendiAssim } from "./EntendiAssim";
import { distancia, reais } from "./formatar";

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

/** Link universal do Google Maps: abre o app de mapas instalado, com a rota a pé. */
const rotaAPe = ({ nome, bairro }: Experiencia) =>
  `https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${encodeURIComponent(`${nome}, ${bairro}, Campo Grande - MS`)}`;

function TelaDaExperiencia({ experiencia, posicao, total }: TelaDaExperienciaProps) {
  const { nome, bairro, foto, titulo, narrativa, porQueCombina, compatibilidade, precoPorPessoa, distanciaEmMetros, oferta } = experiencia;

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
        <p className="tela-preco">
          {reais(precoPorPessoa)} por pessoa
          {distanciaEmMetros !== null && ` · ${distancia(distanciaEmMetros)}`}
        </p>
        <Beneficio oferta={oferta} />
        <a className="como-chegar" href={rotaAPe(experiencia)} target="_blank" rel="noopener noreferrer">
          Como chegar
        </a>
      </div>
    </article>
  );
}

function Beneficio({ oferta }: { oferta: OfertaExibida }) {
  const { destaque, regras, valeNoHorario, economia } = oferta;

  return (
    <div className={valeNoHorario ? "beneficio" : "beneficio beneficio-fora"}>
      <span className="beneficio-rotulo">Benefício Comer Fora</span>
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

import type { Entendimento, Experiencia, Recomendacao } from "../shared/contrato";

interface FeedProps {
  recomendacao: Recomendacao;
  aoRecomecar: () => void;
}

export function Feed({ recomendacao, aoRecomecar }: FeedProps) {
  const { entendimento, experiencias } = recomendacao;

  return (
    <main className="feed">
      <EntendiAssim entendimento={entendimento} total={experiencias.length} aoRecomecar={aoRecomecar} />
      {experiencias.map((experiencia, posicao) => (
        <TelaDaExperiencia key={experiencia.id} experiencia={experiencia} prioritaria={posicao === 0} />
      ))}
    </main>
  );
}

export const SEM_PREFERENCIA = "sem preferência";

export function dimensoes(entendimento: Entendimento): [string, string | null][] {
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
  total: number;
  aoRecomecar: () => void;
}

function EntendiAssim({ entendimento, total, aoRecomecar }: EntendiAssimProps) {
  return (
    <section className="tela tela-entendi" aria-labelledby="entendi-titulo">
      <h1 id="entendi-titulo" className="titulo">
        Entendi assim
      </h1>
      <dl className="dimensoes">
        {dimensoes(entendimento).map(([nome, valor]) => (
          <div key={nome} className="dimensao">
            <dt>{nome}</dt>
            <dd className={valor ? undefined : "sem-preferencia"}>{valor ?? SEM_PREFERENCIA}</dd>
          </div>
        ))}
      </dl>
      <p className="convite-rolar">
        {total} {total === 1 ? "experiência" : "experiências"} para você. Role para ver ↓
      </p>
      <button type="button" className="botao-texto" onClick={aoRecomecar}>
        Mudar o pedido
      </button>
    </section>
  );
}

export function TelaDaExperiencia({ experiencia, prioritaria }: { experiencia: Experiencia; prioritaria: boolean }) {
  const { nome, bairro, foto, titulo, narrativa, porQueCombina, compatibilidade, precoPorPessoa, oferta } = experiencia;

  return (
    <article className="tela tela-experiencia" aria-label={`${titulo}, ${nome}`}>
      <img src={foto} alt="" loading={prioritaria ? "eager" : "lazy"} />
      <div className="tela-info">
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

export function reais(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

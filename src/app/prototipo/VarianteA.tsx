// PROTÓTIPO A · Palco
// Computador: entrada em duas colunas (campo grande à esquerda, baralho à direita).
// Feed: o vídeo-reel vertical fica no centro, sobre a foto desfocada; o texto vai num painel ao lado.
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Baralho } from "../Baralho";
import { reais } from "../Feed";
import { EntradaCelular, FeedCelular } from "./Celular";
import { EntendiFab } from "./EntendiFab";
import { useComputador, type PropsDaVariante } from "./Prototipo";

export function VarianteA(props: PropsDaVariante) {
  const computador = useComputador();
  const { recomendacao, aoRecomecar } = props;

  if (!computador) return recomendacao ? <FeedCelular recomendacao={recomendacao} modo="balao" aoRecomecar={aoRecomecar} /> : <EntradaCelular {...props} />;
  return recomendacao ? <FeedPalco {...props} /> : <EntradaPalco {...props} />;
}

function EntradaPalco({ pedido, aoMudarPedido, aoBuscar }: PropsDaVariante) {
  const enviar = (evento: FormEvent) => {
    evento.preventDefault();
    aoBuscar();
  };

  return (
    <main className="pA-entrada">
      <section className="pA-esquerda">
        <p className="pA-marca">BoraComerFora</p>
        <h1 className="pA-titulo">qual é a vontade de hoje?</h1>
        <p className="pA-sub">Conta o que você está a fim de viver. A gente acha onde, em Campo Grande, com benefício do Comer Fora.</p>
        <form className="pedido pA-form" onSubmit={enviar}>
          <label className="rotulo" htmlFor="pA-pedido">
            Sua vontade
          </label>
          <textarea id="pA-pedido" className="campo" rows={3} value={pedido} onChange={(e) => aoMudarPedido(e.target.value)} />
          <span />
          <button className="botao-principal" type="submit" disabled={!pedido.trim()}>
            Bora!
          </button>
        </form>
      </section>
      <section className="pA-direita">
        <Baralho aoEscolher={aoMudarPedido} />
      </section>
    </main>
  );
}

function FeedPalco({ recomendacao, aoRecomecar }: PropsDaVariante) {
  const [atual, setAtual] = useState(0);
  const trilho = useRef<HTMLDivElement>(null);
  const experiencias = recomendacao!.experiencias;
  const exp = experiencias[atual]!;

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.isIntersecting && setAtual(Number((e.target as HTMLElement).dataset.indice))),
      { root: trilho.current, threshold: 0.6 },
    );
    trilho.current?.querySelectorAll("[data-indice]").forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, []);

  const ir = (indice: number) => trilho.current?.querySelector(`[data-indice="${indice}"]`)?.scrollIntoView({ behavior: "smooth" });

  return (
    <main className="pA-feed">
      <img className="pA-fundo" src={exp.foto} alt="" />
      <EntendiFab entendimento={recomendacao!.entendimento} modo="balao" aoRecomecar={aoRecomecar} />
      <div className="pA-palco">
        <div className="pA-trilho" ref={trilho}>
          {experiencias.map((e, i) => (
            <figure key={e.id} className="pA-quadro" data-indice={i}>
              <img src={e.foto} alt="" />
              <span className="selo">{e.compatibilidade}</span>
            </figure>
          ))}
        </div>
        <article className="pA-info">
          <p className="pA-posicao">
            {atual + 1} de {experiencias.length}
          </p>
          <h2 className="pA-info-titulo">{exp.titulo}</h2>
          <p className="pA-lugar">
            {exp.nome} · {exp.bairro}
          </p>
          <p>{exp.narrativa}</p>
          <p>
            <strong>Por que combina:</strong> {exp.porQueCombina}
          </p>
          <p className="pA-preco">{reais(exp.precoPorPessoa)} por pessoa</p>
          <div className="beneficio pA-beneficio">
            <span className="beneficio-rotulo">Benefício Comer Fora</span>
            <strong className="beneficio-destaque">{exp.oferta.destaque}</strong>
            <span className="beneficio-regras">{exp.oferta.regras}</span>
          </div>
          <div className="pA-navegar">
            <button type="button" onClick={() => ir(atual - 1)} disabled={atual === 0} aria-label="Anterior">
              ↑
            </button>
            <button type="button" onClick={() => ir(atual + 1)} disabled={atual === experiencias.length - 1} aria-label="Próxima">
              ↓
            </button>
          </div>
        </article>
      </div>
    </main>
  );
}

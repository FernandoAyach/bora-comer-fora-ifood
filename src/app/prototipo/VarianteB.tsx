// PROTÓTIPO B · Revista
// Computador: entrada como capa (título enorme, campo largo, 4 momentos lado a lado, sem baralho).
// Feed: uma experiência por tela, foto à esquerda e texto editorial à direita, rolagem com encaixe.
import type { FormEvent } from "react";
import { reais } from "../Feed";
import { MOMENTOS } from "../momentos";
import { EntradaCelular, FeedCelular } from "./Celular";
import { EntendiFab } from "./EntendiFab";
import { useComputador, type PropsDaVariante } from "./Prototipo";

export function VarianteB(props: PropsDaVariante) {
  const computador = useComputador();
  const { recomendacao, aoRecomecar } = props;

  if (!computador) return recomendacao ? <FeedCelular recomendacao={recomendacao} modo="gaveta" aoRecomecar={aoRecomecar} /> : <EntradaCelular {...props} />;
  return recomendacao ? <FeedRevista {...props} /> : <EntradaRevista {...props} />;
}

function EntradaRevista({ pedido, aoMudarPedido, aoBuscar }: PropsDaVariante) {
  const enviar = (evento: FormEvent) => {
    evento.preventDefault();
    aoBuscar();
  };

  return (
    <main className="pB-entrada">
      <h1 className="pB-titulo">
        qual é a vontade
        <br />
        de hoje?
      </h1>
      <form className="pB-form" onSubmit={enviar}>
        <label className="so-leitor" htmlFor="pB-pedido">
          Sua vontade
        </label>
        <input id="pB-pedido" className="pB-campo" value={pedido} onChange={(e) => aoMudarPedido(e.target.value)} placeholder="Ex.: massa e vinho com minha namorada…" />
        <button className="botao-principal pB-bora" type="submit" disabled={!pedido.trim()}>
          Bora!
        </button>
      </form>
      <h2 className="pB-ou">ou escolha um momento</h2>
      <ul className="pB-momentos">
        {MOMENTOS.map((m) => (
          <li key={m.rotulo}>
            <button type="button" className="pB-momento" onClick={() => aoMudarPedido(m.pedido)}>
              <img src={m.foto} alt="" />
              <span className="pB-momento-rotulo">
                {m.emoji} {m.rotulo}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

function FeedRevista({ recomendacao, aoRecomecar }: PropsDaVariante) {
  const { entendimento, experiencias } = recomendacao!;

  return (
    <>
      <EntendiFab entendimento={entendimento} modo="gaveta" aoRecomecar={aoRecomecar} />
      <main className="pB-feed">
        {experiencias.map((e, i) => (
          <article key={e.id} className="pB-tela">
            <img className="pB-foto" src={e.foto} alt="" loading={i === 0 ? "eager" : "lazy"} />
            <div className="pB-texto">
              <p className="pB-numero">
                {String(i + 1).padStart(2, "0")} <span>/ {String(experiencias.length).padStart(2, "0")}</span>
              </p>
              <span className="selo">{e.compatibilidade}</span>
              <h2 className="pB-tela-titulo">{e.titulo}</h2>
              <p className="pB-lugar">
                {e.nome} · {e.bairro} · {reais(e.precoPorPessoa)} por pessoa
              </p>
              <p className="pB-narrativa">{e.narrativa}</p>
              <p className="pB-combina">
                <strong>Por que combina</strong>
                {e.porQueCombina}
              </p>
              <div className="beneficio">
                <span className="beneficio-rotulo">Benefício Comer Fora</span>
                <strong className="beneficio-destaque">{e.oferta.destaque}</strong>
                <span className="beneficio-regras">{e.oferta.regras}</span>
              </div>
            </div>
          </article>
        ))}
      </main>
    </>
  );
}

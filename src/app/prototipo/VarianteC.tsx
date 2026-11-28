// PROTÓTIPO C · Mural
// Computador: entrada em tela dividida (foto do momento à esquerda, campo e lista de momentos à direita).
// Feed: mural em grade, sem encaixe; vê várias opções de uma vez e compara.
import { useState, type FormEvent } from "react";
import { reais } from "../Feed";
import { MOMENTOS } from "../momentos";
import { EntradaCelular, FeedCelular } from "./Celular";
import { EntendiFab } from "./EntendiFab";
import { useComputador, type PropsDaVariante } from "./Prototipo";

export function VarianteC(props: PropsDaVariante) {
  const computador = useComputador();
  const { recomendacao, aoRecomecar } = props;

  if (!computador) return recomendacao ? <FeedCelular recomendacao={recomendacao} modo="folha" aoRecomecar={aoRecomecar} /> : <EntradaCelular {...props} />;
  return recomendacao ? <FeedMural {...props} /> : <EntradaDividida {...props} />;
}

function EntradaDividida({ pedido, aoMudarPedido, aoBuscar }: PropsDaVariante) {
  const [destaque, setDestaque] = useState(0);
  const momento = MOMENTOS[destaque]!;
  const enviar = (evento: FormEvent) => {
    evento.preventDefault();
    aoBuscar();
  };

  return (
    <main className="pC-entrada">
      <figure className="pC-foto">
        <img key={momento.foto} src={momento.foto} alt="" />
        <figcaption>
          <span>{momento.emoji}</span>
          {momento.rotulo}
        </figcaption>
      </figure>
      <section className="pC-lado">
        <h1 className="pC-titulo">qual é a vontade de hoje?</h1>
        <form className="pedido" onSubmit={enviar}>
          <label className="rotulo" htmlFor="pC-pedido">
            Sua vontade
          </label>
          <textarea id="pC-pedido" className="campo" rows={3} value={pedido} onChange={(e) => aoMudarPedido(e.target.value)} />
          <span />
          <button className="botao-principal" type="submit" disabled={!pedido.trim()}>
            Bora!
          </button>
        </form>
        <ul className="pC-momentos">
          {MOMENTOS.map((m, i) => (
            <li key={m.rotulo}>
              <button type="button" className="pC-momento" data-ativo={i === destaque} onMouseEnter={() => setDestaque(i)} onFocus={() => setDestaque(i)} onClick={() => aoMudarPedido(m.pedido)}>
                <span className="pC-emoji">{m.emoji}</span>
                <span>
                  <strong>{m.rotulo}</strong>
                  <small>{m.pedido}</small>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

function FeedMural({ recomendacao, aoRecomecar }: PropsDaVariante) {
  const { entendimento, experiencias } = recomendacao!;

  return (
    <>
      <EntendiFab entendimento={entendimento} modo="folha" aoRecomecar={aoRecomecar} />
      <main className="pC-feed">
        <h1 className="pC-feed-titulo">{experiencias.length} experiências para a sua vontade</h1>
        <div className="pC-grade">
          {experiencias.map((e, i) => (
            <article key={e.id} className={`pC-card ${i === 0 ? "pC-card-grande" : ""}`}>
              <div className="pC-card-foto">
                <img src={e.foto} alt="" />
                <span className="selo">{e.compatibilidade}</span>
              </div>
              <div className="pC-card-texto">
                <h2>{e.titulo}</h2>
                <p className="pC-lugar">
                  {e.nome} · {e.bairro}
                </p>
                <p>{e.narrativa}</p>
                <p className="pC-combina">{e.porQueCombina}</p>
                <div className="pC-rodape">
                  <span className="pC-preco">{reais(e.precoPorPessoa)}/pessoa</span>
                  <div className="beneficio">
                    <span className="beneficio-rotulo">Comer Fora</span>
                    <strong className="beneficio-destaque">{e.oferta.destaque}</strong>
                    <span className="beneficio-regras">{e.oferta.regras}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}

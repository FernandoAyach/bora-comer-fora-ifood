import { MOMENTOS } from "./momentos";

export function MomentosEmLinha({ aoEscolher }: { aoEscolher: (pedido: string) => void }) {
  return (
    <section className="momentos-linha" aria-labelledby="momentos-titulo">
      <h2 id="momentos-titulo" className="momentos-titulo">
        ou escolha um momento
      </h2>
      <ul>
        {MOMENTOS.map((momento) => (
          <li key={momento.rotulo}>
            <button type="button" className="momento" onClick={() => aoEscolher(momento.pedido)}>
              <img src={momento.foto} alt="" width={480} height={600} />
              <span className="momento-rotulo">
                <span aria-hidden="true">{momento.emoji}</span> {momento.rotulo}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { useLayoutEffect, useRef, type FormEvent } from "react";
import { TAMANHO_MAXIMO_PEDIDO } from "../shared/contrato";
import { MOMENTOS } from "./momentos";
import { useVoz } from "./useVoz";

interface EntradaProps {
  pedido: string;
  aoMudarPedido: (pedido: string) => void;
  aoBuscar: (pedido: string) => void;
  situacao: { buscando: boolean; erro?: string };
}

const limitar = (texto: string) => texto.slice(0, TAMANHO_MAXIMO_PEDIDO);
const AVISAR_QUANDO_FALTAREM = 40;

// No teste com usuário, um exemplo dentro do campo foi lido como sugestão pronta: por isso o campo
// diz o que fazer e o exemplo fica fora dele. Os momentos ficam todos à vista, sem gesto escondido.
export function Entrada({ pedido, aoMudarPedido, aoBuscar, situacao }: EntradaProps) {
  const formulario = useRef<HTMLFormElement>(null);
  const campo = useRef<HTMLTextAreaElement>(null);
  const faltam = TAMANHO_MAXIMO_PEDIDO - pedido.length;
  const voz = useVoz({
    aoTranscrever: (texto) => aoMudarPedido(limitar(texto)),
    aoTerminar: (texto) => aoBuscar(limitar(texto)),
  });

  // O campo cresce com o texto, inclusive o que chega pelo microfone ou por um momento.
  useLayoutEffect(() => {
    const elemento = campo.current!;
    elemento.style.height = "auto";
    elemento.style.height = `${elemento.scrollHeight}px`;
  }, [pedido]);

  function enviar(evento: FormEvent) {
    evento.preventDefault();
    aoBuscar(pedido);
  }

  function escolherMomento(pedidoDoMomento: string) {
    aoMudarPedido(pedidoDoMomento);
    const suave = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    formulario.current?.scrollIntoView({ behavior: suave ? "smooth" : "auto", block: "center" });
  }

  return (
    <section className="entrada">
      <h1 className="titulo">qual é a vontade de hoje?</h1>

      <form ref={formulario} className="pedido" onSubmit={enviar} aria-busy={situacao.buscando}>
        <label className="rotulo" htmlFor="pedido">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4" fill="none" />
          </svg>
          Escreva com suas palavras
        </label>
        <textarea
          ref={campo}
          id="pedido"
          name="pedido"
          className="campo"
          rows={2}
          maxLength={TAMANHO_MAXIMO_PEDIDO}
          autoComplete="off"
          placeholder="Toque aqui e escreva…"
          value={pedido}
          onChange={(evento) => aoMudarPedido(evento.target.value)}
        />
        <div className="nota" role="status">
          {voz.ouvindo && "Ouvindo… fale a sua vontade."}
          {faltam <= AVISAR_QUANDO_FALTAREM && !situacao.buscando && `Faltam ${faltam} de ${TAMANHO_MAXIMO_PEDIDO} caracteres. `}
          {situacao.buscando && "Procurando experiências…"}
          {situacao.erro && (
            <>
              {situacao.erro}{" "}
              <button type="submit" className="botao-texto">
                Tentar de novo
              </button>
            </>
          )}
        </div>
        <div className="pedido-acoes">
          {voz.suportado && (
            <button
              type="button"
              className="microfone"
              aria-pressed={voz.ouvindo}
              aria-label={voz.ouvindo ? "Parar de ouvir" : "Falar a vontade"}
              disabled={situacao.buscando}
              onClick={voz.alternar}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="9" y="3" width="6" height="11" rx="3" />
                <path d="M5 11a7 7 0 0 0 14 0M12 18v3" fill="none" />
              </svg>
            </button>
          )}
          <button className="botao-principal" type="submit" disabled={!pedido.trim() || situacao.buscando}>
            {situacao.buscando ? "Buscando…" : "Bora!"}
          </button>
        </div>
      </form>
      <p className="exemplo">
        <span>exemplo</span> “massa e vinho com minha namorada, até R$ 120 por pessoa”
      </p>
      <p className="aviso-pedido">Seu pedido é processado por uma IA de terceiros e não fica salvo. Evite escrever nomes.</p>

      <h2 className="momentos-titulo">Ou escolha um momento</h2>
      <ul className="momentos">
        {MOMENTOS.map((momento) => (
          <li key={momento.rotulo}>
            <button type="button" className="momento" onClick={() => escolherMomento(momento.pedido)}>
              <img src={momento.foto} alt="" width={480} height={600} />
              <span>{momento.rotulo}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

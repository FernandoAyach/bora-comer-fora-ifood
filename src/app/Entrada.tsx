import { useLayoutEffect, useRef, type FormEvent } from "react";
import { TAMANHO_MAXIMO_PEDIDO } from "../shared/contrato";
import { Baralho } from "./Baralho";
import { MomentosEmLinha } from "./MomentosEmLinha";
import { useTelaGrande } from "./useTelaGrande";
import { useVoz } from "./useVoz";

interface EntradaProps {
  pedido: string;
  aoMudarPedido: (pedido: string) => void;
  aoBuscar: (pedido: string) => void;
  situacao: { buscando: boolean; erro?: string };
}

const limitar = (texto: string) => texto.slice(0, TAMANHO_MAXIMO_PEDIDO);
const AVISAR_QUANDO_FALTAREM = 40;

export function Entrada({ pedido, aoMudarPedido, aoBuscar, situacao }: EntradaProps) {
  const formulario = useRef<HTMLFormElement>(null);
  const campo = useRef<HTMLTextAreaElement>(null);
  const faltam = TAMANHO_MAXIMO_PEDIDO - pedido.length;
  const telaGrande = useTelaGrande();
  const voz = useVoz({
    aoTranscrever: (texto) => aoMudarPedido(limitar(texto)),
    aoTerminar: (texto) => aoBuscar(limitar(texto)),
  });

  // O campo cresce com o texto, inclusive o que chega pelo microfone.
  useLayoutEffect(() => {
    const elemento = campo.current!;
    elemento.style.height = "auto";
    elemento.style.height = `${elemento.scrollHeight}px`;
    elemento.toggleAttribute("data-varias-linhas", elemento.scrollHeight > parseFloat(getComputedStyle(elemento).lineHeight) * 1.5);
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
          Sua vontade
        </label>
        <textarea
          ref={campo}
          id="pedido"
          name="pedido"
          className="campo"
          rows={1}
          maxLength={TAMANHO_MAXIMO_PEDIDO}
          autoComplete="off"
          placeholder="Ex.: massa e vinho com minha namorada…"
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
      </form>
      <p className="aviso-pedido">Seu pedido é processado por uma IA de terceiros e não fica salvo. Evite escrever nomes.</p>

      {telaGrande ? <MomentosEmLinha aoEscolher={escolherMomento} /> : <Baralho aoEscolher={escolherMomento} />}
    </section>
  );
}

import { useRef, type FormEvent, type ReactNode } from "react";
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
  /** Logo abaixo do campo, como o seletor de bairro. */
  children?: ReactNode;
}

const limitar = (texto: string) => texto.slice(0, TAMANHO_MAXIMO_PEDIDO);

export function Entrada({ pedido, aoMudarPedido, aoBuscar, situacao, children }: EntradaProps) {
  const formulario = useRef<HTMLFormElement>(null);
  const telaGrande = useTelaGrande();
  const voz = useVoz({
    aoTranscrever: (texto) => aoMudarPedido(limitar(texto)),
    aoTerminar: (texto) => aoBuscar(limitar(texto)),
  });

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
          id="pedido"
          name="pedido"
          className="campo"
          rows={2}
          maxLength={TAMANHO_MAXIMO_PEDIDO}
          autoComplete="off"
          placeholder="Ex.: massa e vinho com minha namorada…"
          value={pedido}
          onChange={(evento) => aoMudarPedido(evento.target.value)}
        />
        <div className="nota" role="status">
          {voz.ouvindo && "Ouvindo… fale a sua vontade."}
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
      {children}

      {telaGrande ? <MomentosEmLinha aoEscolher={escolherMomento} /> : <Baralho aoEscolher={escolherMomento} />}
    </section>
  );
}

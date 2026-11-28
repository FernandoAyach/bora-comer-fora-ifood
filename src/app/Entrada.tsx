import { useRef, type FormEvent } from "react";
import { TAMANHO_MAXIMO_PEDIDO } from "../shared/contrato";
import { Baralho } from "./Baralho";
import { MomentosEmLinha } from "./MomentosEmLinha";
import { useTelaGrande } from "./useTelaGrande";

interface EntradaProps {
  pedido: string;
  aoMudarPedido: (pedido: string) => void;
  aoBuscar: () => void;
  situacao: { buscando: boolean; erro?: string };
}

export function Entrada({ pedido, aoMudarPedido, aoBuscar, situacao }: EntradaProps) {
  const formulario = useRef<HTMLFormElement>(null);
  const telaGrande = useTelaGrande();

  function enviar(evento: FormEvent) {
    evento.preventDefault();
    aoBuscar();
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
        <button className="botao-principal" type="submit" disabled={!pedido.trim() || situacao.buscando}>
          {situacao.buscando ? "Buscando…" : "Bora!"}
        </button>
      </form>

      {telaGrande ? <MomentosEmLinha aoEscolher={escolherMomento} /> : <Baralho aoEscolher={escolherMomento} />}
    </section>
  );
}

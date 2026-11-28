import { useRef, useState, type FormEvent } from "react";
import { Baralho } from "./Baralho";

export function Entrada() {
  const [pedido, setPedido] = useState("");
  const [enviado, setEnviado] = useState(false);
  const formulario = useRef<HTMLFormElement>(null);

  function enviar(evento: FormEvent) {
    evento.preventDefault();
    setEnviado(true);
  }

  function escolherMomento(pedidoDoMomento: string) {
    setPedido(pedidoDoMomento);
    const suave = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    formulario.current?.scrollIntoView({ behavior: suave ? "smooth" : "auto", block: "center" });
  }

  return (
    <section className="entrada">
      <h1 className="titulo">qual é a vontade de hoje?</h1>

      <form ref={formulario} className="pedido" onSubmit={enviar}>
        <label className="rotulo" htmlFor="pedido">
          Sua vontade
        </label>
        <textarea
          id="pedido"
          name="pedido"
          className="campo"
          rows={2}
          maxLength={500}
          autoComplete="off"
          placeholder="Ex.: massa e vinho com minha namorada…"
          value={pedido}
          onChange={(evento) => setPedido(evento.target.value)}
        />
        <p className="nota" aria-live="polite">
          {enviado && "A busca chega na próxima versão."}
        </p>
        <button className="botao-principal" type="submit" disabled={!pedido.trim()}>
          Bora!
        </button>
      </form>

      <Baralho aoEscolher={escolherMomento} />
    </section>
  );
}

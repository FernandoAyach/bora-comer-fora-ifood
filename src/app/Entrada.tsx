import { useState, type FormEvent } from "react";
import { MOMENTOS } from "./momentos";

export function Entrada() {
  const [pedido, setPedido] = useState("");
  const [enviado, setEnviado] = useState(false);

  function enviar(evento: FormEvent) {
    evento.preventDefault();
    setEnviado(true);
  }

  return (
    <section className="entrada">
      <header className="entrada-topo">
        <p className="marca">
          <span className="marca-bora">bora</span>comerfora
        </p>
        <h1 className="titulo">qual é a vontade de hoje?</h1>
        <p className="subtitulo">Você diz o que está a fim de viver. A gente encontra onde.</p>
      </header>

      <form className="pedido" onSubmit={enviar}>
        <label className="rotulo" htmlFor="pedido">
          Sua vontade
        </label>
        <textarea
          id="pedido"
          className="campo"
          rows={4}
          maxLength={500}
          placeholder="Ex.: quero comer uma massa e tomar um vinho com minha namorada"
          value={pedido}
          onChange={(evento) => setPedido(evento.target.value)}
        />
        <button className="botao-principal" type="submit" disabled={!pedido.trim()}>
          Bora!
        </button>
        <p className="nota" aria-live="polite">
          {enviado && "A busca chega na próxima versão."}
        </p>
      </form>

      <h2 className="rotulo">Ou escolha um momento</h2>
      <ul className="momentos">
        {MOMENTOS.map((momento) => (
          <li key={momento.rotulo}>
            <button className="momento" type="button" onClick={() => setPedido(momento.pedido)}>
              <span aria-hidden="true">{momento.emoji}</span>
              {momento.rotulo}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

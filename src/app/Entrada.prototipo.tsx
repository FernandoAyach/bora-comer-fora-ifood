// PROTÓTIPO, descartável (branch prototipo/home-entrada). Três versões da home, trocadas por
// ?variant=A|B|C na própria rota /. Pergunta: no teste com usuário, a pessoa não viu que os
// momentos arrastavam para o lado e achou que o exemplo do campo já era uma sugestão pronta.
import { useEffect, useRef, type FormEvent } from "react";
import { TAMANHO_MAXIMO_PEDIDO } from "../shared/contrato";
import { MOMENTOS } from "./momentos";
import "./prototipo-entrada.css";
import { useVoz } from "./useVoz";

interface VarianteProps {
  pedido: string;
  aoMudarPedido: (pedido: string) => void;
  aoBuscar: (pedido: string) => void;
  situacao: { buscando: boolean; erro?: string };
}

const VARIANTES = {
  A: { nome: "Conversa", Componente: Conversa },
  B: { nome: "Campo explícito + grade", Componente: CarrosselComEspiada },
  C: { nome: "Grade sem arrasto", Componente: GradeSemArrasto },
} as const;
type Chave = keyof typeof VARIANTES;
const CHAVES = Object.keys(VARIANTES) as Chave[];

const varianteDaUrl = (): Chave => {
  const pedida = new URLSearchParams(location.search)
    .get("variant")
    ?.toUpperCase();
  return CHAVES.includes(pedida as Chave) ? (pedida as Chave) : "B";
};

export function EntradaEmPrototipo(props: VarianteProps) {
  const chave = varianteDaUrl();
  const { Componente } = VARIANTES[chave];
  return (
    <>
      <Componente {...props} />
      {import.meta.env.DEV && <SeletorDeVariante atual={chave} />}
    </>
  );
}

function irParaVariante(atual: Chave, passo: number) {
  const proxima =
    CHAVES[(CHAVES.indexOf(atual) + passo + CHAVES.length) % CHAVES.length]!;
  const url = new URL(location.href);
  url.searchParams.set("variant", proxima);
  location.replace(url);
}

function SeletorDeVariante({ atual }: { atual: Chave }) {
  useEffect(() => {
    const aoTeclar = (evento: KeyboardEvent) => {
      if (
        (evento.target as HTMLElement).closest(
          "input, textarea, [contenteditable]",
        )
      )
        return;
      if (evento.key === "ArrowLeft") irParaVariante(atual, -1);
      if (evento.key === "ArrowRight") irParaVariante(atual, 1);
    };
    addEventListener("keydown", aoTeclar);
    return () => removeEventListener("keydown", aoTeclar);
  }, [atual]);

  return (
    <div
      className="pt-seletor"
      role="toolbar"
      aria-label="Variantes do protótipo"
    >
      <button
        type="button"
        onClick={() => irParaVariante(atual, -1)}
        aria-label="Variante anterior"
      >
        ←
      </button>
      <span>
        {atual} · {VARIANTES[atual].nome}
      </span>
      <button
        type="button"
        onClick={() => irParaVariante(atual, 1)}
        aria-label="Próxima variante"
      >
        →
      </button>
    </div>
  );
}

const limitar = (texto: string) => texto.slice(0, TAMANHO_MAXIMO_PEDIDO);

/** O que as três variantes têm igual: enviar, microfone e a linha de situação. */
function usePedido({ pedido, aoMudarPedido, aoBuscar }: VarianteProps) {
  const voz = useVoz({
    aoTranscrever: (texto) => aoMudarPedido(limitar(texto)),
    aoTerminar: (texto) => aoBuscar(limitar(texto)),
  });
  const enviar = (evento: FormEvent) => {
    evento.preventDefault();
    aoBuscar(pedido);
  };
  return { voz, enviar };
}

function Microfone({
  voz,
  desligado,
}: {
  voz: ReturnType<typeof useVoz>;
  desligado: boolean;
}) {
  if (!voz.suportado) return null;
  return (
    <button
      type="button"
      className="microfone"
      aria-pressed={voz.ouvindo}
      aria-label={voz.ouvindo ? "Parar de ouvir" : "Falar a vontade"}
      disabled={desligado}
      onClick={voz.alternar}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3" fill="none" />
      </svg>
    </button>
  );
}

function Situacao({
  situacao,
  ouvindo,
}: {
  situacao: VarianteProps["situacao"];
  ouvindo: boolean;
}) {
  return (
    <p className="nota" role="status">
      {ouvindo && "Ouvindo… fale a sua vontade."}
      {situacao.buscando && "Procurando experiências…"}
      {situacao.erro && (
        <>
          {situacao.erro}{" "}
          <button type="submit" className="botao-texto">
            Tentar de novo
          </button>
        </>
      )}
    </p>
  );
}

/**
 * A: a home vira uma conversa. O app pergunta num balão, o campo é uma barra de mensagem presa
 * embaixo (o formato que todo mundo já sabe que é para digitar) e os momentos viram respostas
 * rápidas em fila, com a última cortada na borda para mostrar que tem mais.
 */
function Conversa(props: VarianteProps) {
  const { pedido, aoMudarPedido, situacao } = props;
  const { voz, enviar } = usePedido(props);
  const campo = useRef<HTMLTextAreaElement>(null);

  function escolher(pedidoDoMomento: string) {
    aoMudarPedido(pedidoDoMomento);
    campo.current?.focus();
  }

  return (
    <main className="app pa">
      <div className="pa-balao">
        <strong>Qual é a vontade de hoje?</strong>
        <span>
          Me conta do seu jeito: com quem vai, o que quer comer, quanto quer
          gastar.
        </span>
      </div>

      <h2 className="pa-titulo">Ou toque numa resposta pronta</h2>
      <ul className="pa-respostas">
        {MOMENTOS.map((momento) => (
          <li key={momento.rotulo}>
            <button
              type="button"
              className="pa-resposta"
              onClick={() => escolher(momento.pedido)}
            >
              <img src={momento.foto} alt="" width={480} height={600} />
              <span>{momento.rotulo}</span>
            </button>
          </li>
        ))}
      </ul>

      <form
        className="pa-barra"
        onSubmit={enviar}
        aria-busy={situacao.buscando}
      >
        <Situacao situacao={situacao} ouvindo={voz.ouvindo} />
        <div className="pa-linha">
          <label className="so-leitor" htmlFor="pedido">
            Sua vontade
          </label>
          <textarea
            ref={campo}
            id="pedido"
            className="pa-campo"
            rows={1}
            maxLength={TAMANHO_MAXIMO_PEDIDO}
            placeholder="Escreva sua vontade…"
            value={pedido}
            onChange={(evento) => aoMudarPedido(evento.target.value)}
          />
          <Microfone voz={voz} desligado={situacao.buscando} />
          <button
            className="pa-enviar"
            type="submit"
            aria-label="Bora!"
            disabled={!pedido.trim() || situacao.buscando}
          >
            ↑
          </button>
        </div>
      </form>
    </main>
  );
}

/**
 * B: a estrutura de hoje, consertada no detalhe. O campo diz o que fazer ("Toque aqui e escreva")
 * e o exemplo sai de dentro dele, marcado como exemplo. Os momentos ficam na grade 2×2 da C.
 */
function CarrosselComEspiada(props: VarianteProps) {
  const { pedido, aoMudarPedido, situacao } = props;
  const { voz, enviar } = usePedido(props);
  const formulario = useRef<HTMLFormElement>(null);

  function escolher(pedidoDoMomento: string) {
    aoMudarPedido(pedidoDoMomento);
    formulario.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <main className="app pb">
      <h1 className="titulo">qual é a vontade de hoje?</h1>

      <form
        ref={formulario}
        className="pb-pedido"
        onSubmit={enviar}
        aria-busy={situacao.buscando}
      >
        <label className="pb-rotulo" htmlFor="pedido">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4" fill="none" />
          </svg>
          Escreva com suas palavras
        </label>
        <textarea
          id="pedido"
          className="pb-campo"
          rows={2}
          maxLength={TAMANHO_MAXIMO_PEDIDO}
          placeholder="Toque aqui e escreva…"
          value={pedido}
          onChange={(evento) => aoMudarPedido(evento.target.value)}
        />
        <Situacao situacao={situacao} ouvindo={voz.ouvindo} />
        <div className="pb-acoes">
          <Microfone voz={voz} desligado={situacao.buscando} />
          <button
            className="botao-principal"
            type="submit"
            disabled={!pedido.trim() || situacao.buscando}
          >
            {situacao.buscando ? "Buscando…" : "Bora!"}
          </button>
        </div>
      </form>
      <p className="pb-exemplo">
        <span>exemplo</span> “massa e vinho com minha namorada, até R$ 120 por
        pessoa”
      </p>

      <h2 className="pc-titulo">Ou escolha um momento</h2>
      <ul className="pc-grade">
        {MOMENTOS.map((momento) => (
          <li key={momento.rotulo}>
            <button type="button" className="pc-momento" onClick={() => escolher(momento.pedido)}>
              <img src={momento.foto} alt="" width={480} height={600} />
              <span>{momento.rotulo}</span>
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

/**
 * C: sem gesto escondido. Os quatro momentos aparecem juntos numa grade 2×2. O campo não tem texto
 * cinza dentro: mostra um cursor piscando, como um campo já pronto para receber texto, e a
 * instrução fica fora dele.
 */
function GradeSemArrasto(props: VarianteProps) {
  const { pedido, aoMudarPedido, situacao } = props;
  const { voz, enviar } = usePedido(props);
  const campo = useRef<HTMLTextAreaElement>(null);

  function escolher(pedidoDoMomento: string) {
    aoMudarPedido(pedidoDoMomento);
    campo.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <main className="app pc">
      <h1 className="titulo">qual é a vontade de hoje?</h1>
      <p className="pc-instrucao">
        Conte com quem vai, o que quer comer e quanto quer gastar.
      </p>

      <form
        className="pc-pedido"
        onSubmit={enviar}
        aria-busy={situacao.buscando}
        onClick={(evento) =>
          evento.target === evento.currentTarget && campo.current?.focus()
        }
      >
        <label className="so-leitor" htmlFor="pedido">
          Sua vontade
        </label>
        <div className="pc-area">
          <textarea
            ref={campo}
            id="pedido"
            className="pc-campo"
            rows={3}
            maxLength={TAMANHO_MAXIMO_PEDIDO}
            value={pedido}
            onChange={(evento) => aoMudarPedido(evento.target.value)}
          />
          {!pedido && <span className="pc-cursor" aria-hidden="true" />}
        </div>
        <Situacao situacao={situacao} ouvindo={voz.ouvindo} />
        <div className="pc-acoes">
          <Microfone voz={voz} desligado={situacao.buscando} />
          <button
            className="botao-principal"
            type="submit"
            disabled={!pedido.trim() || situacao.buscando}
          >
            {situacao.buscando ? "Buscando…" : "Bora!"}
          </button>
        </div>
      </form>

      <h2 className="pc-titulo">Sem ideia? Comece por um destes</h2>
      <ul className="pc-grade">
        {MOMENTOS.map((momento) => (
          <li key={momento.rotulo}>
            <button
              type="button"
              className="pc-momento"
              onClick={() => escolher(momento.pedido)}
            >
              <img src={momento.foto} alt="" width={480} height={600} />
              <span>{momento.rotulo}</span>
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

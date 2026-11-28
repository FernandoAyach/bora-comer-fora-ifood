// PROTÓTIPO, descartável (branch prototipo/capa-convite). Três versões da abertura do convite,
// trocadas por ?variant=A|B|C na própria rota /c/:id. Não vai para a main.
import { useEffect, useRef } from "react";
import type { Convite, Experiencia } from "../shared/contrato";
import { DIAS_DA_SEMANA, descreverPlano, diaDaSemana } from "../shared/plano";
import { reais } from "./formatar";
import "./prototipo-convite.css";
import { Beneficio, TelaDaExperiencia } from "./TelaDaExperiencia";

interface VarianteProps {
  convite: Convite;
  aoAbrirComerFora: (experiencia: Experiencia) => void;
}

const VARIANTES = {
  A: { nome: "Direto ao convite", Componente: DiretoAoConvite },
  B: { nome: "Página de convite", Componente: PaginaDeConvite },
  C: { nome: "Capa com as fotos", Componente: CapaComFotos },
} as const;
type Chave = keyof typeof VARIANTES;
const CHAVES = Object.keys(VARIANTES) as Chave[];

const varianteDaUrl = (): Chave => {
  const pedida = new URLSearchParams(location.search).get("variant")?.toUpperCase();
  return CHAVES.includes(pedida as Chave) ? (pedida as Chave) : "A";
};

export function ConviteEmPrototipo(props: VarianteProps) {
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
  const proxima = CHAVES[(CHAVES.indexOf(atual) + passo + CHAVES.length) % CHAVES.length]!;
  const url = new URL(location.href);
  url.searchParams.set("variant", proxima);
  location.replace(url);
}

function SeletorDeVariante({ atual }: { atual: Chave }) {
  const ir = (passo: number) => irParaVariante(atual, passo);

  useEffect(() => {
    const aoTeclar = (evento: KeyboardEvent) => {
      if ((evento.target as HTMLElement).closest("input, textarea, [contenteditable]")) return;
      if (evento.key === "ArrowLeft") irParaVariante(atual, -1);
      if (evento.key === "ArrowRight") irParaVariante(atual, 1);
    };
    addEventListener("keydown", aoTeclar);
    return () => removeEventListener("keydown", aoTeclar);
  }, [atual]);

  return (
    <div className="pt-seletor" role="toolbar" aria-label="Variantes do protótipo">
      <button type="button" onClick={() => ir(-1)} aria-label="Variante anterior">
        ←
      </button>
      <span>
        {atual} · {VARIANTES[atual].nome}
      </span>
      <button type="button" onClick={() => ir(1)} aria-label="Próxima variante">
        →
      </button>
    </div>
  );
}

function BotaoComerFora({ experiencia, aoAbrirComerFora }: { experiencia: Experiencia; aoAbrirComerFora: VarianteProps["aoAbrirComerFora"] }) {
  return (
    <button type="button" className="acao" onClick={() => aoAbrirComerFora(experiencia)}>
      Comer Fora
    </button>
  );
}

function FimDoConvite() {
  return (
    <section className="tela tela-fim">
      <h2>Quer outro rolê?</h2>
      <a className="botao-principal" href="/">
        Contar a minha vontade
      </a>
    </section>
  );
}

/** A: sem capa. A primeira tela já é a primeira opção, e o plano fica numa faixa fixa. */
function DiretoAoConvite({ convite, aoAbrirComerFora }: VarianteProps) {
  const { plano, experiencias } = convite;
  return (
    <>
      <p className="pa-faixa">
        <strong>Te chamaram pra comer fora</strong>
        <span>{descreverPlano(plano)}</span>
      </p>
      <main className="feed" aria-label="Convite">
        {experiencias.map((experiencia, atual) => (
          <TelaDaExperiencia
            key={experiencia.id}
            experiencia={experiencia}
            posicao={{ atual, total: experiencias.length }}
            acoes={<BotaoComerFora experiencia={experiencia} aoAbrirComerFora={aoAbrirComerFora} />}
          />
        ))}
        <FimDoConvite />
      </main>
    </>
  );
}

/** B: sem feed. Uma página que rola: o plano como ingresso e as opções numa lista. */
function PaginaDeConvite({ convite, aoAbrirComerFora }: VarianteProps) {
  const { plano, experiencias } = convite;
  const [, mes, dia] = plano.data.split("-");
  return (
    <main className="app pb-pagina">
      <header className="pb-ingresso">
        <p className="pb-rotulo">Convite pra comer fora</p>
        <div className="pb-quando">
          <span className="pb-dia">{DIAS_DA_SEMANA[diaDaSemana(plano.data)]}</span>
          <span className="pb-data">
            {dia}/{mes}
          </span>
        </div>
        <dl className="pb-detalhes">
          <div>
            <dt>Horário</dt>
            <dd>{plano.horario}</dd>
          </div>
          <div>
            <dt>Pessoas</dt>
            <dd>{plano.pessoas}</dd>
          </div>
          <div>
            <dt>Opções</dt>
            <dd>{experiencias.length}</dd>
          </div>
        </dl>
        <p className="pb-texto">Veja as opções e combinem na conversa do grupo.</p>
      </header>

      <ol className="pb-opcoes">
        {experiencias.map((experiencia) => (
          <li key={experiencia.id} className="pb-opcao">
            <img src={experiencia.foto} alt="" />
            <div className="pb-opcao-info">
              <span className="selo">{experiencia.compatibilidade}</span>
              <h2>{experiencia.titulo}</h2>
              <p className="pb-lugar">
                {experiencia.nome} · {experiencia.bairro} · {reais(experiencia.precoPorPessoa)} por pessoa
              </p>
              <p>{experiencia.narrativa}</p>
              <Beneficio oferta={experiencia.oferta} />
              <BotaoComerFora experiencia={experiencia} aoAbrirComerFora={aoAbrirComerFora} />
            </div>
          </li>
        ))}
      </ol>

      <a className="botao-secundario" href="/">
        Contar a minha vontade
      </a>
    </main>
  );
}

/** C: a capa mostra as opções em mosaico, com o plano e um botão para entrar no feed. */
function CapaComFotos({ convite, aoAbrirComerFora }: VarianteProps) {
  const { plano, experiencias } = convite;
  const primeira = useRef<HTMLDivElement>(null);
  return (
    <main className="feed" aria-label="Convite">
      <section className="tela pc-capa">
        <div className={`pc-mosaico pc-mosaico-${experiencias.length}`} aria-hidden="true">
          {experiencias.map((experiencia) => (
            <img key={experiencia.id} src={experiencia.foto} alt="" />
          ))}
        </div>
        <div className="pc-painel">
          <p className="capa-rotulo">Convite</p>
          <h1 className="pc-titulo">Bora comer fora?</h1>
          <p className="pc-plano">{descreverPlano(plano)}</p>
          <ul className="pc-nomes">
            {experiencias.map((experiencia) => (
              <li key={experiencia.id}>
                {experiencia.nome} <span>· {experiencia.bairro}</span>
              </li>
            ))}
          </ul>
          <button type="button" className="botao-principal pc-entrar" onClick={() => primeira.current?.scrollIntoView({ behavior: "smooth" })}>
            Ver {experiencias.length === 1 ? "a opção" : `as ${experiencias.length} opções`}
          </button>
        </div>
      </section>
      {experiencias.map((experiencia, atual) => (
        <div key={experiencia.id} ref={atual === 0 ? primeira : undefined} className="tela">
          <TelaDaExperiencia
            experiencia={experiencia}
            posicao={{ atual, total: experiencias.length }}
            acoes={<BotaoComerFora experiencia={experiencia} aoAbrirComerFora={aoAbrirComerFora} />}
          />
        </div>
      ))}
      <FimDoConvite />
    </main>
  );
}

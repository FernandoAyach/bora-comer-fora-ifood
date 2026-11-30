// PROTÓTIPO, descartável (branch prototipo/feed-cta). Três versões do desconto no feed, trocadas por
// ?variant=A|B|C na home. No teste com usuário: "Garantir no iFood" soou como pedir delivery, o
// botão devia ficar junto do desconto e o compartilhar talvez só depois de abrir o desconto.
import { useEffect, type ReactNode } from "react";
import { CURTIDAS_PARA_CONVIDAR, type Experiencia } from "../shared/contrato";
import { reais } from "./formatar";
import "./prototipo-feed.css";

const VARIANTES = {
  A: "Botão dentro do cupom",
  B: "Cupom que abre",
  C: "Cupom + ícone de compartilhar",
  D: "Botão da A + compartilhar da B",
} as const;
type Chave = keyof typeof VARIANTES;
const CHAVES = Object.keys(VARIANTES) as Chave[];

export const varianteDoFeed = (): Chave => {
  const pedida = new URLSearchParams(location.search).get("variant")?.toUpperCase();
  return CHAVES.includes(pedida as Chave) ? (pedida as Chave) : "D";
};

function irParaVariante(atual: Chave, passo: number) {
  const proxima = CHAVES[(CHAVES.indexOf(atual) + passo + CHAVES.length) % CHAVES.length]!;
  const url = new URL(location.href);
  url.searchParams.set("variant", proxima);
  location.replace(url);
}

/** Trocar de variante recarrega a página e volta para a home: faça a busca de novo. */
export function SeletorDoFeed() {
  const atual = varianteDoFeed();
  useEffect(() => {
    const aoTeclar = (evento: KeyboardEvent) => {
      if ((evento.target as HTMLElement).closest("input, textarea, [contenteditable]")) return;
      if (evento.key === "ArrowLeft") irParaVariante(atual, -1);
      if (evento.key === "ArrowRight") irParaVariante(atual, 1);
    };
    addEventListener("keydown", aoTeclar);
    return () => removeEventListener("keydown", aoTeclar);
  }, [atual]);

  if (!import.meta.env.DEV) return null;
  return (
    <div className="pt-seletor" role="toolbar" aria-label="Variantes do protótipo">
      <button type="button" onClick={() => irParaVariante(atual, -1)} aria-label="Variante anterior">
        ←
      </button>
      <span>
        {atual} · {VARIANTES[atual]}
      </span>
      <button type="button" onClick={() => irParaVariante(atual, 1)} aria-label="Próxima variante">
        →
      </button>
    </div>
  );
}

interface AcoesProps {
  experiencia: Experiencia;
  separada: boolean;
  bloqueado: boolean;
  aoAbrirDesconto: () => void;
  aoSeparar: () => void;
}

export function AcoesEmPrototipo(props: AcoesProps) {
  const variante = varianteDoFeed();
  if (variante === "B") return <CupomQueAbre {...props} />;
  if (variante === "C") return <CupomComIcone {...props} />;
  if (variante === "D") return <BotaoSemCompartilhar {...props} />;
  return <BotaoDentroDoCupom {...props} />;
}

function Cupom({ experiencia, children }: { experiencia: Experiencia; children?: ReactNode }) {
  const { destaque, regras, valeNoHorario, economia } = experiencia.oferta;
  return (
    <>
      <span className="beneficio-rotulo">Desconto Comer Fora · no restaurante</span>
      <strong className="beneficio-destaque">{destaque}</strong>
      <span className="beneficio-regras">{regras}</span>
      {!valeNoHorario && <span className="beneficio-economia">Desconto não vale neste horário</span>}
      {economia && economia.mesa > 0 && (
        <span className="beneficio-economia">
          Você economiza {reais(economia.porPessoa)}
          {economia.grupo > 1 && ` · a mesa de ${economia.grupo}, ${reais(economia.mesa)}`}
        </span>
      )}
      {children}
    </>
  );
}

const classeDoCupom = (experiencia: Experiencia) => (experiencia.oferta.valeNoHorario ? "beneficio" : "beneficio beneficio-fora");

function TextoSeparar({ separada }: { separada: boolean }) {
  return separada ? "✓ Separado pra compartilhar" : "Compartilhar com alguém";
}

/** A: o botão mora dentro do cupom e fala do restaurante, não do app. O compartilhar segue embaixo. */
function BotaoDentroDoCupom({ experiencia, separada, bloqueado, aoAbrirDesconto, aoSeparar }: AcoesProps) {
  return (
    <div className="tela-acoes">
      <div className={`${classeDoCupom(experiencia)} fa-cupom`}>
        <Cupom experiencia={experiencia}>
          <button type="button" className="fa-usar" onClick={aoAbrirDesconto}>
            Usar no restaurante →
          </button>
        </Cupom>
      </div>
      <button type="button" className="acao-separar" aria-pressed={separada} disabled={bloqueado} onClick={aoSeparar}>
        <TextoSeparar separada={separada} />
      </button>
    </div>
  );
}

/** D, a escolhida: o botão da A dentro do cupom; o compartilhar só no "como usar", como na B. */
function BotaoSemCompartilhar({ experiencia, aoAbrirDesconto }: AcoesProps) {
  return (
    <div className="tela-acoes">
      <div className={`${classeDoCupom(experiencia)} fa-cupom`}>
        <Cupom experiencia={experiencia}>
          <button type="button" className="fa-usar" onClick={aoAbrirDesconto}>
            Usar no restaurante →
          </button>
        </Cupom>
      </div>
    </div>
  );
}

/** B: o cupom inteiro é o botão. O compartilhar só aparece depois, dentro do "como usar". */
function CupomQueAbre({ experiencia, aoAbrirDesconto }: AcoesProps) {
  return (
    <div className="tela-acoes">
      <button type="button" className={`${classeDoCupom(experiencia)} fb-cupom`} onClick={aoAbrirDesconto}>
        <Cupom experiencia={experiencia}>
          <span className="fb-ver">Ver como usar o desconto →</span>
        </Cupom>
      </button>
    </div>
  );
}

/** Vai dentro do modal "Como usar" na variante B. */
export function SepararNoModal({ separada, bloqueado, aoSeparar }: Pick<AcoesProps, "separada" | "bloqueado" | "aoSeparar">) {
  return (
    <div className="fb-modal-separar">
      <p>Vai com alguém? Separe este desconto e mande até {CURTIDAS_PARA_CONVIDAR.maximo} opções num convite.</p>
      <button type="button" className="botao-secundario" aria-pressed={separada} disabled={bloqueado} onClick={aoSeparar}>
        <TextoSeparar separada={separada} />
      </button>
    </div>
  );
}

/** C: cupom com a ação em destaque à direita, como um canhoto; o compartilhar vira um ícone ao lado. */
function CupomComIcone({ experiencia, separada, bloqueado, aoAbrirDesconto, aoSeparar }: AcoesProps) {
  return (
    <div className="fc-linha">
      <div className={`${classeDoCupom(experiencia)} fc-cupom`}>
        <div className="fc-corpo">
          <Cupom experiencia={experiencia} />
        </div>
        <button type="button" className="fc-pegar" onClick={aoAbrirDesconto}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4zM10 6v12" />
          </svg>
          Pegar desconto
        </button>
      </div>
      <button
        type="button"
        className="fc-compartilhar"
        aria-pressed={separada}
        aria-label={separada ? "Separado pra compartilhar" : "Compartilhar com alguém"}
        disabled={bloqueado}
        onClick={aoSeparar}
      >
        {separada ? (
          "✓"
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 3 10 14M21 3l-7 18-4-7-7-4z" />
          </svg>
        )}
      </button>
    </div>
  );
}

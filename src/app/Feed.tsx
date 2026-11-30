import { useState } from "react";
import type { Experiencia, Recomendacao } from "../shared/contrato";
import { DIAS_DA_SEMANA, diaDaSemana } from "../shared/plano";
import { BotaoDesconto, ComerFora } from "./ComerFora";
import { EntendiAssim } from "./EntendiAssim";
import { registrar } from "./eventos";
import { PlanoDoConvite } from "./PlanoDoConvite";
import { TelaDaExperiencia } from "./TelaDaExperiencia";

export interface MaisOpcoes {
  situacao: "pronto" | "buscando" | "acabou" | "erro";
  aoPedir: () => void;
}

interface FeedProps {
  recomendacao: Recomendacao;
  mais: MaisOpcoes;
  aoRecomecar: () => void;
}

export function Feed({ recomendacao, mais, aoRecomecar }: FeedProps) {
  const { entendimento, horarioSuposto, experiencias } = recomendacao;
  const [comerFora, setComerFora] = useState<Experiencia | null>(null);
  const [compartilhando, setCompartilhando] = useState<Experiencia | null>(null);

  function abrirComerFora(experiencia: Experiencia) {
    registrar("comer_fora_clicado");
    setComerFora(experiencia);
  }

  // Um lugar por convite, direto do "Como usar": pedido depois do segundo teste com usuário.
  function compartilhar(experiencia: Experiencia) {
    setComerFora(null);
    setCompartilhando(experiencia);
  }

  return (
    <>
      <EntendiAssim entendimento={entendimento} aoRecomecar={aoRecomecar} />
      <p className="horario-do-feed" role="status">
        {horarioSuposto ? `Sem horário: abertos ${horario(entendimento.dataHora)}` : `Abertos ${horario(entendimento.dataHora)}`}
        {horarioSuposto && (
          <button type="button" className="botao-texto" onClick={aoRecomecar}>
            · Mudar
          </button>
        )}
      </p>
      <main className="feed" aria-label={`${experiencias.length} experiências`}>
        {experiencias.map((experiencia, atual) => (
          <TelaDaExperiencia
            key={experiencia.id}
            experiencia={experiencia}
            posicao={{ atual, total: experiencias.length }}
            acao={<BotaoDesconto aoClicar={() => abrirComerFora(experiencia)} />}
          />
        ))}
        <TelaFinal mais={mais} vazio={experiencias.length === 0} aoRecomecar={aoRecomecar} />
      </main>

      {compartilhando && <PlanoDoConvite escolhidas={[compartilhando]} entendimento={entendimento} aoFechar={() => setCompartilhando(null)} />}
      {comerFora && (
        <ComerFora experiencia={comerFora} aoFechar={() => setComerFora(null)}>
          <button type="button" className="botao-principal compartilhar" onClick={() => compartilhar(comerFora)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21 3 10 14M21 3l-7 18-4-7-7-4z" />
            </svg>
            Compartilhar com alguém
          </button>
        </ComerFora>
      )}
    </>
  );
}

/** "agora", "hoje às 20:00" ou "sábado, 05/12 às 20:00". */
function horario(dataHora: string | null, hoje = new Date()): string {
  if (!dataHora) return "agora";
  const [data, hora] = dataHora.split("T") as [string, string];
  const dataDeHoje = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`;
  if (data === dataDeHoje) return `hoje às ${hora}`;
  const [, mes, dia] = data.split("-");
  return `${DIAS_DA_SEMANA[diaDaSemana(data)]}, ${dia}/${mes} às ${hora}`;
}

function TelaFinal({ mais, vazio, aoRecomecar }: { mais: MaisOpcoes; vazio: boolean; aoRecomecar: () => void }) {
  if (vazio) {
    return (
      <section className="tela tela-fim" aria-label="Fim do feed">
        <h2>Não achei um lugar aberto pra isso</h2>
        <p>Tenta outro horário, como “hoje à noite” ou “sábado”, ou conta a vontade de outro jeito.</p>
        <button type="button" className="botao-principal" onClick={aoRecomecar}>
          Mudar o pedido
        </button>
      </section>
    );
  }

  if (mais.situacao === "acabou") {
    return (
      <section className="tela tela-fim" aria-label="Fim do feed">
        <h2>Acabaram as opções abertas</h2>
        <p>Não tenho mais lugares para esse pedido. Que tal contar a vontade de outro jeito?</p>
        <button type="button" className="botao-principal" onClick={aoRecomecar}>
          Mudar o pedido
        </button>
      </section>
    );
  }

  const buscando = mais.situacao === "buscando";
  return (
    <section className="tela tela-fim" aria-label="Fim do feed">
      <h2>Nenhum te pegou?</h2>
      {mais.situacao === "erro" && (
        <p className="nota" role="status">
          Não consegui buscar mais agora. Tenta de novo.
        </p>
      )}
      <button type="button" className="botao-principal" disabled={buscando} onClick={mais.aoPedir}>
        {buscando ? "Buscando…" : "Mostrar mais 8"}
      </button>
      <button type="button" className="botao-texto" onClick={aoRecomecar}>
        Mudar o pedido
      </button>
    </section>
  );
}

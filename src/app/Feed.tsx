import { useState } from "react";
import { CURTIDAS_PARA_CONVIDAR, type Experiencia, type Recomendacao } from "../shared/contrato";
import { ComerFora } from "./ComerFora";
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
  const { entendimento, experiencias } = recomendacao;
  const [curtidas, setCurtidas] = useState<string[]>([]);
  const [comerFora, setComerFora] = useState<Experiencia | null>(null);
  const [planejando, setPlanejando] = useState(false);
  const lotado = curtidas.length >= CURTIDAS_PARA_CONVIDAR.maximo;

  function abrirComerFora(experiencia: Experiencia) {
    registrar("comer_fora_clicado");
    setComerFora(experiencia);
  }

  const alternarCurtida = (id: string) =>
    setCurtidas((atuais) => (atuais.includes(id) ? atuais.filter((curtida) => curtida !== id) : [...atuais, id].slice(0, CURTIDAS_PARA_CONVIDAR.maximo)));

  return (
    <>
      <EntendiAssim entendimento={entendimento} aoRecomecar={aoRecomecar} />
      <main className="feed" aria-label={`${experiencias.length} experiências`}>
        {experiencias.map((experiencia, atual) => {
          const curtida = curtidas.includes(experiencia.id);
          return (
            <TelaDaExperiencia
              key={experiencia.id}
              experiencia={experiencia}
              posicao={{ atual, total: experiencias.length }}
              acoes={
                <>
                  <BotaoCurtir curtida={curtida} bloqueado={lotado && !curtida} aoAlternar={() => alternarCurtida(experiencia.id)} />
                  <button type="button" className="acao" onClick={() => abrirComerFora(experiencia)}>
                    Comer Fora
                  </button>
                </>
              }
            />
          );
        })}
        <TelaFinal mais={mais} aoRecomecar={aoRecomecar} />
      </main>

      {curtidas.length >= CURTIDAS_PARA_CONVIDAR.minimo && (
        <button type="button" className="convidar" onClick={() => setPlanejando(true)}>
          Convidar para o rolê ({curtidas.length})
        </button>
      )}
      {planejando && (
        <PlanoDoConvite
          escolhidas={experiencias.filter((experiencia) => curtidas.includes(experiencia.id))}
          entendimento={entendimento}
          aoFechar={() => setPlanejando(false)}
        />
      )}
      {comerFora && <ComerFora experiencia={comerFora} aoFechar={() => setComerFora(null)} />}
    </>
  );
}

interface BotaoCurtirProps {
  curtida: boolean;
  bloqueado: boolean;
  aoAlternar: () => void;
}

function BotaoCurtir({ curtida, bloqueado, aoAlternar }: BotaoCurtirProps) {
  return (
    <button
      type="button"
      className="acao acao-curtir"
      aria-pressed={curtida}
      disabled={bloqueado}
      title={bloqueado ? `No máximo ${CURTIDAS_PARA_CONVIDAR.maximo} curtidas por convite` : undefined}
      onClick={aoAlternar}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
      </svg>
      Curtir
    </button>
  );
}

function TelaFinal({ mais, aoRecomecar }: { mais: MaisOpcoes; aoRecomecar: () => void }) {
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

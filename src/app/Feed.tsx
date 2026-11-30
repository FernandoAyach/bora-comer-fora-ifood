import { useState } from "react";
import { CURTIDAS_PARA_CONVIDAR, type Experiencia, type Recomendacao } from "../shared/contrato";
import { DIAS_DA_SEMANA, diaDaSemana } from "../shared/plano";
import { ComerFora } from "./ComerFora";
import { EntendiAssim } from "./EntendiAssim";
import { AcoesEmPrototipo, SeletorDoFeed, SepararNoModal, varianteDoFeed } from "./Feed.prototipo";
import { registrar } from "./eventos";
import { PlanoDoConvite } from "./PlanoDoConvite";
import { Separados } from "./Separados";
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
  const [curtidas, setCurtidas] = useState<string[]>([]);
  const [comerFora, setComerFora] = useState<Experiencia | null>(null);
  const [planejando, setPlanejando] = useState(false);
  const lotado = curtidas.length >= CURTIDAS_PARA_CONVIDAR.maximo;
  const escolhidas = experiencias.filter((experiencia) => curtidas.includes(experiencia.id));

  function abrirComerFora(experiencia: Experiencia) {
    registrar("comer_fora_clicado");
    setComerFora(experiencia);
  }

  const alternarCurtida = (id: string) =>
    setCurtidas((atuais) => (atuais.includes(id) ? atuais.filter((curtida) => curtida !== id) : [...atuais, id].slice(0, CURTIDAS_PARA_CONVIDAR.maximo)));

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
        {experiencias.map((experiencia, atual) => {
          const curtida = curtidas.includes(experiencia.id);
          return (
            <TelaDaExperiencia
              key={experiencia.id}
              experiencia={experiencia}
              posicao={{ atual, total: experiencias.length }}
              beneficio={null}
              acoes={
                // PROTÓTIPO: as variantes do desconto vivem em Feed.prototipo.tsx.
                <AcoesEmPrototipo
                  experiencia={experiencia}
                  separada={curtida}
                  bloqueado={lotado && !curtida}
                  aoAbrirDesconto={() => abrirComerFora(experiencia)}
                  aoSeparar={() => alternarCurtida(experiencia.id)}
                />
              }
            />
          );
        })}
        <TelaFinal mais={mais} vazio={experiencias.length === 0} aoRecomecar={aoRecomecar} />
      </main>

      <Separados escolhidas={escolhidas} aoTirar={alternarCurtida} aoCompartilhar={() => setPlanejando(true)} />
      {planejando && (
        <PlanoDoConvite
          escolhidas={escolhidas}
          entendimento={entendimento}
          aoFechar={() => setPlanejando(false)}
        />
      )}
      {comerFora && (
        <ComerFora experiencia={comerFora} aoFechar={() => setComerFora(null)}>
          {["B", "D"].includes(varianteDoFeed()) && (
            <SepararNoModal
              separada={curtidas.includes(comerFora.id)}
              bloqueado={lotado && !curtidas.includes(comerFora.id)}
              aoSeparar={() => alternarCurtida(comerFora.id)}
            />
          )}
        </ComerFora>
      )}
      <SeletorDoFeed />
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

import { useEffect, useState } from "react";
import type { Convite, Experiencia } from "../shared/contrato";
import { descreverPlano } from "../shared/plano";
import { FalhaNaBusca, lerConvite } from "./api";
import { ComerFora } from "./ComerFora";
import { criouOConvite, registrar } from "./eventos";
import { TelaDaExperiencia } from "./TelaDaExperiencia";

type Estado = { fase: "carregando" | "inexistente" | "erro" } | { fase: "pronto"; convite: Convite };

export function ConviteAberto({ id }: { id: string }) {
  const [estado, setEstado] = useState<Estado>({ fase: "carregando" });
  const [comerFora, setComerFora] = useState<Experiencia | null>(null);

  useEffect(() => {
    lerConvite(id)
      .then((convite) => {
        setEstado({ fase: "pronto", convite });
        registrar("convite_aberto", { convite: id, criador: criouOConvite(id) });
      })
      .catch((falha) => setEstado({ fase: falha instanceof FalhaNaBusca && falha.codigo === "convite_inexistente" ? "inexistente" : "erro" }));
  }, [id]);

  if (estado.fase !== "pronto") return <AvisoDoConvite fase={estado.fase} />;

  const { plano, experiencias } = estado.convite;
  return (
    <>
      <main className="feed" aria-label="Convite">
        <section className="tela tela-capa">
          <p className="capa-rotulo">Convite</p>
          <h1 className="capa-titulo">Bora comer fora?</h1>
          <p className="capa-plano">{descreverPlano(plano)}</p>
          <p className="capa-texto">
            {experiencias.length === 1
              ? "Uma opção para conferir. Role para ver e combinem na conversa."
              : `${experiencias.length} opções para escolher juntos. Role para ver e combinem na conversa do grupo.`}
          </p>
        </section>
        {experiencias.map((experiencia, atual) => (
          <TelaDaExperiencia
            key={experiencia.id}
            experiencia={experiencia}
            posicao={{ atual, total: experiencias.length }}
            acoes={
              <button type="button" className="acao" onClick={() => {
                  registrar("comer_fora_clicado", { convite: id, criador: criouOConvite(id) });
                  setComerFora(experiencia);
                }}>
                Comer Fora
              </button>
            }
          />
        ))}
        <section className="tela tela-fim">
          <h2>Quer outro rolê?</h2>
          <a className="botao-principal" href="/">
            Contar a minha vontade
          </a>
        </section>
      </main>
      {comerFora && <ComerFora experiencia={comerFora} aoFechar={() => setComerFora(null)} />}
    </>
  );
}

const AVISOS = {
  carregando: { titulo: "Abrindo o convite…", texto: "" },
  inexistente: { titulo: "Convite não encontrado", texto: "Ele expirou ou o link está errado. Convites valem por 30 dias." },
  erro: { titulo: "Não consegui abrir o convite", texto: "Tenta de novo daqui a pouco." },
};

function AvisoDoConvite({ fase }: { fase: keyof typeof AVISOS }) {
  const { titulo, texto } = AVISOS[fase];
  return (
    <main className="app aviso-convite" aria-busy={fase === "carregando"}>
      <h1 className="titulo">{titulo}</h1>
      {texto && <p>{texto}</p>}
      {fase !== "carregando" && (
        <a className="botao-principal" href="/">
          Contar a minha vontade
        </a>
      )}
    </main>
  );
}

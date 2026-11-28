import { useEffect, useState } from "react";
import type { Convite, Experiencia } from "../shared/contrato";
import { FalhaNaBusca, lerConvite } from "./api";
import { ComerFora } from "./ComerFora";
import { ConviteEmPrototipo } from "./ConviteAberto.prototipo";
import { criouOConvite, registrar } from "./eventos";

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

  // PROTÓTIPO: as variantes da abertura vivem em ConviteAberto.prototipo.tsx.
  return (
    <>
      <ConviteEmPrototipo
        convite={estado.convite}
        aoAbrirComerFora={(experiencia) => {
          registrar("comer_fora_clicado", { convite: id, criador: criouOConvite(id) });
          setComerFora(experiencia);
        }}
      />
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

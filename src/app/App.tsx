import { useState } from "react";
import type { Recomendacao } from "../shared/contrato";
import type { Coordenadas } from "../shared/lugar";
import { FalhaNaBusca, buscarRecomendacao } from "./api";
import { ConviteAberto } from "./ConviteAberto";
import { EntradaEmPrototipo } from "./Entrada.prototipo";
import { registrar } from "./eventos";
import { Feed, type MaisOpcoes } from "./Feed";
import { descobrirOrigem } from "./origem";
import { PaginaDeMetricas } from "./PaginaDeMetricas";

type Estado =
  | { fase: "pedido"; erro?: string }
  | { fase: "buscando" }
  | { fase: "feed"; recomendacao: Recomendacao; origem?: Coordenadas; mais: MaisOpcoes["situacao"] };

const MENSAGEM_LIMITE = "Muitas buscas seguidas, tenta de novo em um minuto.";
const MENSAGEM_FALHA = "Não consegui entender agora.";

const ID_DO_CONVITE = /^\/c\/([\w-]+)$/.exec(location.pathname)?.[1];

export function App() {
  if (ID_DO_CONVITE) return <ConviteAberto id={ID_DO_CONVITE} />;
  if (location.pathname === "/metricas") return <PaginaDeMetricas />;
  return <Descobrir />;
}

function Descobrir() {
  const [pedido, setPedido] = useState("");
  const [estado, setEstado] = useState<Estado>({ fase: "pedido" });

  async function buscar(texto: string) {
    setEstado({ fase: "buscando" });
    try {
      const origem = await descobrirOrigem();
      setEstado({ fase: "feed", recomendacao: await buscarRecomendacao({ pedido: texto, origem }), origem, mais: "pronto" });
      registrar("feed_exibido");
    } catch (falha) {
      const limite = falha instanceof FalhaNaBusca && falha.codigo === "limite";
      setEstado({ fase: "pedido", erro: limite ? MENSAGEM_LIMITE : MENSAGEM_FALHA });
    }
  }

  if (estado.fase === "feed") {
    const { recomendacao, origem } = estado;

    // Mantém o pedido e o "Resumo do pedido" e só acrescenta telas ao feed.
    const mostrarMais = async () => {
      setEstado({ ...estado, mais: "buscando" });
      const vistos = recomendacao.experiencias.map((experiencia) => experiencia.id);
      try {
        const { experiencias } = await buscarRecomendacao({ pedido, origem, vistos });
        const todas = [...recomendacao.experiencias, ...experiencias];
        setEstado({ ...estado, recomendacao: { ...recomendacao, experiencias: todas }, mais: experiencias.length ? "pronto" : "acabou" });
      } catch {
        setEstado({ ...estado, mais: "erro" });
      }
    };

    return <Feed recomendacao={recomendacao} mais={{ situacao: estado.mais, aoPedir: mostrarMais }} aoRecomecar={() => setEstado({ fase: "pedido" })} />;
  }

  return (
    // PROTÓTIPO: as variantes da home vivem em Entrada.prototipo.tsx, cada uma com o seu <main>.
    <>
      <EntradaEmPrototipo
        pedido={pedido}
        aoMudarPedido={setPedido}
        aoBuscar={buscar}
        situacao={{ buscando: estado.fase === "buscando", erro: estado.fase === "pedido" ? estado.erro : undefined }}
      />
    </>
  );
}

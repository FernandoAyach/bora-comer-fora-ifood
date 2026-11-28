import { useState } from "react";
import type { Recomendacao } from "../shared/contrato";
import { FalhaNaBusca, buscarRecomendacao } from "./api";
import { Entrada } from "./Entrada";
import { Feed } from "./Feed";
import { descobrirOrigem } from "./origem";

type Estado =
  | { fase: "pedido"; erro?: string }
  | { fase: "buscando" }
  | { fase: "feed"; recomendacao: Recomendacao };

const MENSAGEM_LIMITE = "Muitas buscas seguidas, tenta de novo em um minuto.";
const MENSAGEM_FALHA = "Não consegui entender agora.";

export function App() {
  const [pedido, setPedido] = useState("");
  const [estado, setEstado] = useState<Estado>({ fase: "pedido" });

  async function buscar(texto: string) {
    setEstado({ fase: "buscando" });
    try {
      setEstado({ fase: "feed", recomendacao: await buscarRecomendacao(texto, await descobrirOrigem()) });
    } catch (falha) {
      const limite = falha instanceof FalhaNaBusca && falha.codigo === "limite";
      setEstado({ fase: "pedido", erro: limite ? MENSAGEM_LIMITE : MENSAGEM_FALHA });
    }
  }

  if (estado.fase === "feed") {
    return <Feed recomendacao={estado.recomendacao} aoRecomecar={() => setEstado({ fase: "pedido" })} />;
  }

  return (
    <main className="app">
      <Entrada
        pedido={pedido}
        aoMudarPedido={setPedido}
        aoBuscar={buscar}
        situacao={{ buscando: estado.fase === "buscando", erro: estado.fase === "pedido" ? estado.erro : undefined }}
      />
    </main>
  );
}

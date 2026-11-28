import { useState } from "react";
import type { Recomendacao } from "../shared/contrato";
import { FalhaNaBusca, buscarRecomendacao } from "./api";
import { Entrada } from "./Entrada";
import { Feed } from "./Feed";
import { bairroSalvo, descobrirOrigem, salvarBairro } from "./origem";
import { SeletorDeBairro } from "./SeletorDeBairro";

type Estado =
  | { fase: "pedido"; erro?: string }
  | { fase: "buscando" }
  | { fase: "feed"; recomendacao: Recomendacao };

const MENSAGEM_LIMITE = "Muitas buscas seguidas, tenta de novo em um minuto.";
const MENSAGEM_FALHA = "Não consegui entender agora.";
const MENSAGEM_SEM_LOCALIZACAO = "Não achei você em Campo Grande. Escolha de qual bairro você sai.";

export function App() {
  const [pedido, setPedido] = useState("");
  const [estado, setEstado] = useState<Estado>({ fase: "pedido" });
  const [bairro, setBairro] = useState(bairroSalvo);
  const [semLocalizacao, setSemLocalizacao] = useState(false);

  function mudarBairro(nome: string | null) {
    salvarBairro(nome);
    setBairro(nome);
  }

  async function buscar(texto: string) {
    setEstado({ fase: "buscando" });
    const origem = await descobrirOrigem(bairro);
    if (!origem) {
      setSemLocalizacao(true);
      setEstado({ fase: "pedido", erro: MENSAGEM_SEM_LOCALIZACAO });
      return;
    }

    try {
      setEstado({ fase: "feed", recomendacao: await buscarRecomendacao(texto, origem) });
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
      >
        {(bairro || semLocalizacao) && <SeletorDeBairro bairro={bairro} aoMudar={mudarBairro} />}
      </Entrada>
    </main>
  );
}

// PROTÓTIPO: no celular as três variantes usam a Entrada e as telas atuais; só o FAB muda.
import type { Recomendacao } from "../../shared/contrato";
import { Entrada } from "../Entrada";
import { TelaDaExperiencia } from "../Feed";
import { EntendiFab } from "./EntendiFab";
import type { PropsDaVariante } from "./Prototipo";

export function EntradaCelular({ pedido, aoMudarPedido, aoBuscar }: PropsDaVariante) {
  return (
    <main className="app">
      <Entrada pedido={pedido} aoMudarPedido={aoMudarPedido} aoBuscar={aoBuscar} situacao={{ buscando: false }} />
    </main>
  );
}

interface FeedCelularProps {
  recomendacao: Recomendacao;
  modo: "balao" | "gaveta" | "folha";
  aoRecomecar: () => void;
}

export function FeedCelular({ recomendacao, modo, aoRecomecar }: FeedCelularProps) {
  return (
    <>
      <EntendiFab entendimento={recomendacao.entendimento} modo={modo} aoRecomecar={aoRecomecar} />
      <main className="feed">
        {recomendacao.experiencias.map((experiencia, posicao) => (
          <TelaDaExperiencia key={experiencia.id} experiencia={experiencia} prioritaria={posicao === 0} />
        ))}
      </main>
    </>
  );
}

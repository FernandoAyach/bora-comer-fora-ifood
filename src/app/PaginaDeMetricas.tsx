import { useEffect, useState } from "react";
import type { Metricas } from "../shared/contrato";
import { lerMetricas } from "./api";

const porcentagem = (taxa: number | null) => (taxa === null ? "—" : taxa.toLocaleString("pt-BR", { style: "percent", maximumFractionDigits: 0 }));

export function PaginaDeMetricas() {
  const [metricas, setMetricas] = useState<Metricas | null>(null);
  const [falhou, setFalhou] = useState(false);

  useEffect(() => {
    lerMetricas()
      .then(setMetricas)
      .catch(() => setFalhou(true));
  }, []);

  return (
    <main className="app pagina-metricas" aria-busy={!metricas && !falhou}>
      <h1 className="titulo">Métricas</h1>
      {falhou && <p className="nota">Não consegui carregar as métricas.</p>}
      {metricas && (
        <dl className="metricas">
          <Metrica
            nome="Taxa de compartilhamento"
            valor={porcentagem(metricas.compartilhamento.taxa)}
            detalhe={`${metricas.compartilhamento.sessoesQueCompartilharam} de ${metricas.compartilhamento.sessoesComFeed} sessões que receberam um feed compartilharam um convite`}
          />
          <Metrica
            nome="Conversão do link compartilhado"
            valor={porcentagem(metricas.conversao.taxa)}
            detalhe={`${metricas.conversao.convidadosQueSeguiram} de ${metricas.conversao.convidadosQueAbriram} convidados que abriram um convite seguiram para o Comer Fora`}
          />
          <Metrica
            nome="Aberturas do Comer Fora"
            valor={porcentagem(metricas.comerFora.taxa)}
            detalhe={`${metricas.comerFora.sessoesQueAbriram} de ${metricas.compartilhamento.sessoesComFeed} sessões que receberam um feed abriram o Comer Fora · ${metricas.comerFora.total} aberturas (${metricas.comerFora.doFeed} do feed, ${metricas.comerFora.doConvite} de convites)`}
          />
          <Metrica
            nome="Amigos por convite (K)"
            valor={metricas.amigosPorConvite === null ? "—" : metricas.amigosPorConvite.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}
            detalhe={`${metricas.conversao.convidadosQueAbriram} convidados abriram os convites de ${metricas.compartilhamento.sessoesQueCompartilharam} sessões que compartilharam`}
          />
        </dl>
      )}
      <p className="metricas-nota">Contagens anônimas, sem IP nem texto do pedido. Os testes no link de desenvolvimento também contam.</p>
    </main>
  );
}

function Metrica({ nome, valor, detalhe }: { nome: string; valor: string; detalhe: string }) {
  return (
    <div className="metrica">
      <dt>{nome}</dt>
      <dd className="metrica-valor">{valor}</dd>
      <dd className="metrica-detalhe">{detalhe}</dd>
    </div>
  );
}

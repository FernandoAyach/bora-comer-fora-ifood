import { useState, type FormEvent } from "react";
import type { Entendimento, Experiencia, Plano } from "../shared/contrato";
import { descreverPlano, tamanhoDoGrupo } from "../shared/plano";
import { criarConvite } from "./api";
import { lembrarConviteCriado, registrar } from "./eventos";
import { Modal } from "./Modal";

const MEIA_HORA = 30;
const ULTIMO_HORARIO = 23 * 60 + 30;

const doisDigitos = (numero: number) => String(numero).padStart(2, "0");

/** O "quando" do pedido; sem ele, hoje na próxima meia hora. O grupo vem do pedido ou da companhia. */
export function planoSugerido(entendimento: Entendimento, agora = new Date()): Plano {
  const minutos = Math.min(Math.ceil((agora.getHours() * 60 + agora.getMinutes() + 1) / MEIA_HORA) * MEIA_HORA, ULTIMO_HORARIO);
  const [data, horario] = entendimento.dataHora?.split("T") ?? [
    agora.toLocaleDateString("sv-SE"),
    `${doisDigitos(Math.floor(minutos / 60))}:${doisDigitos(minutos % 60)}`,
  ];
  return { data: data!, horario: horario!, pessoas: tamanhoDoGrupo(entendimento) };
}

const textosDoLlm = ({ id, titulo, narrativa, porQueCombina, compatibilidade }: Experiencia) => ({ id, titulo, narrativa, porQueCombina, compatibilidade });

type Situacao = { fase: "editando" | "criando" | "erro" } | { fase: "pronto"; id: string };

interface PlanoDoConviteProps {
  escolhidas: Experiencia[];
  entendimento: Entendimento;
  aoFechar: () => void;
}

export function PlanoDoConvite({ escolhidas, entendimento, aoFechar }: PlanoDoConviteProps) {
  const [plano, setPlano] = useState(() => planoSugerido(entendimento));
  const [situacao, setSituacao] = useState<Situacao>({ fase: "editando" });
  const mudar = (campo: Partial<Plano>) => setPlano((atual) => ({ ...atual, ...campo }));

  async function criar(evento: FormEvent) {
    evento.preventDefault();
    setSituacao({ fase: "criando" });
    try {
      const { id } = await criarConvite({ plano, opcoes: escolhidas.map(textosDoLlm) });
      lembrarConviteCriado(id);
      setSituacao({ fase: "pronto", id });
    } catch {
      setSituacao({ fase: "erro" });
    }
  }

  if (situacao.fase === "pronto") {
    return (
      <Modal titulo="Convite pronto" aoFechar={aoFechar}>
        <EnviarConvite id={situacao.id} plano={plano} />
      </Modal>
    );
  }

  return (
    <Modal titulo="Plano do rolê" aoFechar={aoFechar}>
      <form className="plano" onSubmit={criar}>
        <ul className="plano-opcoes" aria-label="Opções do convite">
          {escolhidas.map(({ id, nome, bairro }) => (
            <li key={id}>
              {nome} · {bairro}
            </li>
          ))}
        </ul>
        <label>
          Quando
          <input type="date" required value={plano.data} onChange={(evento) => mudar({ data: evento.target.value })} />
        </label>
        <label>
          Que horas
          <input type="time" required value={plano.horario} onChange={(evento) => mudar({ horario: evento.target.value })} />
        </label>
        <label>
          Quantas pessoas
          <input type="number" required min={1} max={50} value={plano.pessoas} onChange={(evento) => mudar({ pessoas: Number(evento.target.value) })} />
        </label>
        {situacao.fase === "erro" && (
          <p className="nota" role="status">
            Não consegui criar o convite. Tenta de novo.
          </p>
        )}
        <button type="submit" className="botao-principal" disabled={situacao.fase === "criando"}>
          {situacao.fase === "criando" ? "Criando…" : "Criar convite"}
        </button>
      </form>
    </Modal>
  );
}

function EnviarConvite({ id, plano }: { id: string; plano: Plano }) {
  const [copiado, setCopiado] = useState(false);
  const link = `${location.origin}/c/${id}`;
  const texto = `Bora comer fora? ${descreverPlano(plano)}. Vê as opções e decide comigo:`;
  const compartilhou = () => registrar("convite_compartilhado", { convite: id });

  async function compartilhar() {
    await navigator.share({ title: "Bora comer fora?", text: texto, url: link });
    compartilhou();
  }

  async function copiar() {
    await navigator.clipboard.writeText(link);
    compartilhou();
    setCopiado(true);
  }

  return (
    <div className="enviar">
      <p className="enviar-texto">Manda para o grupo. Quem abrir vê o plano e as opções, sem login.</p>
      <output className="enviar-link">{link}</output>
      {"share" in navigator ? (
        <button type="button" className="botao-principal" onClick={() => compartilhar().catch(() => {})}>
          Enviar convite
        </button>
      ) : (
        <a className="botao-principal" href={`https://wa.me/?text=${encodeURIComponent(`${texto} ${link}`)}`} target="_blank" rel="noopener noreferrer" onClick={compartilhou}>
          Mandar no WhatsApp
        </a>
      )}
      <button type="button" className="botao-secundario" onClick={copiar}>
        {copiado ? "Link copiado" : "Copiar link"}
      </button>
    </div>
  );
}

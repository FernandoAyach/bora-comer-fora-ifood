import { useState } from "react";
import { CURTIDAS_PARA_CONVIDAR, type Experiencia } from "../shared/contrato";
import { Modal } from "./Modal";

const beneficios = (quantos: number) => (quantos === 1 ? "1 benefício" : `${quantos} benefícios`);

interface SeparadosProps {
  escolhidas: Experiencia[];
  aoTirar: (id: string) => void;
  aoCompartilhar: () => void;
}

/** Barra dos lugares separados: avisa que cabem mais e abre uma revisão onde dá para tirar antes de compartilhar. */
export function Separados({ escolhidas, aoTirar, aoCompartilhar }: SeparadosProps) {
  const [revisando, setRevisando] = useState(false);
  if (!escolhidas.length) return null;
  const faltam = CURTIDAS_PARA_CONVIDAR.maximo - escolhidas.length;

  return (
    <>
      {faltam > 0 && (
        <p className="separados-aviso" role="status" key={escolhidas.length}>
          ✓ Separado! Dá pra separar mais {faltam}.
        </p>
      )}
      <button type="button" className="convidar" onClick={() => setRevisando(true)}>
        <span className="convidar-fotos" aria-hidden="true">
          {escolhidas.map(({ id, foto }) => (
            <img key={id} src={foto} alt="" />
          ))}
        </span>
        Ver {escolhidas.length === 1 ? "o separado" : `os ${escolhidas.length} separados`} →
      </button>

      {revisando && (
        <Modal titulo="Pra compartilhar" aoFechar={() => setRevisando(false)}>
          <ul className="separados">
            {escolhidas.map(({ id, foto, nome, bairro }) => (
              <li key={id}>
                <img src={foto} alt="" />
                <span>
                  <strong>{nome}</strong> {bairro}
                </span>
                <button type="button" aria-label={`Tirar ${nome}`} onClick={() => aoTirar(id)}>
                  Tirar
                </button>
              </li>
            ))}
            {Array.from({ length: faltam }, (_, vaga) => (
              <li key={`vaga-${vaga}`} className="separados-vaga">
                <button type="button" onClick={() => setRevisando(false)}>
                  + Separar mais um lugar
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="botao-principal"
            onClick={() => {
              setRevisando(false);
              aoCompartilhar();
            }}
          >
            Compartilhar {beneficios(escolhidas.length)}
          </button>
        </Modal>
      )}
    </>
  );
}

import { BAIRROS } from "../shared/lugar";

interface SeletorDeBairroProps {
  bairro: string | null;
  aoMudar: (bairro: string | null) => void;
}

export function SeletorDeBairro({ bairro, aoMudar }: SeletorDeBairroProps) {
  return (
    <label className="seletor-bairro">
      Saindo de
      <select value={bairro ?? ""} onChange={(evento) => aoMudar(evento.target.value || null)}>
        <option value="">minha localização</option>
        {BAIRROS.map(({ nome }) => (
          <option key={nome}>{nome}</option>
        ))}
      </select>
    </label>
  );
}

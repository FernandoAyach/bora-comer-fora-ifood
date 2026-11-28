import { useRef, useState } from "react";

// O lib.dom do TypeScript não declara o construtor do reconhecimento de fala.
interface Reconhecedor {
  lang: string;
  interimResults: boolean;
  onresult: ((evento: SpeechRecognitionEvent) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
}

const { SpeechRecognition, webkitSpeechRecognition } = window as unknown as Record<string, (new () => Reconhecedor) | undefined>;
const Reconhecimento = SpeechRecognition ?? webkitSpeechRecognition;

interface Ouvintes {
  aoTranscrever: (texto: string) => void;
  aoTerminar: (texto: string) => void;
}

/** Web Speech API em pt-BR. suportado é false nos navegadores sem ela, e o botão some. */
export function useVoz({ aoTranscrever, aoTerminar }: Ouvintes) {
  const [ouvindo, setOuvindo] = useState(false);
  const atual = useRef<Reconhecedor | null>(null);

  function alternar() {
    if (atual.current) return atual.current.stop();
    if (!Reconhecimento) return;

    const reconhecedor = new Reconhecimento();
    let texto = "";
    reconhecedor.lang = "pt-BR";
    reconhecedor.interimResults = true;
    reconhecedor.onresult = ({ results }) => {
      texto = Array.from(results, (resultado) => resultado[0]!.transcript).join("");
      aoTranscrever(texto);
    };
    reconhecedor.onend = () => {
      atual.current = null;
      setOuvindo(false);
      if (texto.trim()) aoTerminar(texto.trim());
    };

    atual.current = reconhecedor;
    reconhecedor.start();
    setOuvindo(true);
  }

  return { suportado: Boolean(Reconhecimento), ouvindo, alternar };
}

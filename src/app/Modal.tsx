import { useEffect, useId, useRef, type ReactNode } from "react";

interface ModalProps {
  titulo: string;
  aoFechar: () => void;
  children: ReactNode;
}

/** Gaveta pela direita, aberta enquanto estiver montada. Fecha pelo ×, pelo Esc e pelo fundo. */
export function Modal({ titulo, aoFechar, children }: ModalProps) {
  const gaveta = useRef<HTMLDialogElement>(null);
  const idDoTitulo = useId();
  const fechar = () => gaveta.current?.close();

  useEffect(() => gaveta.current?.showModal(), []);

  return (
    <dialog ref={gaveta} className="gaveta" aria-labelledby={idDoTitulo} onClose={aoFechar} onClick={(evento) => evento.target === gaveta.current && fechar()}>
      <header className="gaveta-topo">
        <h2 id={idDoTitulo}>{titulo}</h2>
        <button type="button" className="gaveta-fechar" onClick={fechar} aria-label="Fechar">
          ×
        </button>
      </header>
      {children}
    </dialog>
  );
}

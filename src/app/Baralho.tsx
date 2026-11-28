import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform, type AnimationPlaybackControls, type PanInfo } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { MOMENTOS, momentoNa, type Momento } from "./momentos";

const LIMITE_ARRASTO = 100;
const CARTAS_ATRAS = [2, 1];

interface BaralhoProps {
  aoEscolher: (pedido: string) => void;
}

export function Baralho({ aoEscolher }: BaralhoProps) {
  const [posicao, setPosicao] = useState(0);
  const [direcao, setDirecao] = useState(1);
  const atual = momentoNa(posicao);

  function trocar(sentido: number) {
    setDirecao(sentido);
    setPosicao((anterior) => anterior + 1);
  }

  return (
    <section className="baralho" aria-labelledby="baralho-titulo">
      <header className="baralho-topo">
        <h2 id="baralho-titulo" className="baralho-titulo">
          Ou escolha um momento
        </h2>
        <span className="baralho-contador">
          {(((posicao % MOMENTOS.length) + MOMENTOS.length) % MOMENTOS.length) + 1}/{MOMENTOS.length}
        </span>
      </header>
      <p id="baralho-dica" className="so-leitor">
        Toque para escolher. Arraste para o lado ou use as setas para ver outro momento.
      </p>

      <div className="baralho-mesa">
        {CARTAS_ATRAS.map((profundidade) => (
          <motion.div
            key={posicao + profundidade}
            className="carta"
            aria-hidden="true"
            initial={false}
            animate={{ scale: 1 - profundidade * 0.05, y: profundidade * 16 }}
          >
            <img src={momentoNa(posicao + profundidade).foto} alt="" width={480} height={600} />
          </motion.div>
        ))}
        <AnimatePresence custom={direcao} initial={false}>
          <CartaDoTopo key={posicao} momento={atual} convidarArrasto={posicao === 0} aoTrocar={trocar} aoEscolher={aoEscolher} />
        </AnimatePresence>
      </div>
    </section>
  );
}

interface CartaDoTopoProps {
  momento: Momento;
  convidarArrasto: boolean;
  aoTrocar: (sentido: number) => void;
  aoEscolher: (pedido: string) => void;
}

function CartaDoTopo({ momento, convidarArrasto, aoTrocar, aoEscolher }: CartaDoTopoProps) {
  const x = useMotionValue(0);
  const rotacao = useTransform(x, [-220, 220], [-14, 14]);
  const reduzirMovimento = useReducedMotion();
  const arrastando = useRef(false);
  const aceno = useRef<AnimationPlaybackControls | null>(null);

  useEffect(() => {
    if (!convidarArrasto || reduzirMovimento) return;
    aceno.current = animate(x, [0, -26, 18, -6, 0], { duration: 1.1, delay: 0.9, repeat: 2, repeatDelay: 3, ease: "easeInOut" });
    return () => aceno.current?.stop();
  }, [convidarArrasto, reduzirMovimento, x]);

  function aoComecarArrasto() {
    arrastando.current = true;
    aceno.current?.stop();
  }

  function aoSoltar(_: unknown, info: PanInfo) {
    if (Math.abs(info.offset.x) > LIMITE_ARRASTO) aoTrocar(Math.sign(info.offset.x));
    setTimeout(() => (arrastando.current = false), 0);
  }

  function aoTeclar(evento: KeyboardEvent) {
    if (evento.key === "ArrowLeft") aoTrocar(-1);
    if (evento.key === "ArrowRight") aoTrocar(1);
  }

  return (
    <motion.button
      type="button"
      className="carta carta-topo"
      aria-describedby="baralho-dica"
      style={{ x, rotate: rotacao }}
      drag="x"
      dragSnapToOrigin
      dragElastic={0.9}
      onDragStart={aoComecarArrasto}
      onDragEnd={aoSoltar}
      onKeyDown={aoTeclar}
      onClick={() => !arrastando.current && aoEscolher(momento.pedido)}
      initial={{ scale: 0.9, y: 16, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      variants={{ saida: (sentido: number) => ({ x: sentido * 480, rotate: sentido * 20, opacity: 0, transition: { duration: 0.35 } }) }}
      exit="saida"
      whileTap={{ scale: 0.98 }}
    >
      <img src={momento.foto} alt="" width={480} height={600} draggable={false} />
      <span className="carta-emoji" aria-hidden="true">
        {momento.emoji}
      </span>
      <strong className="carta-rotulo">{momento.rotulo}</strong>
      <small className="carta-pedido">{momento.pedido}</small>
    </motion.button>
  );
}

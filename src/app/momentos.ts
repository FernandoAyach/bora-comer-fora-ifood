import burger from "./fotos/burger.jpg";
import caipirinha from "./fotos/caipirinha.jpg";
import chopp from "./fotos/chopp.jpg";
import lasanha from "./fotos/lasanha.jpg";

export interface Momento {
  emoji: string;
  rotulo: string;
  pedido: string;
  foto: string;
}

export const MOMENTOS: readonly Momento[] = [
  {
    emoji: "🍻",
    rotulo: "Com os amigos",
    pedido: "Quero sair com meus amigos, tomar uma cerveja, gastar até R$ 50 por pessoa e ficar num lugar descontraído.",
    foto: chopp,
  },
  {
    emoji: "❤️",
    rotulo: "Encontro a dois",
    pedido: "Quero jantar com minha namorada, comer uma massa, num lugar aconchegante, até R$ 120 por pessoa.",
    foto: lasanha,
  },
  {
    emoji: "🍔",
    rotulo: "Matar uma vontade",
    pedido: "Estou com vontade de comer hambúrguer, mas queria conhecer algum lugar novo.",
    foto: burger,
  },
  {
    emoji: "🌳",
    rotulo: "Sair da rotina",
    pedido: "Quero um lugar aberto, com música ao vivo, para aproveitar a noite.",
    foto: caipirinha,
  },
];

export function momentoNa(posicao: number): Momento {
  const total = MOMENTOS.length;
  return MOMENTOS[((posicao % total) + total) % total]!;
}

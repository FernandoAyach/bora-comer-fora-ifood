export interface Momento {
  emoji: string;
  rotulo: string;
  pedido: string;
}

export const MOMENTOS: readonly Momento[] = [
  {
    emoji: "🍻",
    rotulo: "Com os amigos",
    pedido: "Quero sair com meus amigos, tomar uma cerveja, gastar até R$ 50 por pessoa e ficar num lugar descontraído.",
  },
  {
    emoji: "❤️",
    rotulo: "Encontro a dois",
    pedido: "Quero jantar com minha namorada, comer uma massa, num lugar aconchegante, até R$ 120 por pessoa.",
  },
  {
    emoji: "🍔",
    rotulo: "Matar uma vontade",
    pedido: "Estou com vontade de comer hambúrguer, mas queria conhecer algum lugar novo.",
  },
  {
    emoji: "🌳",
    rotulo: "Sair da rotina",
    pedido: "Quero um lugar aberto, com música ao vivo, para aproveitar a noite.",
  },
];

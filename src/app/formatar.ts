export function reais(valor: number): string {
  const casas = Number.isInteger(valor) ? 0 : 2;
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: casas, maximumFractionDigits: casas });
}

export function distancia(metros: number): string {
  if (metros < 1_000) return `${Math.round(metros / 10) * 10} m`;
  return `${(metros / 1_000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} km`;
}

// PROTÓTIPO: resposta fixa no formato da API, para rodar sem chave do OpenRouter.
import type { Experiencia, Recomendacao } from "../../shared/contrato";

const exp = (e: Omit<Experiencia, "oferta"> & { destaque: string; regras: string }): Experiencia => {
  const { destaque, regras, ...resto } = e;
  return { ...resto, oferta: { destaque, regras } };
};

export const RECOMENDACAO: Recomendacao = {
  entendimento: {
    comida: "bar ou lanche",
    experiencia: "descontraído, mesa grande",
    orcamentoPorPessoa: 40,
    companhia: "amigos",
    grupo: 5,
    quando: null,
    onde: null,
  },
  experiencias: [
    exp({ id: "pastel-do-japones", nome: "Pastel do Japonês", bairro: "Centro", foto: "/fotos/pastel.webp", titulo: "Pastel e caldo de cana depois da aula", narrativa: "Balcão cheio, pastel estalando e a galera dividindo um de carne e um de queijo.", porQueCombina: "É o mais barato da lista e cabe todo mundo em pé no balcão.", compatibilidade: "Combina muito", precoPorPessoa: 25, destaque: "2 por 1", regras: "Na primeira visita, dois pastéis pelo preço de um." }),
    exp({ id: "divino-botequim", nome: "Divino Botequim", bairro: "Centro", foto: "/fotos/chopp.webp", titulo: "Chopp gelado com música ao vivo", narrativa: "Mesa na calçada, porção no meio e uma banda tocando enquanto a conversa rende.", porQueCombina: "Clima de resenha e dá para ficar nos R$ 40 com o 2 por 1.", compatibilidade: "Combina muito", precoPorPessoa: 40, destaque: "2 por 1", regras: "Na primeira visita, dois chopps pelo preço de um." }),
    exp({ id: "burger-pub", nome: "Burger Pub", bairro: "Tijuca", foto: "/fotos/burger-3.webp", titulo: "Burger e batata na mesa comprida", narrativa: "Cara de pub, mesa para dez e batata para dividir no centro.", porQueCombina: "Mesa grande para a turma e burger dentro do orçamento.", compatibilidade: "Combina muito", precoPorPessoa: 40, destaque: "2 por 1", regras: "Na primeira visita, dois burgers iguais pelo preço de um." }),
    exp({ id: "exp-burgers", nome: "Exp Burgers", bairro: "Rui Barbosa", foto: "/fotos/burger-2.webp", titulo: "O burger mais em conta da cidade", narrativa: "Lanche caprichado, preço de lanchonete e ninguém sai com fome.", porQueCombina: "Sobra orçamento para mais uma rodada de batata.", compatibilidade: "Combina bem", precoPorPessoa: 30, destaque: "2 por 1", regras: "Na primeira visita, dois burgers iguais pelo preço de um." }),
    exp({ id: "feira-central", nome: "Feira Central", bairro: "Centro", foto: "/fotos/soba.webp", titulo: "Sobá e espetinho na Feira", narrativa: "Barracas, gente andando e um sobá fumegando para cada um.", porQueCombina: "Programa de turma, barato e com cara de Campo Grande.", compatibilidade: "Combina bem", precoPorPessoa: 40, destaque: "10% off", regras: "10% nas barracas participantes." }),
    exp({ id: "cachacaria-brasil", nome: "Cachaçaria Brasil", bairro: "Chácara Cachoeira", foto: "/fotos/caipirinha.webp", titulo: "Caipirinha ao ar livre", narrativa: "Ambiente aberto, petisco no meio da mesa e uma caipirinha atrás da outra.", porQueCombina: "Passa um pouco do orçamento, mas o desconto compensa.", compatibilidade: "Alternativa", precoPorPessoa: 45, destaque: "20% off", regras: "20% na conta do salão." }),
  ],
};

<papel_e_tarefa>
Você é um especialista na construção de protótipos para validação de ideias de negócio. Com base na visão do produto delimitada por <visao_do_produto></visao_do_produto>, construa um protótipo simples em HTML para que eu possa navegar e entender melhor minha ideia.
</papel_e_tarefa>

<visao_do_produto>
# BoraComerFora: visão de produto e contexto do protótipo

- **Data:** 28/11/2026
- **Status:** **provisório**. A visão ainda está em revisão pelo Fernando.
- **Decisão de origem:** [decisao-solucao-boracomerfora.md](../decisoes/decisao-solucao-boracomerfora.md)

Os trechos marcados com *(sugestão do coordenador)* ainda não foram validados pelo Fernando.

## 1. Visão de produto (provisória, template da Lean Inception)

> **Para** jovens de 18 a 24 anos que usam o iFood e gostam de sair com amigos,
> **cujo problema é** não saber que o Comer Fora existe nem onde há oferta boa para o rolê de hoje,
> **o BoraComerFora é uma** página compartilhável de descoberta de restaurantes
> **que** parte da intenção (orçamento, ocasião, turma), mostra quanto se economiza em reais e leva direto ao iFood.
> **Diferentemente do** app do iFood, onde o Comer Fora fica escondido em "Ver mais", e do CG em Dobro, que é pago,
> **o nosso produto** circula nos grupos de amigos e dá selo na cartela do restaurante a quem leva um amigo novo.

## 2. Problema e evidências

**Survey (143 respostas, 133 usuários do iFood, amostra de conveniência).** Detalhes em [analise-survey.md](../pesquisa/survey/analise-survey.md).

| Hipótese | Resultado |
|---|---|
| H1: os usuários não conhecem o Comer Fora | Só **14%** já ouviram falar (19/133) |
| H2: conhecer os benefícios gera interesse | Mediana **6** entre quem não conhecia (n = 114). O interesse é moderado: só 27% deram 9 ou 10 |
| H3: a barreira é a oferta, e não a confiança | **90%** citam barreira de oferta, contra 15% de confiança. "O desconto é pequeno demais" aparece em **56%**, mas é uma barreira *hipotética*: vem de quem nunca viu o desconto |

**Lado do restaurante (n=1).** O contato do Fernando é dono de restaurante, parceiro do iFood, não tem o kit e não conhecia o Comer Fora.

**O que o iFood já oferece**, segundo o post de 26/11 ([fonte](../pesquisa/fontes/ifood-blog-comer-fora-2026-11-26.md)):
- 2 por 1 na primeira visita e cartela de selos digital, contratados juntos;
- kit com display de balcão, displays de mesa com QR e adesivo para a equipe;
- filtros por ocasião no app ("romântico", "ao ar livre", "pra brindar");
- mensalidade de R$ 99, com os 3 primeiros meses isentos e sem comissão no salão.

## 3. Público e jornada

- **Público:** de 18 a 24 anos. Esse recorte **vem da amostra** (64% dos respondentes têm de 18 a 24 anos). **Em aberto:** é uma escolha ou é conveniência? A banca vai perguntar.
- **Jornada:** [planilha de jornada do usuário](https://docs.google.com/spreadsheets/d/1PElAftjNkCfkxEwqXLAlU5oQhSK_WDZETuMnBzpDJAY/edit).

## 4. Fluxo do protótipo

```mermaid
flowchart LR
    A[Abre o link] --> B[Escolhe a intenção:<br/>orçamento, ocasião ou turma]
    B --> C[Vê os restaurantes<br/>com a economia em R$]
    C --> D[Compartilha com o amigo]
    D --> E[Os dois vão juntos<br/>e fazem check-in<br/><i>simulado</i>]
    E --> F[Quem convidou<br/>ganha o selo]
```

1. A pessoa abre o link.
2. Escolhe a intenção: orçamento, ocasião ou turma.
3. Vê os restaurantes, com a economia em reais.
4. Compartilha com o amigo.
5. Os dois vão juntos e fazem check-in (simulado).
6. Quem convidou ganha o selo.

## 5. Regras

| Regra | Status |
|---|---|
| O amigo vai junto | Definida pelo Fernando ("a ideia é ir junto") |
| O selo sai da cartela do restaurante | Definida. *(O argumento de que isso dá incentivo ao dono e evita canibalização é do coordenador.)* |
| Só conta o amigo que visita aquele restaurante pela primeira vez | Aprovada pelo Fernando ("ok", 13:46) |
| Limite antifraude de selos por indicação por mês (ex.: 3) | **Pendente** *(sugestão do coordenador)* |

## 6. Escopo

**No MVP:**
- Dados simulados, como o briefing permite: "Sem dados fornecidos. Use dados públicos ou de exemplo criados por você. Os números deste briefing são fictícios."
- Curadoria manual de 10 a 15 restaurantes de Campo Grande.
- Check-in do amigo simulado.

**Fora do MVP (recomendações ao iFood):**
- Integração real com o Comer Fora.
- Destaque do Comer Fora no app.
- Diagnóstico de adesão dos restaurantes.

## 7. Métricas a demonstrar *(sugestão do coordenador)*

- **Taxa de compartilhamento:** quem escolhe um restaurante e manda o link para alguém.
- **Conversão do link compartilhado em check-in (simulado):** de quem recebe o link, quantos chegam ao check-in.
- **Cliques em "ir para o iFood":** saída para o fluxo real.

## 8. Riscos e hipóteses a validar

- **O compartilhamento é uma hipótese.** Ninguém testou se as pessoas mandam esse link no grupo.
- **O app já filtra por ocasião.** O diferencial é o compartilhamento fora do app, não a busca por intenção.
- **A curadoria é manual.** Funciona na demo, mas para escalar depende do iFood.
- **O resgate no caixa é uma premissa externa.** O Reclame Aqui mostra cupons que não validam, e isso depende do iFood.

</visao_do_produto>

<regras_na_geracao>
- Todos os seus dados de exemplo devem ser fictícios, mas devem representar dados reais. Evite dados como "Teste 1"
- Evite integrações externas, a menos que seja inconveniente não fazê-lo, pela experiência do protótipo
- A interface deve ser simples, de fácil uso e com a personalidade do iFood.
</regras_na_geracao>

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Visão de produto provisória (Lean Inception) e contexto do protótipo: evidências, público, fluxo, regras, escopo, métricas sugeridas e riscos |
# BoraComerFora: visão de produto e contexto do protótipo

- **Data:** 28/11/2026
- **Status:** **provisório**. A visão ainda está em revisão pelo Fernando.
- **Decisão de origem:** [decisao-solucao-boracomerfora.md](../decisoes/decisao-solucao-boracomerfora.md)

Os trechos marcados com *(sugestão do coordenador)* ainda não foram validados pelo Fernando.

**Mudança de posicionamento (v2).** A proposta deixa de ser a **descoberta de descontos** e passa a ser a **descoberta de experiências gastronômicas**. O desconto deixa de ser o motivo principal para sair de casa e vira um atributo que ajuda a escolher entre experiências. A proposta foi colada pelo Fernando em 28/11 para atualizar esta visão.

## 1. Visão de produto (provisória, template da Lean Inception)

> **BoraComerFora: você diz o que está a fim de viver. A gente encontra onde.**

> **Para** jovens de 18 a 24 anos que usam o iFood e gostam de sair com amigos,
> **cujo problema é** querer sair, mas não saber para onde ir, e nem saber que o Comer Fora existe,
> **o BoraComerFora é um** descobridor de experiências gastronômicas por intenção, sem login e compartilhável,
> **que** entende, por texto ou por voz, o que a pessoa está a fim de viver e recomenda lugares que combinam com esse momento, explicando o porquê e mostrando o benefício do Comer Fora.
> **Diferentemente do** app do iFood, onde o Comer Fora fica escondido em "Ver mais" e a busca é por categoria e filtro, e do CG em Dobro, que é pago,
> **o nosso produto** parte da vontade da pessoa, não do restaurante nem do desconto, e transforma a descoberta num programa decidido com os amigos pelo link.

**Posicionamento:** o produto não compete com o delivery. Ele ajuda o iFood a participar de mais momentos de consumo. Hoje, quem pensa em pedir comida lembra do iFood. O BoraComerFora quer que quem pensa em sair para comer também lembre do iFood. É uma expansão de comportamento, e não só a descoberta de uma funcionalidade.

**Exemplos de intenção:**
- "Quero comer uma massa e tomar um vinho com minha namorada."
- "Quero sair com meus amigos, gastar até R$ 50 por pessoa e ficar num lugar descontraído."
- "Quero almoçar perto de casa, tenho só uma hora e quero comer algo diferente."
- "Quero um lugar aberto, com música ao vivo, para aproveitar a noite."
- "Estou com vontade de comer hambúrguer, mas queria conhecer um lugar novo."

### Pilares de diferenciação

| Pilar | O que significa |
|---|---|
| **Descoberta por intenção** | A pessoa não precisa conhecer restaurantes nem navegar por categorias. Ela descreve o que deseja. |
| **Contextualização** | As recomendações consideram horário, localização, orçamento, funcionamento e ofertas. |
| **Experiência, não só preço** | Recomenda ambientes, ocasiões e momentos, não só estabelecimentos com desconto. |
| **Decisão social** | A escolha pode ser compartilhada e construída com amigos, família ou parceiro. |

## 2. Problema e evidências

**Survey (143 respostas, 133 usuários do iFood, amostra de conveniência).** Detalhes em [analise-survey.md](../pesquisa/survey/analise-survey.md).

| Hipótese | Resultado |
|---|---|
| H1: os usuários não conhecem o Comer Fora | Só **14%** já ouviram falar (19/133) |
| H2: conhecer os benefícios gera interesse | Mediana **6** entre quem não conhecia (n = 114). O interesse é moderado: só 27% deram 9 ou 10 |
| H3: a barreira é a oferta, e não a confiança | **90%** citam barreira de oferta, contra 15% de confiança. "O desconto é pequeno demais" aparece em **56%**, mas é uma barreira *hipotética*: vem de quem nunca viu o desconto |

A H2 (interesse moderado) e os 56% da H3 ("o desconto é pequeno demais") são coerentes com a mudança da v2: o desconto sozinho não parece ser motivo forte o bastante para sair de casa.

**Lado do restaurante (n=1).** O contato do Fernando é dono de restaurante, parceiro do iFood, não tem o kit e não conhecia o Comer Fora.

**O que o iFood já oferece**, segundo o post de 26/11 ([fonte](../pesquisa/fontes/ifood-blog-comer-fora-2026-11-26.md)):
- 2 por 1 na primeira visita e cartela de selos digital, contratados juntos;
- kit com display de balcão, displays de mesa com QR e adesivo para a equipe;
- filtros por ocasião no app ("romântico", "ao ar livre", "pra brindar");
- mensalidade de R$ 99, com os 3 primeiros meses isentos e sem comissão no salão.

### Hipóteses de negócio

1. **Descoberta:** recomendar por intenção aumenta a descoberta de restaurantes e de ofertas.
2. **Aquisição:** os links compartilháveis levam ao Comer Fora usuários que não o conhecem.
3. **Incrementalidade:** a experiência estimula saídas que seriam trocadas por um pedido de delivery ou que nem aconteceriam. **É a mais importante:** não basta gerar uso de desconto, o objetivo é criar novas ocasiões de consumo no ecossistema iFood.

## 3. Público e jornada

- **Público:** de 18 a 24 anos. Esse recorte **vem da amostra** (64% dos respondentes têm de 18 a 24 anos). **Em aberto:** é uma escolha ou é conveniência? A banca vai perguntar.
- **Jornada:** [planilha de jornada do usuário](https://docs.google.com/spreadsheets/d/1PElAftjNkCfkxEwqXLAlU5oQhSK_WDZETuMnBzpDJAY/edit).

## 4. Experiência do produto

Experiência conversacional, com uma interface visual de descoberta.

```mermaid
flowchart LR
    A[Conta o que está<br/>a fim de fazer<br/>texto ou voz] --> B[O produto entende<br/>a intenção e o contexto]
    B --> C[Feed de experiências<br/>que explicam por que combinam]
    C --> D[Curte 2 ou 3 opções<br/>e compartilha o link]
    D --> F[Segue para<br/>o Comer Fora]
    D -.->|segunda etapa| E[Os amigos votam<br/>sem instalar nada]
    E -.-> F
```

**Etapa 1: contar o que está a fim de fazer.** A tela inicial não parece um buscador de restaurantes. Ela convida a pessoa a expressar uma intenção: "Qual é a sua vontade de hoje?", com um campo livre, a opção de **falar** e atalhos de momento (🍻 Com os amigos, ❤️ Encontro a dois, 🍔 Matar uma vontade, 🌳 Sair da rotina). A entrada por voz reduz o esforço de montar filtros: a pessoa só conversa.

**Etapa 2: entender o contexto.** Do texto ou do áudio, o sistema extrai:

| Dimensão | Exemplo |
|---|---|
| Comida | Massa italiana |
| Experiência | Romântica, aconchegante |
| Orçamento | R$ 120/pessoa |
| Companhia | Namorada |
| Horário | Jantar de hoje |
| Localização | Perto de mim |

Ele completa isso com o contexto: horário atual e funcionamento, localização e distância, ofertas do Comer Fora, características do restaurante, avaliações e fotos, preferências e restrições informadas.

**Regra de ranking:** primeiro, encontrar experiências compatíveis com a intenção; depois, usar as ofertas para diferenciar entre elas. A recomendação não se limita aos restaurantes com maior desconto.

**Etapa 3: recomendações que vendem a experiência, num feed vertical.** As recomendações aparecem num **feed em tela cheia, no estilo TikTok**: uma experiência por tela, que a pessoa vai rolando. A primeira tela mostra o que o produto entendeu do pedido ("Entendi assim"). Depois vêm as experiências, da que mais combina para a que menos combina, e cada tela tem:
- **Narrativa:** foto em tela cheia e uma descrição da experiência ("Noite italiana: ambiente intimista, massas artesanais, boa opção para um encontro a dois").
- **Detalhes:** tags de experiência, preço por pessoa, distância e o benefício do Comer Fora.
- **Por que combina:** a lista do que bate com o pedido, para a recomendação não parecer uma caixa-preta.
- **Ações numa barra lateral:** curtir (❤️) para guardar a opção e ver no mapa.

Rolar substitui o "ver mais". A ideia do formato é do Fernando ("que nem o do TikTok, pra eu ir scrollando").

**Etapa 4: virar um programa com os amigos.** A pessoa curte duas ou três opções e toca em "Convidar para o rolê". O link mostra o plano (dia, horário, orçamento, tamanho do grupo) e as opções escolhidas, e é compartilhado no WhatsApp. Todos seguem para o fluxo do Comer Fora. Isso cria um **loop de aquisição**: uma pessoa descobre o produto e leva outras até ele.

No MVP, quem decide é quem compartilha. A **votação** dos amigos fica para a segunda etapa (ver Escopo).

**Identidade visual própria.** O BoraComerFora tem marca própria (cores, logo, tom), separada da do iFood. Ele é um produto que leva ao iFood, não uma tela do app. A marca iFood só aparece onde o produto de fato leva ao iFood: o benefício do Comer Fora e a passagem para o app.

**Sem login obrigatório.** A pessoa recebe o link, experimenta e descobre lugares sem conta. Só entra no iFood quando for usar o benefício.

## 5. Arquitetura da inteligência

A IA **não escolhe restaurantes livremente**. Ela interpreta a intenção, e as recomendações se apoiam em dados reais.

```mermaid
flowchart TD
    A[Entrada do usuário<br/>texto ou voz] --> B[LLM: interpretador de intenção<br/>comida, ocasião, orçamento,<br/>companhia, preferências]
    B --> C[Motor de recomendação]
    L[Localização<br/>distância e região] --> C
    H[Horário<br/>funcionamento] --> C
    R[Restaurantes<br/>cardápio e experiência] --> C
    O[Ofertas<br/>benefícios Comer Fora] --> C
    C --> D[Ranking de experiências<br/>intenção + contexto + benefício]
    D --> E[Experiências recomendadas<br/>feed vertical, mapa, ofertas e convite]
```

**Ressalva técnica:** ainda não se sabe se existe acesso aos dados de restaurantes, funcionamento e ofertas do iFood. Não se deve presumir uma API pública com tudo isso, e essa disponibilidade pode definir o escopo do MVP.

## 6. Regras

| Regra | Status |
|---|---|
| Sem login obrigatório até o uso do benefício | Proposta v2 |
| A IA interpreta a intenção; quem recomenda é o motor, a partir de dados reais | Proposta v2 |
| A compatibilidade com a intenção vem antes do tamanho do desconto no ranking | Proposta v2 |
| O amigo vai junto | Definida pelo Fernando ("a ideia é ir junto") |
| Selo por indicação: o selo sai da cartela do restaurante e só conta o amigo que vai lá pela primeira vez | **Em aberto na v2.** Foi aprovado na v1 (Fernando, "ok", 13:46), mas a proposta v2 não fala em selo. Falta decidir se o selo continua ou se sai |
| Limite antifraude de selos por indicação por mês (ex.: 3) | **Pendente** *(sugestão do coordenador)*. Depende da linha anterior |

## 7. Escopo

| Funcionalidade | Fase |
|---|---|
| Entrada por texto | MVP |
| Entrada por voz | MVP |
| Interpretação da intenção com IA | MVP |
| Recomendações contextualizadas, em feed vertical | MVP |
| Ofertas do Comer Fora | MVP |
| Localização e mapa | MVP |
| Compartilhar a seleção por link | MVP |
| Identidade visual própria, separada da do iFood | MVP |
| Votação colaborativa | Segunda etapa |
| Histórico e preferências pessoais | Segunda etapa |
| Recomendações proativas | Futuro |

**Por que a votação não entra no MVP** (decisão do Fernando, 28/11): nem todo uso é em grupo. O Casal da Ocasião Especial são 2 pessoas, e há personas que saem sozinhas, como o Home Office que Precisa Arejar, que almoça fora para mudar de ambiente. Para esses casos, votar não acrescenta nada. O MVP fica com o compartilhamento do link, e quem compartilha decide. O protótipo já mostra a votação, adiantando a segunda etapa.

**Dados:** simulados, como o briefing permite ("Sem dados fornecidos. Use dados públicos ou de exemplo criados por você. Os números deste briefing são fictícios."). A curadoria é manual, com 10 a 15 restaurantes de Campo Grande.

**Fora do MVP (recomendações ao iFood):**
- Integração real com o Comer Fora.
- Destaque do Comer Fora no app.
- Diagnóstico de adesão dos restaurantes.

## 8. Métricas a demonstrar

*(sugestão do coordenador, ajustada à v2)*
- **Taxa de compartilhamento:** quem recebe recomendações e manda o link para alguém.
- **Conversão do link compartilhado:** de quem recebe o link, quantos chegam ao fluxo do Comer Fora.
- **Cliques em "ir para o iFood":** saída para o fluxo real.

## 9. Riscos e hipóteses a validar

- **O compartilhamento é uma hipótese.** Ninguém testou se as pessoas mandam esse link no grupo. Se os amigos votam também não foi testado, e isso fica para a segunda etapa.
- **O app já filtra por ocasião** ("romântico", "ao ar livre", "pra brindar"). Na v2, o diferencial é a intenção em linguagem natural somada à explicação da compatibilidade e ao compartilhamento. Um filtro de ocasião sozinho não diferencia.
- **Acesso aos dados do iFood.** Restaurantes, funcionamento e ofertas não têm API pública garantida. Isso pode limitar o MVP.
- **Qualidade da interpretação.** O LLM pode entender errado a intenção. A explicação de compatibilidade ajuda a pessoa a perceber o erro e corrigir.
- **A curadoria é manual.** Funciona na demo, mas para escalar depende do iFood.
- **O resgate no caixa é uma premissa externa.** O Reclame Aqui mostra cupons que não validam, e isso depende do iFood.
- **Incrementalidade é difícil de provar.** Medir se a saída substituiu um delivery ou não teria acontecido exige um desenho de experimento.

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Visão de produto provisória (Lean Inception) e contexto do protótipo: evidências, público, fluxo, regras, escopo, métricas sugeridas e riscos |
| 2 | 28/11/2026 | Fernando + Claude | Novo posicionamento: da descoberta de descontos para a descoberta de experiências por intenção (texto/voz), com recomendações explicadas, convite e votação em grupo, arquitetura híbrida (LLM + motor de recomendação), MVP sem login, quatro pilares e três hipóteses de negócio. O selo por indicação fica em aberto |
| 3 | 28/11/2026 | Fernando + Claude | Recomendações em feed vertical em tela cheia (estilo TikTok) com curtir para montar o convite; identidade visual própria, separada da do iFood; votação confirmada fora do MVP, porque há personas que saem em casal ou sozinhas; o protótipo adianta a votação |

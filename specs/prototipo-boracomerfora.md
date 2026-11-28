# Spec: Protótipo navegável do BoraComerFora

## Metadados

| Campo | Valor |
|---|---|
| Título | Protótipo navegável do BoraComerFora |
| Tarefa | Construir um protótipo simples em HTML do BoraComerFora (visão v2: descoberta de experiências por intenção), com identidade visual própria, para o Fernando navegar e entender a própria ideia |
| Ferramenta | Claude Code |
| Autor | Fernando Ayach |
| Data | 28/11/2026 |
| Versão | 3 |

## Prompt original

Texto de [prompts/criar-prototipo-boracomerfora.md](../prompts/criar-prototipo-boracomerfora.md), versão 1. A visão de produto embutida nele é a v1. A v2, que guia esta spec, está em [visao-produto-boracomerfora.md](../descoberta/visao-produto-boracomerfora.md).

````markdown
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
````

## Contexto da decisão

### Pedidos que geraram a v2 da spec

Depois de aprovada a v1, o Fernando fez três pedidos no chat, todos em 28/11/2026:

1. Atualizar a visão de produto com uma proposta nova: deixar a **descoberta de descontos** e passar à **descoberta de experiências gastronômicas** ("Você diz o que está a fim de viver. A gente encontra onde."). Essa é a v2 da visão de produto.
2. "Atualiza o protótipo novo com base nessa visão."
3. "Achei legal, só troca o design para não ser que nem do iFood. Atualize a spec de acordo."

Na v3, um quarto pedido: "faz o design da busca de restaurante que nem o do TikTok, pra eu ir scrollando".

Essas mudanças não passaram por um novo grilling. As decisões que o Claude tomou sem perguntar estão marcadas como *(padrão do Claude)* em Decisões de implementação.

### Grilling da v1 e o que ainda vale

Grilling de 28/11/2026. Durante a entrevista, o Fernando esclareceu que o protótipo **não é a demo final da banca**: é para ele navegar e entender a própria ideia.

| # | Pergunta | Resposta do Fernando | Situação na v2 |
|---|---|---|---|
| P1 | Formato de tela | Mobile-first. No desktop, aparece centralizado dentro de uma moldura de celular | Vale |
| P2 | Como mostrar quem convida e o amigo | Fluxo linear | Vale: o fluxo continua linear, até a votação |
| P3 | O que acontece ao compartilhar | Tela de WhatsApp simulada | Vale |
| P4 | Check-in simulado | Por palavra do dia | **Superada**: a v2 não tem check-in |
| P5 | Limite antifraude de selos por mês | Não entra | **Superada**: a v2 não tem selo |
| P6 | Regra da primeira visita | Só como texto | **Superada**: o selo ficou em aberto na visão v2 |
| P7 | Escolha da intenção | Chips combináveis de orçamento, ocasião e turma | **Superada**: virou texto livre ou voz, com atalhos de momento |
| P8 | Ofertas e economia em R$ | Mistura de 2 por 1 e % no salão | Vale em parte: os dois tipos de oferta continuam, mas sem destacar a economia em reais |
| P9 | Nomes dos restaurantes | Reais, de Campo Grande | Vale |
| P10 | Fotos | Arquivos locais | Vale |
| P11 | "Ir para o iFood" | Tela de transição simulada | Vale, como "Seguir para o Comer Fora" depois da votação |
| P12 | Métricas | Só no slide | Vale |
| P13 | Reabrir respostas depois do esclarecimento sobre o propósito | Manter tudo | Vale |
| P14 | Cartela de selos | Quem gerencia é o iFood | **Superada**: a v2 não tem selo |
| P15 | Tecnologia | HTML, CSS e JS puro, sem build | Vale |
| Seam | Como validar | Roteiro manual no navegador | Vale |

## Problema

O BoraComerFora mudou de posicionamento. Antes era um jeito de achar desconto; agora é um jeito de achar uma **experiência**: a pessoa diz o que está a fim de viver e o produto encontra onde. O Fernando ainda não viu essa experiência de ponta a ponta. Isso inclui:
- expressar uma vontade em linguagem natural;
- ver como ela é interpretada;
- receber recomendações que explicam por que combinam;
- decidir com os amigos por um link.

Sem ver isso, não dá para saber se a proposta se sustenta e onde ela é confusa.

## Solução

Um protótipo mobile-first e navegável, em HTML, CSS e JS puro, com **identidade visual própria** (não imita o iFood). O fluxo é linear e segue as etapas da visão v2:

1. **Contar a vontade:** um campo livre ("Qual é a sua vontade de hoje?"), o botão de **falar**, quatro atalhos de momento (Com os amigos, Encontro a dois, Matar uma vontade, Sair da rotina) e um exemplo pronto.
2. **"Entendi assim":** é a primeira tela do feed. Mostra o pedido e uma tabela com as dimensões extraídas (comida, experiência, orçamento, companhia, horário, localização). O que não foi dito aparece como "sem preferência". Um aviso convida a deslizar.
3. **Recomendações em feed vertical, no estilo TikTok:** uma experiência por tela, com a foto ocupando a tela inteira. A pessoa rola para cima e cada tela encaixa no lugar. O feed traz todos os restaurantes na ordem do ranking. Cada tela tem:
   - título de experiência e narrativa;
   - nível de compatibilidade ("Combina muito", "Combina bem", "Alternativa");
   - tags, preço por pessoa e distância;
   - o benefício do Comer Fora e o **"Por que combina"**;
   - uma barra lateral de ações: ❤️ "Convite" (curtir para incluir no convite) e 🗺️ "Mapa" (ilustrativo).
4. **Convite:** a pessoa curte de 2 a 3 lugares. Um botão flutuante no rodapé ("Convidar para o rolê (n)") leva ao plano (quando, horário, grupo), e o link vai para um WhatsApp simulado.
5. **Votação:** o amigo abre o link sem login e vota. Os votos dos outros participantes são simulados, e o resultado mostra a experiência escolhida.
6. **Seguir para o Comer Fora:** uma tela de transição com o restaurante escolhido, o plano e o benefício.

## Histórias de usuário

1. Como jovem que quer sair, eu quero descrever em palavras o que estou a fim de viver, para que eu não precise saber de antemão para qual restaurante ir.
2. Como usuário, eu quero falar a minha vontade em vez de digitar, para que pedir seja tão fácil quanto conversar.
3. Como usuário sem uma ideia formada, eu quero tocar num momento pronto (amigos, encontro a dois, matar uma vontade, sair da rotina), para que eu comece sem escrever nada.
4. Como usuário, eu quero ver como o produto entendeu o meu pedido, para que eu confie na recomendação e perceba quando ele entendeu errado.
5. Como usuário, eu quero ver o que ficou "sem preferência", para que eu saiba o que posso detalhar melhor.
6. Como usuário, eu quero ir rolando as experiências uma por tela, como no TikTok, para que descobrir lugares seja leve e eu veja as melhores primeiro.
7. Como usuário, eu quero que cada recomendação tenha um nome de experiência e uma descrição, para que eu imagine como vai ser o programa.
8. Como usuário, eu quero ver por que cada lugar combina com o que pedi, para que a recomendação não pareça uma caixa-preta.
9. Como usuário, eu quero ver o nível de compatibilidade de cada opção, para que eu diferencie a melhor das alternativas.
10. Como usuário com orçamento, eu quero que os lugares acima do meu limite fiquem para trás, para que eu não me frustre com o preço.
11. Como usuário, eu quero ver o benefício do Comer Fora em cada opção, para que a oferta me ajude a escolher sem ser o critério principal.
12. Como usuário, eu quero ver a distância e um mapa, para que eu saiba se o lugar é viável agora.
13. Como usuário, eu quero continuar rolando além das primeiras opções, para que eu explore se nenhuma me convencer.
14. Como quem organiza o rolê, eu quero curtir (❤️) de 2 a 3 lugares enquanto rolo para levar ao grupo, para que a gente não decida sozinho.
15. Como quem organiza, eu quero definir quando, que horas e quantas pessoas, para que o convite já traga o plano.
16. Como quem organiza, eu quero mandar o convite no WhatsApp, onde o grupo já conversa, para que todos recebam sem instalar nada.
17. Como amigo convidado, eu quero abrir o link e votar sem login, para que participar não dê trabalho.
18. Como participante, eu quero ver quem votou em quê, para que a decisão seja transparente.
19. Como grupo, eu quero que um empate seja resolvido por quem criou o convite, para que a decisão não trave.
20. Como grupo, eu quero seguir direto para o Comer Fora do restaurante escolhido, para que a gente use o benefício.
21. Como usuário, eu quero voltar a qualquer passo e começar outro rolê no fim, para que eu explore outros pedidos.
22. Como Fernando, eu quero que o protótipo tenha uma identidade visual própria, diferente da do iFood, para que eu avalie o BoraComerFora como produto e não como uma tela do app.
23. Como Fernando, eu quero que os dados pareçam reais (restaurantes, bairros, preços, fotos) e que o que é simulado esteja sinalizado, para que eu avalie a ideia sem ruído.
24. Como Fernando, eu quero abrir o protótipo com duplo clique, sem instalação, para que eu navegue a qualquer momento.

## Decisões de implementação

- **Sem build e sem dependências:** HTML, CSS e JS puro, numa pasta própria, com as fotos ao lado.
- **Uma página com várias telas:** só uma tela fica visível por vez, com histórico para voltar e um botão para recomeçar no fim.
- **Mobile-first:** em telas largas, o protótipo fica centralizado dentro de uma moldura de celular.
- **Identidade visual própria** *(padrão do Claude; o Fernando pediu só "não ser que nem o iFood")*:
  - **Cores:** roxo-noite como cor principal e tangerina como destaque, sobre um fundo creme.
  - **Formas:** topo da tela inicial com degradê, botões em pílula, cards e campos com cantos bem arredondados.
  - **Fonte:** arredondada, a do sistema.
  - **Logo:** "Bora·ComerFora" em texto.
  - **O que fica de fora:** o vermelho do iFood. A marca iFood só aparece onde o produto de fato leva ao iFood (a tela "Abrindo o Comer Fora no iFood" e as menções ao benefício).
- **Interpretação da intenção** *(padrão do Claude)*:
  - **Como funciona:** é simulada com um vocabulário fixo de palavras-chave por dimensão (comida, experiência, companhia, refeição), além de um valor em reais para o orçamento e de "perto" para a localização.
  - **Limite:** frases fora do vocabulário aparecem como "sem preferência". Uma nota na tela diz que, na versão real, quem faz isso é um LLM.
  - **Fora do escopo:** chamar um LLM de verdade.
- **Ranking** (regra da visão v2: a compatibilidade vem antes do desconto):
  - **O que soma pontos:** comida que bate com o pedido, cada ambiente que bate, companhia adequada, refeição compatível, preço dentro do orçamento e distância curta quando a pessoa pede "perto".
  - **O que tira pontos:** passar do orçamento e não servir a refeição pedida.
  - **Papel da oferta:** só desempata, com peso mínimo. O empate seguinte é decidido pela distância.
  - **Nível de compatibilidade:** é relativo à melhor opção do pedido.
- **Feed vertical** (pedido do Fernando: "que nem o do TikTok"):
  - **Rolagem:** cada tela tem a altura da área visível e encaixa no lugar, uma por vez. A barra de rolagem fica escondida.
  - **Visual:** foto em tela cheia com um degradê escuro embaixo para o texto ficar legível. As informações ficam no canto inferior esquerdo e as ações numa barra lateral direita.
  - **Elementos fixos:** o topo ("‹ Pra você") e o botão de convite ficam por cima do feed.
  - **Curtir:** atualiza só os botões e a barra de convite, sem redesenhar o feed, para não perder a posição da rolagem. A posição também se mantém ao ir ao mapa e voltar.
  - **Lista sem corte:** o feed não tem "ver mais": rolar é a forma de ver mais.
- **Fotos em tela cheia:** as fotos mostram só comida e ambiente, sem pessoas identificáveis. Uma foto que mostrava o rosto de alguém foi trocada.
- **"Por que combina":** gerado a partir dos critérios que pontuaram. Quando nenhum pontua, a tela diz que é uma alternativa próxima e com benefício.
- **Dados dos restaurantes:**
  - **Origem:** 11 restaurantes reais de Campo Grande.
  - **Campos de cada um:** título de experiência, narrativa, tipos de comida, ambientes, companhias, refeições, preço por pessoa, distância, oferta (2 por 1 ou % no salão) e posição no mapa.
  - **O que é simulado:** ofertas, preços, distâncias e narrativas.
- **Voz** *(padrão do Claude)*: usa o reconhecimento de fala nativo do navegador, em pt-BR. Quando a fala termina, a busca roda sozinha. Sem suporte, o botão some. No Chrome, o áudio é processado pelo serviço do Google.
- **Mapa:** ilustrativo, desenhado na própria página. Mostra a posição da pessoa e destaca as 3 recomendações, com os outros lugares em cinza. Não usa serviço de mapas.
- **Convite:**
  - **Seleção:** começa com as 2 melhores já curtidas, aceita no máximo 3 e o botão flutuante só libera com pelo menos 2, mostrando quantas foram escolhidas.
  - **Plano:** é pré-preenchido pela intenção (almoço vira 12h; jantar vira 19h30; "a dois" vira 2 pessoas; sem companhia definida, 4 pessoas).
- **Votação** *(padrão do Claude; a visão a põe na segunda etapa, mas ela faz parte do fluxo descrito)*:
  - **Votantes:** quantos amigos votam depende do tamanho do grupo, e os votos deles são simulados e distribuídos entre as opções.
  - **Empate:** decide o voto de quem criou o convite.
- **Sem login, sem persistência, sem métricas:** recarregar a página recomeça do zero.

## Decisões de teste

- **Seam único:** a página aberta no navegador. Não há testes automatizados nem precedentes no repositório.
- **Um bom teste aqui** observa só o que a pessoa vê e faz, nunca a estrutura interna.
- **Roteiro manual** no Chrome, em largura de celular e de desktop:
  1. A página abre sem internet e as fotos carregam.
  2. Buscar sem texto não sai da tela inicial.
  3. "Encontro a dois" é entendido como italiana, aconchegante e romântico, a dois, jantar, até R$ 120. A primeira recomendação é italiana e marcada como "Combina muito".
  4. "Com os amigos" (até R$ 50, cerveja, descontraído) traz bares nas primeiras posições, todos dentro do orçamento.
  5. "Matar uma vontade" (hambúrguer, lugar novo) traz a hamburgueria em primeiro.
  6. Um texto livre fora do vocabulário mostra "sem preferência" nas dimensões e ainda assim recomenda.
  7. A primeira tela do feed é o "Entendi assim". Rolando, cada restaurante ocupa uma tela inteira e encaixa no lugar. Todos os restaurantes aparecem, na ordem do ranking.
  8. Cada tela mostra o benefício e o "Por que combina". Nenhuma foto mostra uma pessoa identificável.
  9. Curtir (❤️) no meio do feed não muda a posição da rolagem. Com menos de 2 curtidas, o convite fica bloqueado; uma 4ª curtida não entra.
  10. "Mapa" destaca os 3 primeiros; ao voltar, o feed está na mesma posição.
  11. O convite chega ao WhatsApp simulado com as fotos das opções; o link abre a votação.
  12. Num encontro a dois, votam só "Ana" e "Você"; num grupo de 4, votam 4 pessoas.
  13. Depois do seu voto, aparece a experiência escolhida (com a regra de desempate quando houver empate) e o botão segue para a tela do Comer Fora com o restaurante certo.
  14. "Começar outro rolê" volta à tela inicial com o campo limpo.
  15. Nenhuma tela usa o vermelho do iFood como cor da marca.

## Fora de escopo

- Interpretação da intenção por um LLM de verdade e o motor de recomendação real.
- Integração com dados reais do iFood (restaurantes, funcionamento, ofertas), mapas reais e o WhatsApp real.
- Votação compartilhada de verdade entre participantes.
- Histórico, preferências pessoais e recomendações proativas (segunda etapa e futuro, na visão v2).
- Selo por indicação, check-in e cartela: estão em aberto na visão v2.
- Login, persistência e medição de métricas.
- Polimento para a demo da banca.

## Notas adicionais

- **Restaurantes reais com dados simulados:** o protótipo atribui a restaurantes reais ofertas, preços, distâncias e narrativas que eles não têm. Uma faixa no topo avisa que são simulados. Se o protótipo for mostrado a terceiros, o aviso deve ficar visível.
- **Fotos:** vêm do Wikimedia Commons, com licença livre, e os créditos ficam junto das fotos. Dois pares de restaurantes repetem foto (dois bares com a de chopp; Fogo Caipira e Almoço e Tal com a de prato regional).
- **Identidade visual:** foi escolhida pelo Claude e não foi validada pelo Fernando além do pedido de não parecer o iFood.
- **Público:** o recorte de 18 a 24 anos segue em aberto na visão de produto. O exemplo "jantar até R$ 120 por pessoa" está acima do orçamento típico desse público, mas veio da proposta v2.

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Spec gerada a partir do grilling (P1 a P15 e o seam) |
| 2 | 28/11/2026 | Fernando + Claude | Spec reescrita para a visão v2 (descoberta de experiências por intenção, com texto ou voz, recomendações explicadas, mapa, convite e votação) e para a identidade visual própria, diferente da do iFood. Respostas superadas da v1 marcadas no Contexto |
| 3 | 28/11/2026 | Fernando + Claude | Recomendações viram feed vertical em tela cheia, no estilo TikTok, com o "Entendi assim" como primeira tela, curtir (❤️) para montar o convite, barra lateral de ações e botão flutuante. Sai o "Ver mais opções". A foto com uma pessoa identificável foi trocada |

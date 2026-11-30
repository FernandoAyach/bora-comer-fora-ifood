# sessao-4-fiz-um-teste-com-um

## 17:23

**Usuário:**

Fiz um teste com um usuário e este usuário me pontuou certas dificuldades:
- O usuário não entendeu que poderia arrastar pro lado os cards sugeridos na home page. Também não entendeu que a primeira parte era um campo de texto, pensou que o exemplo era uma sugestão já.
- No feed, o usuário trouxe os seguintes pontos: o garantir no ifood ficou estranho porque na cabeça do usuário o ifood é pra pedir e parece que se eu clicar ali eu to pedindo delivery. também sugeriu que ficasse junto com o desconto esse CTA. Outra coisa que o usuário falou é que faria mais sentido eu compartilhar somente se eu clicasse no desconto, mas isso podemos pensar com mais calma.

Use /mattpocock-skills:prototype com 3 variantes para avaliarmos o primeiro ponto e depois fazemos pro segundo

**Claude:**

Vendo como os protótipos anteriores montaram o seletor de variantes, para reaproveitar.

Vou criar a branch `prototipo/home-entrada` e montar as 3 variantes na própria home (`?variant=A|B|C`), reaproveitando a barra roxa do protótipo do convite.

Compila. Subindo o dev e tirando print das 3 no tamanho de celular.

---

## 17:28

**Usuário:**

Gostei do B, mas o carrosel eu deixaria os botoes cada um do lado da imagem, sabe, ai eu vou passando

**Claude:**

O carrossel dentro do novo wrapper estava alargando a página. Corrigindo:

As setas passam o carrossel, mas ficaram em cima do título do cartão. Vou subi-las um pouco.

---

## 17:31

**Usuário:**

ficou horrivel o carrosel. Faz 1 imagem por vez e as setas uma à esquerda e outra à direita, sem sobrepor a imagem, deixa uma seta bem facil de clicar. Adiciona um pouco mais de espaço entre o "qual a vontade de hoje" e o campo de texto na versão desktop

**Claude:**

Refiz o carrossel e aumentei o espaço no desktop, ambos na variante B.

**Carrossel**
- Agora aparece um cartão por vez, sem o pedaço do próximo na borda.
- As setas ficam uma de cada lado do cartão, fora da foto. São pretas e grandes, com 48 × 96 px, fáceis de acertar com o dedão. No primeiro e no último cartão, a seta que não tem para onde ir fica cinza.
- Continua dando para arrastar com o dedo, e as bolinhas embaixo mostram a posição.
- Tirei a sombra do cartão: a rolagem cortava a sombra e deixava os cantos retos.

**Desktop**
- O espaço entre "qual é a vontade de hoje?" e o campo aumentou 24 px.
- Limitei o carrossel a 640 px de largura, porque esticado na tela toda a foto ficava enorme e cortada.
- Centralizei o carrossel por último e não tirei print depois disso. O print anterior ainda mostrava o carrossel alinhado à esquerda.

Conferi no celular (iPhone 13 no Playwright) e não tem rolagem para o lado. Para ver: http://localhost:5199/?variant=B

Se estiver bom, eu commito as 3 variantes na branch `prototipo/home-entrada`, levo a B para a `main` ajustando o `entrada.spec` e depois partimos para o feed.

---

## 17:34

**Usuário:**

adiciona mais um slide antes do primeiro trazendo a tona a pergunta: como aumentar a base de usuários ativos do Comer Fora?

**Claude:**

Os slides são o deck publicado na sessão 2. Vou localizá-lo.

---

## 17:35

**Usuário:**

Na real, pros sugeridos, deixa a grade mesmo

**Claude:**

Trocando o carrossel da B pela grade 2×2 da C.

Tirei o carrossel da variante B e coloquei a grade da C no lugar. No celular os 4 momentos aparecem em 2×2 e no desktop em uma linha só de 4. Não tem mais nada para arrastar: tudo fica à vista e cada momento funciona com um toque. O resto da B continua igual: o campo com lápis e "Toque aqui e escreva…", o exemplo marcado fora do campo e o espaço maior abaixo do título no desktop.

Conferi no tamanho de iPhone 13 e em 1440 px de largura, e não tem rolagem para o lado. Para ver: http://localhost:5199/?variant=B

Se for essa a versão, sigo assim:
1. Commito as 3 variantes na branch `prototipo/home-entrada`, como registro do protótipo.
2. Levo a B para a `main` no lugar da entrada atual, ajustando o `entrada.spec`. O `Baralho` e a `MomentosEmLinha` deixam de ser usados.
3. Faço as 3 variantes do feed: o "Garantir no iFood" que parece delivery, o botão junto do desconto e o compartilhar.

Posso seguir?

---

## 17:43

**Usuário:**

boa, pode seguir

**Claude:**

Primeiro registro o protótipo na branch. Para o pre-commit passar ali, deixo a B como padrão e ajusto os specs da entrada, o mesmo ajuste que a `main` vai precisar.

Só faltava o "Tentar de novo" no aviso de erro do protótipo. Vou colocar.

Protótipo commitado na branch (17 testes passando). Agora a `main`.

O `motion` só era usado pelo baralho, então ele sai junto. Escrevendo a entrada nova:

Agora o CSS: troco as regras da entrada e tiro as do baralho e dos momentos em linha.

Igual ao protótipo aprovado. Commitando na `main` (o pre-commit roda lint, tipos, testes e E2E):

Home na `main` e no ar (17 testes passaram). Agora o feed: leio a tela da experiência e o botão do desconto.

A API do fake responde. Vou ver onde o roteiro do print travou.

Erro meu: o print do modal rodou com a variante C carregada. Os três feeds saíram:

Os dois ficaram certos. Falta confirmar que o compartilhar aparece no fim do modal da B e ver quais testes dependem dos textos antigos.

---

## 17:48

**Usuário:**

Gostei do botão de desconto do A e do compartilhamento do B

**Claude:**

Combinação: o botão "Usar no restaurante →" dentro do cupom, como na A, e o compartilhar só dentro do "Como usar", como na B. Faço isso como variante D na branch, ajusto os testes para ela e depois levo para a `main`.

Protótipo do feed commitado na branch (17 testes passaram). Agora levo a D para a `main` e, como você pediu, termino com commit e push.

Implementei a combinação na `main` e estou conferindo os prints antes do commit.

Os três ficaram certos: o feed no celular, o feed no desktop e o compartilhar no fim do "Como usar". Commit e push:

Fiz o commit e o push da combinação na `main`, no commit `af3ee6e`, e os 17 testes passaram no pre-commit.

**O que mudou no feed:**
- **Cupom:** passou a se chamar "Desconto Comer Fora · no restaurante" e o botão preto "Usar no restaurante →" fica dentro dele. Mudei também a página do convite, para o convidado ver o mesmo botão.
- **Compartilhar:** saiu do feed e agora aparece no fim do "Como usar", com o texto "Vai com alguém? Separe este desconto…". A barra "Ver os separados" e o resto do convite continuam iguais.
- Não sobrou nenhum "Garantir no iFood" no app.

Os prints de celular e desktop estão acima. As 4 variantes do feed ficaram registradas na branch `prototipo/feed-cta`, como as da home ficaram na `prototipo/home-entrada`.

**Um efeito nas métricas:** agora só dá para compartilhar depois de abrir o "Como usar". Por isso todo compartilhamento passa a contar também como clique no Comer Fora, e esse número vai subir sem ser interesse a mais no desconto. Se for usar esse número na apresentação, vale separar os dois. Me avisa se quiser que eu faça isso.

O dev local continua rodando com o OpenRouter falso, em http://localhost:5199.

---

## 17:54

**Usuário:**

eu colocaria o compartilhar mais pra cima no app, pois ele fica de fora se eu não scrollar. Pode ser em cima do desconto ali. Coloque um icone ao lado do texto pra deixar mais claro e dê mais destaque, pois é um CTA

**Claude:**

O botão ficou visível sem rolar. Commit e push:

O compartilhar agora fica acima do desconto no "Como usar" e aparece sem precisar rolar. Fiz o commit e o push (`dc346f5`), e os 17 testes passaram.

- **Posição:** logo abaixo do nome do lugar e antes do cupom amarelo. Fica num bloco cinza com "Vai com alguém? Separe este desconto e mande até 3 opções num convite."
- **Destaque:** virou um botão preto cheio, com o ícone de enviar ao lado de "Compartilhar com alguém". Depois do toque, ele fica amarelo e muda para "✓ Separado pra compartilhar".

O print acima é do tamanho de iPhone 13 no Playwright.

---

## 18:15

**Usuário:**

duas melhorias, de novo testando com usuário. A home page ta 100% agora, mas:
- Deixa o compartilhar pra ser apenas para 1 lugar, então no feed, após ficar no usar no restaurante, tira a explicação e deixa só o compartilhar, até pra não ocupar tanto espaço.
- O feed está muito restritivo. O usuário pesquisou agora Sobá, Hamburgueria, Massas e Vinhos. Todos eles deram nada no feed.

**Claude:**

Duas frentes: o compartilhar vira de um lugar só, direto do "Como usar", e investigo por que Sobá, Hamburgueria, Massas e Vinhos voltaram vazios. Começo pelo feed vazio, que é o mais grave.

São 18:04 de segunda, e vários lugares do catálogo fecham às segundas. Vou reproduzir as quatro buscas com o LLM de verdade, usando a chave do `.env` da raiz, sem imprimir a chave.

O Vite só aceita um servidor de dev por vez. Troco o do OpenRouter falso pelo real:

Agora o compartilhar de um lugar só: o botão no "Como usar" abre direto o plano do convite com aquele lugar. Saem a lista de separados e a barra "Ver os separados".

Testes do convite reescritos para um lugar só. Falta ajustar o texto da mensagem de convite, que ainda fala em "as opções":

Os 17 testes passaram. Commit e push do compartilhar:

Backend pronto e os tipos passam. Agora a tela (o aviso de fechado no card e o cabeçalho do horário) e o prompt:

Testes de API passando (57). Agora o E2E do horário:

Os 17 E2E passaram. Refaço as quatro buscas do teste com o LLM de verdade:

O LLM ainda escreve "está aberto" no sobá. Reforço a regra no próprio campo `porQueCombina` e testo de novo:

Agora os textos não falam mais de horário. Commit e push dessa parte:

Fechados no feed já estão no ar (`f07fa7f`). Agora o catálogo: primeiro vejo como os lugares e as fotos foram levantados, para seguir o mesmo padrão.

O catálogo segue um padrão: restaurantes reais de Campo Grande, ofertas inventadas e fotos do Wikimedia Commons. Vou pesquisar lugares reais de vinho, sobá e massas.

Achei Cantina Masseria, Asti Cucina e Artemis & Baco (vinho). Falta o endereço das sobarias para pôr no mapa:

Escolhi "Glass of red wine.jpg", em domínio público e na vertical como as outras fotos. Baixo e converto para WebP:

A foto ficou boa. Agora as 5 entradas novas do catálogo, no mesmo formato das outras:

Catálogo com 29 lugares, e o trecho antigo do arquivo não mudou. Registro o crédito da foto, rodo os testes e refaço as buscas com o LLM real:

As duas melhorias estão na `main`, com push feito. Os 17 testes passaram em cada commit, e refiz as quatro buscas do usuário com o LLM de verdade.

**1. Compartilhar um lugar só (`de17c4b`)**
- No "Como usar" ficou só o botão "Compartilhar com alguém", sem a explicação. Ele abre direto o plano do convite com aquele lugar.
- Saíram a barra "Ver os separados" e a lista para revisar os separados.

**2. Feed menos restritivo.** O feed escondia todo lugar fechado no horário. Numa segunda à tarde, com 24 lugares no catálogo, isso zerava a busca. Fiz as duas mudanças que você escolheu:
- **Fechados no fim (`f07fa7f`):** os abertos aparecem primeiro. Os fechados vêm depois, com o aviso "Fechado nesse horário · abre terça às 17:00". O cabeçalho do feed passou de "Abertos …" para "Para …". O LLM também escrevia "está aberto agora" em lugares fechados, e o prompt agora proíbe falar de horário nos textos.
- **Catálogo de 24 para 29 lugares (`ea0fc21`):** entraram Vino Campo Grande e Artemis & Baco (vinho), Cantina Masseria e Asti Cucina (massas) e Sobaria Arakaki (sobá). A foto de vinho é nova, do Wikimedia Commons, em domínio público.

Resultado das buscas do teste, às 18h15 desta segunda:

| Busca | Antes | Agora |
|---|---|---|
| Sobá | vazio | 3 (Arakaki aberta e 2 com o horário em que abrem) |
| Hamburgueria | vazio antes das 18h | 5 |
| Massas | 1 | 4 |
| Vinhos | vazio | 3 |

**O que é estimativa:** os lugares são reais, mas as ofertas e os preços são inventados, como no resto do catálogo. Os horários do Vino e da Artemis & Baco vêm de matérias de 2023 e 2026. Os da Masseria, da Asti e da Arakaki eu estimei, porque não achei em fonte. As coordenadas são aproximadas, dentro do bairro certo.

Atualizei a spec (v12), os riscos (v6) e o prompt (v5), que diziam que os fechados eram descartados. **A spec ainda descreve o convite com até 3 lugares separados.** Não mexi nisso nesta rodada.

O dev local está rodando com o LLM real em http://localhost:5197.

Fontes:
- [Vino Campo Grande (Campo Grande News)](https://www.campograndenews.com.br/conteudo-patrocinado/festas-e-eventos-tv/vino-campo-grande-traz-nova-proposta-de-degustacao-de-vinhos)
- [Wine bar no Centro (Campo Grande News)](https://www.campograndenews.com.br/lado-b/consumo/casal-voltou-de-viagem-e-abriu-wine-bar-que-foge-da-frescura-do-vinho)
- [Cantina Masseria (Guia da Semana)](https://www.guiadasemana.com.br/campo-grande/restaurantes/estabelecimento/cantina-masseria)
- [Asti Cucina (Campo Grande News)](https://www.campograndenews.com.br/lado-b/sabor/esquina-vira-pedacinho-da-italia-com-pratos-e-drinks-contemporaneos)
- [Sobaria Arakaki (Campo Grande News)](https://www.campograndenews.com.br/lado-b/descomplica-ai-chef/surpresa-em-esquina-e-um-bom-bife-a-parmegiana-feito-por-um-japones)
- [Foto: Glass of red wine (Wikimedia Commons)](https://commons.wikimedia.org/wiki/File:Glass_of_red_wine.jpg)

---


# sessao-9-crie-uma-skill-no-claude

## 13:59

**Usuário:**

crie uma skill no .claude que faça o grilling comigo e gere a spec após a aprovação:



<pasted_content id="2c8d">
<!-- Prompt de processo, conforme genai/protocolo.md, Etapa 2 (Grilling). -->
<!-- Adaptado dos skills `grilling` e `grill-with-docs` do catálogo mattpocock-skills (productivity/grilling, engineering/grill-with-docs). -->
<!-- Arquivo versionado — não depende de skill instalada: cole o conteúdo abaixo como prompt de sistema em qualquer -->
<!-- ferramenta homologada (§2.1), inclusive via interface web sem CLI/agente. Em modo interface, sem acesso a filesystem, -->
<!-- o autor precisa colar manualmente os trechos de documentação relevantes (ver "Modo interface, sem filesystem" abaixo). -->
<!-- O Prompt fica logo no início do documento, dentro de um bloco de código, para poder ser copiado -->
<!-- com um clique (botão de cópia do GitHub/GitLab) direto para a ferramenta de destino. Usa um bloco -->
<!-- de 4 crases porque o próprio prompt contém, internamente, um exemplo em bloco de 3 crases. -->

## Prompt

````markdown
Considere a seguinte tarefa:

<prompt para o modelo>

Interrogue o autor a respeito da tarefa até chegarmos a um entendimento compartilhado. Mapeie isso como uma **árvore de decisão**: cada decisão se ramifica nas decisões que dependem dela.

Trabalhe a árvore **pergunta a pergunta**. A **fronteira** é toda decisão cujos pré-requisitos já estão resolvidos — as perguntas que dá para fazer *agora*, sem chutar respostas que ainda não foram dadas. Calcule a fronteira inteira, mas faça **uma pergunta por vez**: apresente-a com sua resposta recomendada, espere a resposta do autor, e só então faça a próxima — mesmo que outra pergunta da mesma fronteira já estivesse liberada. Nunca acumule duas perguntas na mesma mensagem.

Se a ferramenta usada tiver suporte a perguntas estruturadas de escolha única (ex.: `AskUserQuestion`), use-a para fazer cada pergunta — a resposta recomendada vira a primeira opção, com a justificativa no campo de descrição. Sem essa ferramenta (modo interface, colado manualmente), use o formato de bloco abaixo, uma pergunta por mensagem:

```
❓ **P1** - **<título da pergunta>**: <corpo da pergunta, pode ter múltiplos parágrafos, incluindo múltiplas opções>

➡️ <sua resposta recomendada>
```

Cada resposta do autor reconfigura a árvore — decisões resolvidas empurram a fronteira adiante e destravam perguntas que dependiam delas. Depois de cada resposta, recalcule a fronteira e escolha a próxima pergunta a fazer. Uma pergunta cuja resposta depende de outra ainda em aberto pertence a mais adiante, não a agora.

Achar **fatos** é seu trabalho, nunca do autor. Quando uma pergunta da fronteira precisar de um fato do ambiente (repositório, documentação do projeto, ferramentas), busque você mesmo — nunca peça ao autor algo que você mesmo pode consultar. Não trave nisso: uma consulta em andamento é um pré-requisito ainda não resolvido, então só as perguntas que dependem dela esperam — faça o resto da fronteira agora. As **decisões** são do autor — coloque cada uma pra ele e espere.

A sessão termina quando a fronteira estiver vazia: todo ramo da árvore de decisão visitado, nada deixado como suposição silenciosa. Não gere a spec até o autor confirmar que chegamos a um entendimento compartilhado — a saída desta etapa é o **Contexto** (perguntas e respostas registradas), que alimenta a Etapa 3 (`genai/prompts/to-spec.md`).

Antes de perguntar algo que a documentação já responde, consulte-a:

- **Modo CLI/agente:** leia `../Documentacao-Biblioteca-NDH` (clone-irmão, §2.3 do protocolo) como parte da busca de fatos acima — nunca pergunte ao autor algo que está documentado.
- **Modo interface, sem filesystem:** você não tem como buscar a documentação sozinho. Peça ao autor, antes da primeira rodada, para colar os trechos relevantes (requisitos, PGCS, decisões já registradas). Se ele não souber quais trechos são relevantes, pergunte por área (regra de negócio? contrato de API? decisão de arquitetura já tomada?) para direcionar o que colar. Não prossiga a entrevista sem esse contexto — interrogar a tarefa sem documentação real produz perguntas genéricas, que é exatamente o que este prompt existe para evitar.
````

## Metadados

| Campo | Valor |
| :---- | :---- |
| **Título** | grill-me-with-docs |
| **Objetivo** | Interrogar a tarefa (padrão Cognitive Verifier) contra o prompt original e a documentação do projeto, até alcançar entendimento compartilhado, antes de gerar a spec. |
| **Ferramenta** | qualquer ferramenta homologada (§2.1) — funciona tanto em modo CLI/agente quanto colado manualmente em interface de chat |
| **Autor** | Fernando Ayach |
| **Revisor** | <preencher na primeira aplicação> |
| **Data** | 19/08/2026 |
| **Versão** | 1.2.1 |

### Contexto da decisão

Combina os skills grilling (motor de entrevista por árvore de decisão) e grill-with-docs (mesma entrevista, com leitura da documentação do projeto) do catálogo mattpocock-skills. Fundidos num único prompt porque o protocolo já exige (§2.3) que o grilling sempre consulte a documentação do projeto via clone-irmão — não existe, neste projeto, uma variante de grilling sem docs.

Revisado para perguntar uma questão por vez, em vez de despejar a fronteira inteira numa única mensagem — ajuste feito depois de constatar, na prática (sessão de grilling da spec `wiki-docusaurus`), que perguntas isoladas encaixam melhor em ferramentas de escolha estruturada (ex. `AskUserQuestion`) e reduzem a carga cognitiva do autor por mensagem.

### Limitações

Em modo CLI/agente, a leitura de documentação é automática (clone-irmão, §2.3). Em modo interface, sem filesystem, a IA não consegue buscar a documentação sozinha — se o autor não colar os trechos relevantes, o grilling interroga a tarefa sem contexto real, o que o protocolo (§2.3) trata como impróprio para prosseguir.

Perguntar uma de cada vez multiplica o número de turnos da entrevista em relação a agrupar a fronteira inteira numa mensagem — trade-off aceito deliberadamente em favor de cada pergunta poder usar UI estruturada e não sobrecarregar o autor com várias perguntas simultâneas.

## Exemplo de saída esperada

Uma sequência de perguntas numeradas (P1, P2, ...), uma por mensagem/interação — cada uma com sua resposta recomendada — seguida da resposta do autor antes da próxima, até a fronteira esvaziar. O registro completo dessa troca vira o campo `contexto_da_decisao` da spec (Etapa 3).
</pasted_content id="2c8d">




<pasted_content id="2c8d">
<!-- Prompt de processo, conforme genai/protocolo.md, Etapa 3 (Gerar e aprovar spec). -->
<!-- Adaptado do skill `to-spec` do catálogo mattpocock-skills (engineering/to-spec) para as convenções deste projeto. -->
<!-- Arquivo versionado — não depende de skill instalada: cole o conteúdo abaixo como prompt de sistema em qualquer -->
<!-- ferramenta homologada (§2.1), inclusive via interface web sem CLI/agente. -->
<!-- O Prompt fica logo no início do documento, dentro de um bloco de código, para poder ser copiado -->
<!-- com um clique (botão de cópia do GitHub/GitLab) direto para a ferramenta de destino. -->

## Prompt

```markdown
Você vai transformar o prompt original da tarefa e o Contexto do grilling (perguntas e respostas já registradas) em uma spec de implementação. NÃO entreviste o autor de novo — sintetize apenas o que já foi discutido e o que você já entende do código do repositório.

Processo:

1. Explore o repositório para entender o estado atual do código, se ainda não entende. Use o vocabulário de domínio do projeto (glossário, PGCS, decisões já registradas) ao longo da spec.

2. Identifique os pontos de teste (seams) pelos quais a funcionalidade será testada. Prefira seams já existentes a criar novos. Use o seam mais alto possível — quanto menos seams espalhados pelo código, melhor; o ideal é um só. Confirme com o autor se esses seams batem com a expectativa dele antes de prosseguir.

3. Escreva a spec seguindo exatamente a estrutura de `templates/spec.md` (Problema, Solução, Histórias de usuário, Decisões de implementação, Decisões de teste — se o artefato for código —, Fora de escopo, Notas adicionais). Preencha também os Metadados (titulo, tarefa, ferramenta, autor, data, versao) e as seções Prompt original e Contexto da decisão.

Regras de conteúdo:

- Histórias de usuário: lista numerada e extensa, cobrindo todos os aspectos da funcionalidade, no formato "Como <ator>, eu quero <funcionalidade>, para que <benefício>".
- Decisões de implementação: **nunca** inclua caminho de arquivo ou trecho de código — eles ficam obsoletos rápido demais para valer a pena registrar numa spec. Exceção: se um protótipo já produziu um trecho que encapsula a decisão com mais precisão do que a prosa consegue (máquina de estados, reducer, schema, formato de tipo), pode ser citado dentro da decisão relevante, com uma nota breve de que veio de um protótipo — cortado só até a parte que carrega a decisão, não uma demo funcional inteira.
- Decisões de teste: descreva o que caracteriza um bom teste para esta tarefa (só comportamento externo, nunca detalhe de implementação), quais módulos serão testados e o precedente no projeto (testes semelhantes já existentes).

Ao final, pergunte ao autor "spec aprovada?". Se não, peça feedback específico e regenere a spec — sem repetir o grilling — incrementando a versão nos Metadados.
```

## Metadados

| Campo | Valor |
| :---- | :---- |
| **Título** | to-spec |
| **Objetivo** | Sintetizar o prompt original (Etapa 1) e o Contexto do grilling (Etapa 2) em uma spec de implementação aprovável, sem reentrevistar o autor. |
| **Ferramenta** | qualquer ferramenta homologada (§2.1) — funciona tanto em modo CLI/agente quanto colado manualmente em interface de chat |
| **Autor** | Fernando Ayach |
| **Revisor** | <preencher na primeira aplicação> |
| **Data** | 18/08/2026 |
| **Versão** | 1.1.1 |

### Contexto da decisão

Adaptado do skill to-spec do catálogo mattpocock-skills. A versão original publica direto num issue tracker com rótulo de triagem — aqui não há issue tracker do processo, então o destino é sempre o arquivo em specs/ (templates/spec.md) no repositório de desenvolvimento. A instrução de citar caminho de arquivo/trecho de código foi mantida como proibição: specs descrevem decisão, não implementação, porque ficam desatualizadas rápido demais se amarradas a código específico.

### Limitações

Não reentrevista o autor — se o grilling (Etapa 2) não tiver coberto uma decisão relevante, a spec sai incompleta e o autor precisa perceber isso na aprovação (gateway "spec aprovada?"), não confiar que o prompt vai perguntar o que falta.

## Exemplo de saída esperada

Ver a estrutura completa em `templates/spec.md`. O resultado deste prompt são os Metadados e todas as seções do template preenchidos — Problema, Solução, Histórias de usuário, Decisões de implementação, Decisões de teste (se código) ou Fora de escopo/Notas adicionais.
</pasted_content id="2c8d">

**Claude:**

_(sem texto)_

---

## 14:16

**Usuário:**

<command-message>grill-to-spec</command-message>
<command-name>/grill-to-spec</command-name>
<command-args>@prompts/criar-prototipo-boracomerfora.md</command-args>

**Claude:**

_(sem texto)_

---

## 14:17

**Usuário:**

uma coisa, não to construindo pra demo final, isso é um protótipo pra eu entender minha própria ideia

**Claude:**

_(sem texto)_

---

## 14:20

**Usuário:**

mantem como esta

**Claude:**

Vou registrar a P14 assim: a cartela é a que o iFood já tem, e o protótipo só avisa que o selo entrou na cartela do restaurante no iFood, sem desenhar a cartela.

A spec está em `specs/prototipo-boracomerfora.md`, com o prompt original completo, o Contexto P1 a P15 e o roteiro manual de teste no navegador.

---

## 14:25

**Usuário:**

pode construir o protótipo seguindo a spec

**Claude:**

Estou separando fotos de comida com licença livre no Wikimedia Commons para salvar junto do protótipo. Os nomes dos 12 restaurantes reais de Campo Grande já estão escolhidos.

Estou montando o `index.html` do protótipo. As 9 fotos já estão salvas localmente.

Agora vou percorrer o roteiro manual da spec no Chrome.

O roteiro automatizado passou nos 11 passos. Falta conferir o visual numa captura de tela.

---

## 14:46

**Usuário:**

atualiza a visão do produto com essa proposta aqui:



<pasted_content id="2c8d">
Acho que essa evolução é muito mais interessante. Você está saindo de uma proposta de descoberta de descontos para uma proposta de descoberta de experiências gastronômicas.

E isso muda bastante o posicionamento do produto.

O desconto deixa de ser o motivo principal para sair de casa e passa a ser um atributo que ajuda a escolher entre experiências.

Eu formularia a proposta assim:
BoraComerFora — Você diz o que está a fim de viver. A gente encontra onde.

A ideia é que a pessoa não precise saber qual restaurante quer visitar. Ela só precisa expressar sua vontade.

Por exemplo:
- "Quero comer uma massa e tomar um vinho com minha namorada."
- "Quero sair com meus amigos, gastar até R$ 50 por pessoa e ficar em um lugar descontraído."
- "Quero almoçar perto de casa, tenho só uma hora e quero comer algo diferente."
- "Quero um lugar aberto, com música ao vivo, para aproveitar a noite."
- "Estou com vontade de comer hambúrguer, mas queria conhecer algum lugar novo."
O produto interpreta a intenção e transforma isso em recomendações contextualizadas.
1. A experiência do produto
Eu imaginaria uma experiência conversacional, com uma interface visual de descoberta.








aurora.ai.kr


Etapa 1 — Conte o que você está a fim de fazer
A tela inicial não deveria parecer um buscador tradicional de restaurantes.

Ela deveria convidar à expressão de intenção.
BoraComerFora

Qual é a sua vontade de hoje?
A gente encontra um lugar que combine com seu momento.
Descreva sua experiência ideal...

Quero jantar com minha namorada, comer uma massa, em um lugar aconchegante e gastar até R$ 120 por pessoa.
  Falar
  Buscar


Ou escolha um momento:
🍻 Com os amigos

❤️ Encontro a dois

🍔 Matar uma vontade

🌳 Sair da rotina



A entrada por voz é especialmente interessante porque reduz o esforço de formular filtros. A pessoa simplesmente conversa.
Etapa 2 — O produto entende o contexto
Aqui entra a inteligência do BoraComerFora.

A partir do texto ou áudio, o sistema extrai:
Dimensão    Exemplo
Comida    Massa italiana
Experiência    Romântica, aconchegante
Orçamento    R$ 120/pessoa
Companhia    Namorada
Horário    Jantar de hoje
Localização    Próximo de mim

E complementa isso com informações contextuais:
- Horário atual e funcionamento.
- Localização e distância.
- Ofertas disponíveis no Comer Fora.
- Características do restaurante.
- Avaliações e fotos.
- Preferências e restrições informadas.
O importante é não limitar a recomendação aos restaurantes com maior desconto. Primeiro precisamos encontrar experiências compatíveis; depois, usar as ofertas como fator de diferenciação.
Etapa 3 — Recomendações que vendem a experiência
Em vez de apresentar uma lista genérica de restaurantes, o sistema explica por que cada lugar combina com o que a pessoa pediu.
3 experiências encontradas
Exemplo ilustrativo

Encontramos lugares para o seu jantar ❤️








peterburg2.ru


1. Noite italiana
Combina muito

Um ambiente intimista, massas artesanais e uma boa opção para um encontro a dois.
🍝 Italiana
🕯️ Aconchegante
R$ 95/pessoa

Benefício Comer Fora disponível
A 2,1 km de você

Ver localização ↗











lelion.istanbul


2. Jantar ao ar livre
Para quem quer aproveitar a noite em um ambiente mais descontraído.
🌳 Ao ar livre
🍷 Casual
R$ 110/pessoa

Benefício Comer Fora disponível

A 3,4 km de você










dolianova-chavenay.fr


3. Trattoria descontraída
Uma alternativa com boa comida e preço mais acessível.
🍝 Italiana
💰 Econômica
R$ 75/pessoa

Benefício Comer Fora disponível

A 1,5 km de você


Ver todos no mapa


Perceba que cada recomendação tem uma narrativa. Não é simplesmente "Restaurante X tem 20% de desconto".

É: "Esse lugar combina com o jantar que você quer ter".

Eu também colocaria uma explicação de compatibilidade, para que a recomendação não pareça uma caixa-preta.
Etapa 4 — Transformar a descoberta em um programa com amigos
Aqui entra uma das funcionalidades mais interessantes: o convite.

A pessoa gostou de algumas opções, mas não quer decidir sozinha.

Ela clica em Convidar para o rolê e gera um link.
Bora jantar hoje?
Compartilhável

Escolhi algumas opções. Qual vocês preferem?
O plano
Hoje

19h30

Orçamento

Até R$ 120/pessoa

Grupo

4 pessoas


Qual experiência você prefere?
Ana

Noite italiana

Jantar ao ar livre

Trattoria descontraída


Pedro

Noite italiana

Jantar ao ar livre

Trattoria descontraída


Você

Noite italiana

Jantar ao ar livre

Trattoria descontraída


Lucas

Noite italiana

Jantar ao ar livre

Trattoria descontraída



Demonstração de votação. Em produção, os votos seriam compartilhados entre os participantes pelo link.
  Copiar convite demonstrativo
O fluxo poderia ser:
1. Uma pessoa descreve o que quer fazer.
2. O BoraComerFora encontra experiências.
3. Ela seleciona duas ou três opções.
4. Compartilha o link no WhatsApp.
5. Os amigos votam sem precisar instalar nada.
6. O grupo escolhe o restaurante.
7. Todos seguem para o fluxo de utilização do Comer Fora.
Isso cria um loop de aquisição: uma pessoa descobre o produto e leva outras pessoas até ele.

2. O que realmente diferencia o produto?
Eu vejo quatro pilares:

Descoberta por intenção

A pessoa não precisa conhecer restaurantes nem navegar por categorias. Ela descreve o que deseja.



Contextualização

As recomendações consideram horário, localização, orçamento, disponibilidade e ofertas.



Experiência, não apenas preço

O sistema recomenda ambientes, ocasiões e momentos, e não somente estabelecimentos com descontos.



Decisão social

A experiência pode ser compartilhada e construída com amigos, familiares ou parceiros.



3. Como eu pensaria a inteligência por trás
Uma coisa importante: não deixaria a IA escolher restaurantes livremente. Ela deve interpretar a intenção, mas as recomendações precisam ser fundamentadas em dados reais.

Minha proposta seria uma arquitetura híbrida:
Entrada do usuário

Texto ou voz


LLM — Interpretador de intenção

Comida, ocasião, orçamento, companhia, preferências


Motor de recomendação
Localização

Distância e região


Horário

Funcionamento


Restaurantes

Cardápio e experiência


Ofertas

Benefícios Comer Fora





Ranking de experiências

Compatibilidade com intenção + contexto + benefício


Experiências recomendadas

Cards, mapa, ofertas e convite compartilhável


Uma ressalva técnica importante: o acesso a dados de restaurantes, funcionamento e ofertas do iFood precisa ser validado. Não presumiria que existe uma API pública que disponibilize tudo isso. Essa disponibilidade pode determinar o escopo do MVP.
4. O MVP que eu construiria
Eu evitaria começar com uma plataforma enorme.
Funcionalidade    MVP
Entrada por texto    Essencial
Entrada por voz    Essencial
Interpretação da intenção com IA    Essencial
Recomendações contextualizadas    Essencial
Ofertas Comer Fora    Essencial
Localização e mapa    Essencial
Compartilhar seleção por link    Essencial
Votação colaborativa    Segunda etapa
Histórico e preferências pessoais    Segunda etapa
Recomendações proativas    Futuro

Uma decisão de produto importante: eu faria a experiência inteira funcionar sem login obrigatório. A pessoa recebe um link, experimenta, descobre lugares e só precisa entrar no iFood quando for utilizar o benefício.
5. Como eu posicionaria o BoraComerFora








jointablefor.com


BoraComerFora
Sua próxima experiência começa aqui.
Você escolhe o que está a fim de viver. A gente encontra o lugar, a oferta e até ajuda a reunir a companhia.
E tem uma coisa que eu gostaria de destacar para sua proposta no iFood:

O produto não compete com o delivery. Ele ajuda o iFood a participar de mais momentos de consumo.

Hoje, quando alguém pensa em pedir comida, lembra do iFood. O BoraComerFora quer fazer com que, quando alguém pense em sair para comer, também lembre do iFood.

Essa é uma proposta de expansão de comportamento, não apenas de descoberta de uma funcionalidade.

Minha sugestão é que você defenda três hipóteses de negócio:
1. Descoberta: recomendações por intenção aumentam a descoberta de restaurantes e ofertas.
2. Aquisição: links compartilháveis fazem usuários que não conhecem o Comer Fora chegarem à funcionalidade.
3. Incrementalidade: a experiência incentiva saídas que possivelmente seriam substituídas por pedidos de delivery ou nem aconteceriam.
A terceira é especialmente importante: não basta gerar utilização de descontos. O ideal é gerar novas ocasiões de consumo no ecossistema iFood.
</pasted_content id="2c8d">

**Claude:**

_(sem texto)_

---

## 14:50

**Usuário:**

atualiza o prototipo novo com base nessa visão

**Claude:**

Protótipo reescrito. Agora vou testar no Chrome.

---

## 15:09

**Usuário:**

achei legal, só troca o design para não ser que nem do ifood. Atualize a spec de acordo

**Claude:**

Vou aplicar uma identidade própria, com cara de "rolê à noite": roxo-noite como cor principal, tangerina como destaque, fundo creme, botões em pílula e fonte arredondada.

---

## 15:13

**Usuário:**

tive uma ideia, faz o design da busca de restaurante que nem o do tiktok, pra eu ir scrollando sabe?

**Claude:**

A foto do prato feito, em tela cheia, mostra o rosto de uma pessoa real. Vou trocar por outra foto.

Agora vou conferir rapidamente, em tela cheia, as fotos de todos os restaurantes.

---

## 15:23

**Usuário:**

a visão do produto está atualizada?

**Claude:**

Quase. A visão (`descoberta/visao-produto-boracomerfora.md`, v2) cobre o novo posicionamento e o fluxo, mas ficou para trás em duas mudanças que você pediu depois, para o protótipo:

1. **Feed no estilo TikTok:** a Etapa 3 ainda fala em "cards" com as recomendações. Não menciona o feed vertical em tela cheia, a curtida (❤️) para montar o convite nem a tela "Entendi assim" que abre o feed. O diagrama da arquitetura também termina em "cards".
2. **Identidade visual própria:** a visão não diz que o BoraComerFora tem marca própria, separada da do iFood. Isso pesa no posicionamento: é um produto com cara própria que leva ao iFood, e não uma tela do app.

Tem também um ponto que já estava lá e que talvez valha revisar. A visão põe a **votação colaborativa na segunda etapa**, mas o protótipo já a inclui porque ela faz parte do fluxo da Etapa 4. Ou a votação sobe para o MVP, ou fica registrado que o protótipo a antecipa.

Quer que eu atualize a visão para a v3 com os itens 1 e 2? Para a votação, me diga se ela sobe para o MVP ou se continua na segunda etapa e eu só anoto que o protótipo a antecipa.

---

## 15:25

**Usuário:**

sim, atualiza. A votação na minha opinião não entra no MVP. A persona de casal por exemplo são 2 pessoas, tem personas que vão sozinhas também.

**Claude:**

Agora vou atualizar a visão.

---

## 15:27

**Usuário:**

faz commit, como está agora

**Claude:**

Fiz os commits na `main`, como no histórico do repositório. A árvore de trabalho ficou limpa e não fiz push.

- **`9d1ef4d` Produto: visão v3, protótipo BoraComerFora e skill grill-to-spec:** a visão de produto, que você tinha movido de `produto/` para `descoberta/`, o protótipo com as fotos e os créditos, a spec v3, o prompt de criação do protótipo e a skill `.claude/skills/grill-to-spec`.
- **`e78a6f3` Diário: sessões 6, 8 e 9:** separei o diário num commit próprio, como você costuma fazer.

---


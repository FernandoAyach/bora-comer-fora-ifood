# sessao-1-so-outra-coisa-se-tiver

## 13:32

**Usuário:**

só outra coisa, se tiver coisas faltando, por exemplo, quais ferramentas eu usei e o porque, elicite comigo e documente a decisão

**Claude:**

Já li o case, os relatórios, as decisões, as specs e a configuração. Faltam três coisas que não estão escritas no repositório: o link publicado e o porquê de algumas ferramentas.

Não consegui pegar a URL (o wrangler está deslogado) e ela não veio na resposta, então o README sai com um placeholder. Agora vou registrar a decisão de ferramentas e escrever o README.

Criei o `README.md` na raiz do repositório. Também registrei uma decisão nova, `docs/decisoes/decisao-ferramentas.md`, com o porquê de cada ferramenta, montado a partir das suas respostas. Os dois arquivos ainda não foram commitados.

**Como o README está organizado:**
1. **A solução:** link, descrição do BoraComerFora, o que é simulado e a tabela de métricas com metas e pisos, mais a tese dos 10%.
2. **Pesquisa e causa raiz:** as pesquisas feitas, o resultado do survey (H1 a H3) e a conclusão de que o problema principal é a Descoberta. Depois, o caminho de "Kit + QR, descartado" até o BoraComerFora.
3. **Processo:** os três pontos que o case pede para o slide:
   - **Prompts:** os prompts versionados, a skill `grill-to-spec`, o prompt do produto em `src/worker/recomendar.ts` e o hook que grava o diário.
   - **APIs e ferramentas:** resumo em tabela, que aponta para a decisão nova.
   - **Riscos e mitigações:** os riscos que valem para o produto publicado.
4. **Organização do repositório:** árvore de pastas, ordem de leitura sugerida e como rodar localmente.

Cada seção aponta para o documento de origem, e os dois arquivos terminam com a tabela de histórico de versão.

**Falta uma coisa:** o link da solução. Ele não veio na sua resposta, e não consegui descobrir pelo terminal porque o wrangler está deslogado. O README está com `<LINK DO WORKERS.DEV>` em dois lugares: me mande a URL que eu troco.

Quer que eu faça o commit na main?

---

## 13:40

**Usuário:**

consegue trocar o ícone que aparece no site pela logo do sistema?

**Claude:**

A logo inteira tem 389 × 96 px e ficaria ilegível no tamanho de uma aba. Por isso vou recortar só o ícone quadrado da esquerda (o prato com o garfo).

O recorte ficou certo. Agora coloco o ícone no `index.html`:

---

## 13:42

**Usuário:**

faz o commit e push

**Claude:**

The pre-commit hook ran the full check; let me confirm the result.

---

## 13:44

**Usuário:**

mudei ja, faz commit e push

**Claude:**

_(sem texto)_

---

## 13:50

**Usuário:**

coloca a logo e as fotos que eu adicionei no repo no readme do projeto

**Claude:**

Por fim, coloco a pasta nova na árvore e uma linha no histórico de versão, depois faço o commit e o push.

---

## 13:58

**Usuário:**

tira da documentação esses [certeza], [especulando] e menções feitas a mim, tipo: Limitações assumidas pelo Fernando. Fala literalmente: Limitações assumidas

**Claude:**

Agora aplico as trocas com um script de substituições exatas. Se algum trecho não for encontrado, o script avisa e não grava nada.

---

## 14:04

**Usuário:**

quero que reformule a maneira como o plano-teste-boracomerfora ta estruturado. Preciso de um documento que transmita uma visão de negócio, mostrando: resultados locais feitos com a ferramentas (métricas), seja bem conciso e direto, explicando: como o teste foi feito, quais métricas e porquê, resultados (vamos usar GQM para descrever o experimento). Ai, traz o valor que isso traz pro ifood e para quem usa o app, tanto pro cliente como pro restaurante, mas ressaltando que é mais pro cliente mesmo. E aí traz uma projeção de aumento de usuários, assumindo as limitações que temos.

**Claude:**

Agora preciso dos resultados reais. Vou ver qual rota de métricas o Worker expõe e consultar o link publicado.

Agora ajusto os links de outros documentos que apontavam para seções que deixaram de existir.

---

## 14:10

**Usuário:**

de onde tirou isso? o BoraComerFora responde por cerca de 10% do crescimento pedido pelo briefing se o iFood semear o link para 20% do público

Outra coisa, um diferencial do app é que ele foca na experiência de sair para fora, não é simplesmente mostrar os descontos. Mude o nome da pasta para "visao-de-negocio", assim como o arquivo .md.

**Claude:**

Essa frase vem da **tese que você aprovou em 28/11** ("Vamos usar essa tese."), registrada em `docs/decisoes/decisao-teste-boracomerfora.md`, na seção "Tese adotada". A origem é o cálculo reverso da seção 6.2 da versão anterior do plano, que respondia à sua pergunta: "Qual seria o compartilhamento e conversão desejada?" para a meta de +2,5 mi.

**A conta:**
- **Público-alvo:** jovens de 18 a 24 anos no Brasil (IBGE) × 40% que usam o iFood × 86% que não conhecem o Comer Fora = 7,3 mi.
- **Sementes:** 20% desse público recebe o link "de primeira mão" por ano, ou seja, 1,46 mi.
- **Taxas:** M1 = M2 ≈ 17%, K = 2 e M3 = 20%. Isso dá cerca de 420 mil pessoas por ano abrindo a explicação do Comer Fora.
- **Ativos:** 30% delas viram usuários ativos, cerca de 126 mil por ano. Em 2 anos são 252 mil, cerca de **10% dos +2,5 mi**.

Recalculei agora e a conta fecha. Só que os **20% de sementes e os 30% de ativação são premissas, não dados**. No texto novo, "se o iFood semear o link para 20% do público" faz isso soar mais firme do que é. Vou deixar explícito que é premissa.

Agora o diferencial e a mudança de nome:

O diferencial também deve aparecer na descrição do produto no README. Vou ver como está esse trecho:

---

## 14:12

**Usuário:**

Retire esses metadados do começo do documento, do tipo: 

<pasted_content id="50e0">
- **Data:** 27/11/2026, respostas de 10:17 a 15:37.
- **Base:** 143 respostas. As 3 primeiras (10:17 a 10:34) são anteriores à rodada principal e podem ser testes de validação. Tirá-las não muda nenhuma conclusão (os números com 140 estão no fim).
- **Usuários do iFood:** 133. Exclui os 10 que marcaram "Não uso o iFood" e inclui os 6 que "têm o app, mas não pedem".
- Critérios definidos antes em [decisao-survey.md](decisao-survey.md). Plano em [survey-descoberta.md](survey-descoberta.md).
- Intervalos de confiança de 95% (IC) pelo método de Wilson. Valem como se fosse amostra aleatória, o que **não é** (ver Limitações).
</pasted_content id="50e0">

, para todos os documentos. Já temos o historico de versão para isso

**Claude:**

Você já tinha limpado a análise do survey, a visão de produto e o relatório. Removo o bloco de metadados do topo dos outros documentos:

---

## 14:13

**Usuário:**

faz o commit e push

**Claude:**

O arquivo antigo `plano-teste-boracomerfora.md` aparece de novo, mesmo depois da renomeação. Vou ver o que é:

O editor recriou o arquivo no caminho antigo às 14:10, porque ele estava aberto na IDE. Antes de decidir o que fazer, comparo com o arquivo novo:

A cópia antiga não tem nada que o arquivo novo não tenha. É a versão de antes do diferencial e da mudança de nome. Vou removê-la, assim o commit registra a renomeação como renomeação:

---

## 14:17

**Usuário:**

Precisamos revisar as decisões. Para cada decisão, deve haver no máximo 1pg de documento. Tem o nome da decisão, a data e o autor. Depois qual o contexto da decisão, ai a decisão em si e o por quê. Por fim, as alternativas consideradas e os trade-offs.

**Claude:**

Leio as duas decisões que ainda não li na versão atual:

Agora reescrevo as cinco decisões no formato pedido. As tabelas de histórico de versão continuam como estão, cada uma com uma linha nova no fim.

Os corpos ficaram entre 340 e 430 palavras, sem contar o histórico: cerca de uma página cada. Agora confiro os links que apontavam para seções que deixaram de existir:

---

## 14:18

**Usuário:**

quero que revise comigo cada porque e cada decisão, me entreviste

**Claude:**

_(sem texto)_

---

## 14:19

**Usuário:**

se não eu tivesse tanto tempo pra elicitar as respostas, descartaria o survey, mas como tinha a faixa de 26 - 30, tinha tempo hábil, além do fato que me ajudaria muito na definição do problema, que é o mais importante

**Claude:**

Anotado. O custo era o tempo para coletar respostas. Como o prazo ia de 26 a 30/11, havia folga, e definir bem o problema valia mais do que começar a construir um dia antes.

**Pergunta 2:** no documento, eu coloquei **entrevistas em profundidade** como alternativa considerada. Só que fui eu que acrescentei isso: não está em nenhuma conversa sua.

Você chegou a pensar em outra forma de validar, como entrevistas, observar pessoas num restaurante ou olhar dados públicos? Ou a comparação real foi só entre o survey e seguir com as conversas com amigos?

---

## 14:19

**Usuário:**

só entre survey e seguir com as conversas

**Claude:**

_(sem texto)_

---

## 14:21

**Usuário:**

sabia, talvez poderia ter colocado em grupos do facebook também para diminuir o viés, confesso isso agora, mas por conveniencia fui nos grupos e nas redes sociais que eu já uso. Não uso facebook.

**Claude:**

_(sem texto)_

---

## 14:22

**Usuário:**

grupos no whatsapp e no meu stories do instagram

**Claude:**

Fechado. Atualizo a decisão 1 e corrijo os canais de divulgação em todos os documentos:

---

## 14:22

**Usuário:**

o post confirmou, o R1 já pesava. Não adianta eu propor algo que já existe e até faz melhor do que eu tava pensando

**Claude:**

_(sem texto)_

---

## 14:23

**Usuário:**

O convide por si só não ajuda tanto na descoberta, a não ser que o iFood divulgasse. O kit era a porta de entrada para usuários que fariam o compartilhamento

**Claude:**

Isso liga a decisão 2 à tese do teste. Sozinho, o convite não tem como começar: alguém precisa receber o link primeiro, e esse é o papel das "sementes" na projeção. No Kit + QR, quem recebia era o cliente no salão. No BoraComerFora, passou a depender do iFood divulgar o link. Registro isso na decisão:

---

## 14:26

**Usuário:**

o BoraComerFora não aposta na ideia de você conhecer o ComerFora, ele aposta na experiência de querer sair para comer, que por sua vez é apoiada pelo desconto do ComerFora. isso permite que os usuários conheçam a funcionalidade e possam começar a utilizá-la, além do fato de compartilhar com os amigos, dado que geralmente sair pra comer envolve um contexto social, ainda mais em ofertas de pague 1 e leve 2

**Claude:**

Isso muda o centro do "Por quê": a pessoa não precisa conhecer o Comer Fora para usar o BoraComerFora. Ela chega querendo sair para comer e descobre o Comer Fora no caminho. O convite vem naturalmente, porque sair para comer costuma ser social, ainda mais com ofertas de 2 por 1.

**Pergunta 2:** a primeira versão tinha o **selo por indicação**, ideia sua: quem leva um amigo ganha um selo na cartela do restaurante. Ele saiu na versão 4 da visão de produto. Eu registrei como motivo "exigia check-in e regras antifraude; saiu para simplificar", mas isso é interpretação minha.

Por que você tirou o selo?

---

## 14:27

**Usuário:**

Foquei no MVP mesmo da experiencia e ficaria muito mockado se fizesse, como você falou. Fica como pendencia da aplicação

**Claude:**

_(sem texto)_

---

## 14:29

**Usuário:**

Acredito que sim. Falar o que quer traz uma experiência mais personalizada por parte do usuário. O convite é um complemento né, não pesa tanto, mas ajuda a ter mais pessoas conhecendo o Comer Fora

**Claude:**

_(sem texto)_

---

## 14:31

**Usuário:**

(b), põe a experiência no critério de decisão

**Claude:**

Antes de propor o critério, vejo quais eventos o app já registra. Assim sei o que dá para medir sem mexer no código:

---

## 14:32

**Usuário:**

vai rodar hoje, antes da apresentação

**Claude:**

_(sem texto)_

---

## 14:35

**Usuário:**

Construção: fui direto no Claude Code, pois pago a assinatura e é muito bom para codificação
Hospedagem: fui direto na Cloudflare, pois já tinha usado e ja possibilitaria: rate limiting, disponibilização de graça, acompanhamento de métricas, CI/CD junto ao github, banco de dados. Dessa forma, precisaria só me preocupar com o frontend no protótipo.
LLM: fui direto no openrouter para deixar flexivel a troca do modelo.

**Claude:**

_(sem texto)_

---

## 14:38

**Usuário:**

faz o ajuste da M3 e depois commit e push

**Claude:**

Primeiro o teste, para fixar a regra: a M3 passa a ter uma taxa por sessão, e a mesma sessão abrindo duas vezes conta uma.

Os dois testes falham como esperado. Agora o código:

---

## 14:41

**Usuário:**

vamos criar um documento específico para riscos. Ai sempre anotamos uma mitigação para cada um, tirei da visão do produto esses aqui:



<pasted_content id="50e0">
- **O compartilhamento é uma hipótese.** Ninguém testou se as pessoas mandam esse link no grupo. Se os amigos votam também não foi testado, e isso fica para a segunda etapa.
- **O app já filtra por ocasião** ("romântico", "ao ar livre", "pra brindar"). Na v2, o diferencial é a intenção em linguagem natural somada à explicação da compatibilidade e ao compartilhamento. Um filtro de ocasião sozinho não diferencia.
- **Acesso aos dados do iFood.** Restaurantes, funcionamento e ofertas não têm API pública garantida. Isso pode limitar o MVP.
- **Qualidade da interpretação.** O LLM pode entender errado a intenção. A explicação de compatibilidade ajuda a pessoa a perceber o erro e corrigir.
- **A curadoria é manual.** Funciona na demo, mas para escalar depende do iFood.
- **O resgate no caixa é uma premissa externa.** O Reclame Aqui mostra cupons que não validam, e isso depende do iFood.
- **Incrementalidade é difícil de provar.** Medir se a saída substituiu um delivery ou não teria acontecido exige um desenho de experimento.
</pasted_content id="50e0">

**Claude:**

Agora o README passa a apontar para o documento novo, no lugar da tabela repetida:

---

## 14:44

**Usuário:**

estão boas

**Claude:**

Vou trocar a situação "Proposta" por "Pós-MVP": as mitigações foram aprovadas, mas só valem depois do MVP.

---

## 14:45

**Usuário:**

faz o commit e push

**Claude:**

_(sem texto)_

---

## 14:59

**Usuário:**

Gostaria de revisar cada mitigação de risco que elicitamos. Me entreviste

**Claude:**

_(sem texto)_

---

## 15:00

**Usuário:**

Eu considereria esses pontos, mas também porque como a experiência de sair fora é geralmente social, o compartilhamento se torna parte da jornada, que o aplicativo absorve

**Claude:**

_(sem texto)_

---

## 15:02

**Usuário:**

eu incluiria os 3

**Claude:**

_(sem texto)_

---

## 15:02

**Usuário:**

aceito no MVP, registra como pendência pós-MVP

**Claude:**

_(sem texto)_

---

## 15:03

**Usuário:**

instrução no prompt, só citar características do catálogo

**Claude:**

_(sem texto)_

---

## 15:04

**Usuário:**

junta os dois num risco só

**Claude:**

_(sem texto)_

---

## 15:05

**Usuário:**

sugere um texto curto

**Claude:**

_(sem texto)_

---

## 15:06

**Usuário:**

sim, vou usar, segue pro R7

**Claude:**

_(sem texto)_

---

## 15:07

**Usuário:**

cita como mitigação parcial

**Claude:**

_(sem texto)_

---

## 15:10

**Usuário:**

diz explicitamente que os números são brutos

**Claude:**

_(sem texto)_

---

## 15:11

**Usuário:**

(a) janela de tempo, vou rodar o login

**Claude:**

_(sem texto)_

---

## 15:11

**Usuário:**

mantém os 50% como estimativa declarada

**Claude:**

_(sem texto)_

---

## 15:12

**Usuário:**

5 dolares é o teto

**Claude:**

Antes de seguir, confiro se é verdade que, ao bater o teto, a tela pede para tentar de novo:

---

## 15:15

**Usuário:**

(b) acrescenta os dois avisos

**Claude:**

Primeiro vejo onde fica o texto da tela inicial:

A regra de CSS não entrou, porque `.botao-principal {` aparece mais de uma vez no arquivo. Coloco a regra logo depois de `.nota` e termino o script do Forms:

---

## 15:18

**Usuário:**

faz o commit e push

**Claude:**

_(sem texto)_

---

## 15:29

**Usuário:**

atualize o prompt de recomendar no padrão em que estou seguindo para os meus prompts. Primeiro, coloque-o na pasta de prompts e linke ele no recomendar.ts. Segundo, utilize tags para separar conteudo e instrução. Terceiro, explicite exatamente o json esperado para o LLM no prompt

**Claude:**

Agora escrevo o arquivo do prompt:

O exemplo tinha dois erros: o Pastel do Japonês fecha às segundas, e "depois da aula" não cita um lugar, então o `onde` deveria ser `null`. Corrijo:

Agora o `recomendar.ts` passa a carregar o prompt do arquivo, e a mensagem do usuário ganha as tags:

Os testes passam. Falta um teste que garanta que o prompt montado não vaza o histórico de versão nem deixa marcadores `{{...}}` sem substituir. Vejo como o fake recebe as chamadas:

O corpo da requisição já foi lido pelo fake. No teste, troco por uma implementação que guarda uma cópia antes de responder:

O Workers não deixa ler o corpo fora do contexto da requisição. Leio o JSON dentro da própria implementação:

O build empacota o prompt dentro do Worker, e os 50 testes da API e os 17 de ponta a ponta passam. Por último, atualizo o README, que ainda diz que o prompt do produto fica no código:

---

## 15:34

**Usuário:**

cade a tag de pedido? Outra coisa, precisa ter uma descrição para evitar prompt injection no pedido

**Claude:**

Agora o `recomendar.ts` passa a montar as duas mensagens a partir do arquivo:

O erro estava na expressão do próprio teste, que esquecia a linha "Origem". A mensagem está certa. Corrijo:

Tudo passou: os 50 testes da API e os 17 de ponta a ponta. Prompt injection é um risco que faltava no documento de riscos, então acrescento como R13 e atualizo o README:

---

## 15:35

**Usuário:**

sim

**Claude:**

_(sem texto)_

---

## 15:44

**Usuário:**

2 riscos que me vieram agora:

1) e se a pessoa ver o desconto e fechar o app na hora sem ir pro Comer Fora. As vezes ela não sabe que é via ifood o desconto.
2) e se o catálogo aumentar? extrapola o contexto do modelo

**Claude:**

Antes de propor mitigações, vejo como o card mostra o benefício hoje e meço o tamanho atual do catálogo no prompt:

---

## 15:49

**Usuário:**

sim

**Claude:**

_(sem texto)_

---

## 15:51

**Usuário:**

ja fiz 1 e 2. Vou publicar o app pra teste às 18:00 de campo grande

**Claude:**

Anoto o início da janela: 18:00 em Campo Grande, que no D1 é 22:00 UTC. Antes, confiro se o login funcionou e se consigo consultar o banco:

O login funcionou e consigo ler o D1. Até agora, antes da janela, há 7 sessões com feed, 2 compartilhamentos e 3 convidados, todos seus.

Registro a janela na visão de negócio:

---

## 15:53

**Usuário:**

tenho pouco tempo, pois preciso entregar tudo hoje, então vamos fazer das 17:00 - 20:00.

**Claude:**

_(sem texto)_

---


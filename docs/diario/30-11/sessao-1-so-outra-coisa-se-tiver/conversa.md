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


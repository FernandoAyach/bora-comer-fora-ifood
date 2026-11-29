# BoraComerFora: revisão de riscos e plano de teste com usuários

- **Data:** 28/11/2026
- **Status:** **aprovado** em 28/11. A decisão está em [decisao-teste-boracomerfora.md](../../decisoes/decisao-teste-boracomerfora.md).
- **Base:** [visão de produto v5](../../descoberta/visao-produto-boracomerfora.md), [decisão do BoraComerFora v3](../../decisoes/decisao-solucao-boracomerfora.md), [spec da versão funcional v9](../../../specs/versao-funcional-boracomerfora.md) e o código em `src/` (commit `5e639f3`).
- **O que está publicado:** o Worker `bora-comer-fora-ifood` no `workers.dev`. A pessoa escreve ou fala o que quer viver, o LLM interpreta ("Entendi assim") e monta um feed de até 8 experiências a partir de 24 restaurantes reais de Campo Grande com ofertas simuladas. A pessoa curte de 1 a 3 lugares, monta o convite e o compartilha. O amigo abre o link sem login e pode abrir a explicação do Comer Fora. Não há selo, check-in nem saída para o iFood.

Rótulos de confiança: [certeza] vem do código ou de documento do repositório, [acho que sim] é inferência forte e [especulando] é palpite.

## 1. Revisão dos riscos

Vários riscos foram levantados para versões que mudaram depois. A tabela diz o que vale para o produto publicado hoje.

| Risco | Situação hoje | Por quê |
|---|---|---|
| **R1. Adoção pelo restaurante** | **Muda de forma.** Não é risco do teste | O produto não pede nada ao restaurante: o catálogo é curado à mão [certeza, spec P2]. O risco passa a ser de escala: sem adesão ao Comer Fora e sem os dados do iFood, não há ofertas reais para mostrar. Vale ouvir o contato dono de restaurante sobre isso (seção 3.3) |
| **R2. O kit chegar ao salão** | **Não se aplica** | Era do Kit + QR, que foi descartado. O iFood já entrega o kit [certeza, post de 26/11] |
| **R6. Resgate falha no caixa** | **Premissa externa**, igual antes | O teste não chega ao caixa, porque não há saída para o iFood [certeza, spec v7]. Fica declarado na apresentação |
| **R8. Canibalização** | **Fora do produto atual** | Nasceu do selo por indicação, que saiu na visão v4 [certeza, decisão v3]. Volta se o selo voltar |
| **Fraude de selos** | **Não se aplica** | Sem selo e sem check-in, não há o que fraudar. O abuso que sobra é de custo do LLM, coberto pelo rate limit de 10 buscas por minuto por IP e pelo teto de gasto na chave do OpenRouter [certeza, spec P15] |
| **Compartilhamento é hipótese** | **É o risco principal do teste** | É exatamente o que a métrica 1 mede. Ninguém ainda mandou o link para um grupo de verdade |
| **Ofertas inventadas em restaurantes reais** | **Mitigado, mas ainda é risco** | Há aviso "Dados simulados: ofertas e preços não são reais" em todas as telas, na prévia do link e na gaveta do Comer Fora [certeza, código]. Porém, num grupo de WhatsApp, o convidado pode ler só a prévia e ir ao restaurante esperando o 2 por 1 [acho que sim]. Mitigação no teste: avisar no texto de recrutamento que é um protótipo com ofertas fictícias |
| **Qualidade da interpretação do LLM** (novo) | **Risco do teste** | Se o "Entendi assim" erra, o feed perde sentido. Medir na sessão moderada (seção 3.2) |
| **Medição contaminada** (novo) | **Risco do teste** | Os testes do próprio Fernando entram na contagem [certeza, spec]. O ID de sessão é por aba, então a mesma pessoa em duas abas conta duas vezes. Um criador que abre o próprio link em outro aparelho conta como convidado [certeza, código: o navegador lembra os convites criados só localmente]. Mitigação na seção 4 |

## 2. As três métricas

As três estão explícitas na visão v5 e implementadas em `/metricas` [certeza, `src/worker/metricas.ts`].

| # | Métrica | Fórmula (como o código calcula) | Quando o evento conta |
|---|---|---|---|
| M1 | **Taxa de compartilhamento** | sessões com `convite_compartilhado` ÷ sessões com `feed_exibido` | Quando a folha nativa de compartilhar termina sem cancelar, quando a pessoa copia o link ou quando toca no botão do WhatsApp. O toque no WhatsApp conta mesmo que a mensagem não seja enviada [certeza, `PlanoDoConvite.tsx`] |
| M2 | **Conversão do link compartilhado** | sessões de convidados que abriram o convite e depois abriram o Comer Fora daquele convite ÷ sessões de convidados que abriram o convite | Aberturas feitas pelo criador, no mesmo navegador, ficam de fora |
| M3 | **Aberturas da explicação do Comer Fora** | total, separado entre "do feed" e "do convite" | Abrir a gaveta do Comer Fora |

**Definição do Fernando (28/11, 19:43):** "seria que um amigo que eu compartilhei acessou o ifood, sabe? é diferente eu ter somente a métrica de abrir". Então:
- **M3 (abertura)** é qualquer pessoa que segue para o Comer Fora. Mede interesse.
- **M2 (conversão)** é só o **amigo que chegou pelo link compartilhado** seguindo para o Comer Fora. Mede o efeito da indicação.

**Como o código já atende isso** [certeza, `metricas.ts` e `eventos.ts`]:
- **Quem compartilhou já vai no link.** Cada convite tem um ID próprio, o link é `/c/<id>`, e o evento do amigo leva esse ID. Isso cumpre o papel do `?ref=`, sem mudar código.
- **O criador já sai da conversão.** O navegador dele lembra os convites que criou, e a abertura feita por ele é marcada e excluída da M2.
- **O que ainda não fica marcado** é se o criador abrir o próprio link em *outro* aparelho: nesse caso, conta como amigo.

**Limitações assumidas pelo Fernando (28/11, 19:44):** "Essa conversão já acontece por meio do link de convite. O viés é que pode ser eu mesmo quem clicou no convite, mas fica de viés assumido. O limite de não conectar com o ifood é assumido e é limitação do desafio"
- **Viés de autoclique:** quem compartilhou pode abrir o próprio convite e inflar a M2. O código já tira esse clique quando ele acontece no mesmo navegador que criou o convite, pelo localStorage [certeza]. Sobra o caso de outro aparelho ou de uma aba anônima, que fica como viés assumido.
- **Sem integração com o iFood:** é uma limitação do desafio. O evento medido é a abertura da explicação do Comer Fora (`comer_fora_clicado`), não o acesso ao app nem o resgate. O teste vê a intenção, não o uso [certeza].

## 3. Plano de teste

**Decisões do Fernando (28/11, 19:46):** "vou publicar para várias pessoas, que nem no survey." Sobre o botão para o iFood: "não, para não confundir o usuário, afinal, a oferta é ficticia." E o público é "primordialmente de campo grande". Por isso:
- **A frente B (aberta) é a principal.** Ela dá os números.
- **A M2 continua medida por proxy:** o amigo abrir a explicação do Comer Fora. Não haverá botão para o iFood.
- **A moderada (A) encolhe** para 2 ou 3 pessoas. Ela serve para o feedback qualitativo e para checar a interpretação do LLM, que os números não mostram [acho que sim].
- **A conversa com o restaurante (C) fica opcional.** Ele não é usuário do produto e não entra nas métricas. Vale só se ele estiver à mão, como sinal sobre a escala (R1) [acho que sim].

### 3.1 Público e recrutamento

| Frente | Quem | Quantos | Como recrutar |
|---|---|---|---|
| **B. Aberta (principal)** | Quem estiver nos grupos onde o survey circulou, com peso em Campo Grande | Meta de **100 sessões com feed** e **30 convidados** abrindo convites. Mínimo aceitável: 30 sessões e 10 convidados [especulando: abaixo disso, 2 ou 3 pessoas decidem a taxa] | Mensagem nos mesmos grupos de WhatsApp e Facebook do survey, com o link, a frase "é um protótipo, as ofertas são fictícias" e o pedido "se curtir, manda para quem você sairia" |
| **A. Moderada (apoio)** | Jovens de 18 a 24 anos que usam o iFood | **2 ou 3 pessoas** (U1 a U3), cerca de 15 min cada | Amigos e colegas, presencial ou por videochamada |
| **C. Restaurante (opcional)** | O contato dono de restaurante | 1 conversa, 10 min | Direto com ele |

Nenhum dado pessoal: os participantes são U1, U2 etc. O pedido escrito no app não é salvo nos eventos [certeza, spec]. Nas anotações, registre só o comportamento e frases sem nome.

### 3.2 Feedback da frente B

Hoje não existe pedido de feedback dentro do app [certeza, código]. Recomendo um **Google Forms anônimo de 4 perguntas**, enviado junto com o link, que reaproveita o padrão do `criar-formulario.gs` do survey [acho que sim]:
1. "Conseguiu achar um lugar que combinasse com o que você queria?" (sim, mais ou menos, não)
2. "Mandou o convite para alguém?" (sim, não; se não, por quê?)
3. "De 0 a 10, quanto você usaria de novo?"
4. "O que faltou?" (aberta)

**Script pronto:** [criar-formulario-feedback.gs](criar-formulario-feedback.gs) cria o Form com essas perguntas, mais a faixa etária, a cidade e a quinta pergunta opcional da seção 7.

A pergunta 2 cruza com a M1: se muita gente disser "mandei" e a M1 for baixa, o evento de compartilhamento está perdendo casos.

### 3.3 Roteiro da sessão moderada (frente A, 15 min)

1. **Contexto:** "É um protótipo que ajuda a decidir onde sair para comer. As ofertas são fictícias. Pense em voz alta."
2. **Tarefa 1:** "Peça ao app uma saída que você faria este fim de semana." O "Entendi assim" acertou? Anote acerto, acerto parcial ou erro.
3. **Tarefa 2:** "Monte um convite para quem você iria." Ela consegue sem ajuda?
4. **Perguntas:** "Você mandaria esse link no seu grupo? Por quê?", "O que você usaria hoje no lugar disto?" e "O que faltou?"

### 3.4 Conversa com o restaurante (frente C, opcional)

Mostre um convite e a gaveta do Comer Fora e pergunte: "Se um cliente chegasse por um link desses, isso te faria aderir ao Comer Fora?" e "O que te preocupa em aparecer num link desses?". É n=1 e serve como sinal, não como prova [certeza].

## 4. Como medir na Cloudflare

A instrumentação já existe: os eventos ficam no D1 `bora-comer-fora-eventos` e a página `/metricas` calcula as três métricas [certeza]. Falta só isolar a janela do teste, porque `/metricas` soma tudo desde o começo, inclusive os testes do Fernando.

**Recomendado (sem mudar o código):** anote a hora de início da divulgação e rode a consulta só nessa janela. O `criado_em` está em UTC, então 09:00 de Campo Grande (UTC-4) equivale a 13:00 UTC.

```bash
npx wrangler d1 execute bora-comer-fora-eventos --remote --command "SELECT evento, criador, COUNT(*) AS eventos, COUNT(DISTINCT sessao) AS sessoes FROM eventos WHERE criado_em >= '2026-11-29 13:00:00' GROUP BY evento, criador"
```

Com essas contagens:
- **M1** = sessões de `convite_compartilhado` ÷ sessões de `feed_exibido`;
- **M2** = a consulta de conversão de `metricas.ts`, com o mesmo filtro de data;
- **M3** = total de `comer_fora_clicado`, separado entre com e sem convite;
- **K (métrica do teste, derivada)** = sessões de convidados com `convite_aberto` (criador = 0) ÷ sessões com `convite_compartilhado`. Diz quantos amigos abrem cada convite e alimenta a projeção. Sai da mesma consulta, sem código novo.

**Regras para não contaminar:** o Fernando não usa o link durante a janela, ou usa sempre o mesmo navegador.

## 5. Metas, com embasamento

Não existe benchmark público para "convite de saída gastronômica em grupo de WhatsApp". As referências mais próximas são de programas de indicação e de cliques em mensagens de WhatsApp, e cada fonte define as taxas de um jeito. Por isso, servem como faixa, não como alvo exato [certeza, as próprias fontes alertam para isso].

| Referência | Número | Fonte |
|---|---|---|
| Taxa de compartilhamento em programas de indicação, por setor | 4,8% (B2B) a 20,8% (automotivo); vestuário 5,2% | [Extole](https://docs.extole.com/guides/dashboards-and-reporting/extole-dashboards-and-metrics/how-to-measure-and-benchmark-your-referral-program-success) |
| Taxa de indicação média | 2,35% | [Rivo](https://www.rivo.io/blog/calculating-referral-program-success) |
| Regra de bolso para indicação | < 4% fraco, ~10% sólido, > 15% forte | [Kissmetrics](https://fr.slideshare.net/kissmetrics/how-top-brands-use-referral-programs-to-drive-customer-acquisition) |
| Melhores programas: participantes que indicam | 19,2% | [GrowSurf](https://growsurf.com/statistics/referral-program-benchmarks/) |
| Conversão de quem clica num link de indicação | 1,3% (B2B) a 17,1% (automotivo) | [Extole](https://docs.extole.com/guides/dashboards-and-reporting/extole-dashboards-and-metrics/how-to-measure-and-benchmark-your-referral-program-success) |
| Cliques em links de mensagens de WhatsApp | 11,8% (382 marcas); percentil 75 da Meta: 18,7% | [Chatarmin](https://chatarmin.com/en/studies/whatsapp-benchmark), [Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/marketing-messages/view-metrics/) |

**Por que a meta fica acima da média de indicação:** no BoraComerFora, convidar é a ação principal do fluxo, e não um pedido lateral de "indique um amigo". E o público do teste é morno, porque vem da rede do Fernando [acho que sim]. Isso infla os números, e por isso a projeção aplica um desconto (seção 6).

| Métrica | Meta (sucesso) | Piso (hipótese cai) | Base |
|---|---|---|---|
| M1. Compartilhamento | ≥ 15% | < 4% | Faixa "forte" e "fraca" de indicação (Kissmetrics); topo da Extole ~20% |
| M2. Conversão do link | ≥ 15% | < 5% | Conversão de indicação da Extole (até 17%) e cliques de WhatsApp (12% a 19%). Aqui é um toque dentro da página já aberta, então 15% é alcançável [especulando] |
| M3. Aberturas do Comer Fora | ≥ 20% das sessões com feed | < 5% | Sem benchmark. No survey, 77,6% disseram que leriam um QR de mesa para ver o desconto, o que mostra interesse declarado [especulando] |
| K. Amigos por convite | ≥ 2 | < 1 | Um convite de grupo deve ser aberto por mais de uma pessoa [especulando] |

**O teste tem quatro métricas: M1, M2, M3 e K.** O Fernando chegou a tirar o K (20:03) e o devolveu às 20:04: "faz seguinte, volta com ele, vou por nas métricas".

**Moderada (apoio):** interpretação certa ou parcialmente certa em todas as sessões, e pelo menos 2 de 3 dizendo que mandariam no grupo, com um motivo concreto.

**Como ler:** se M1 for alta e M2 baixa, as pessoas compartilham, mas o convite não desperta interesse pelo Comer Fora. Se M1 for baixa e o Forms disser "mandei", há um atrito no fluxo do convite ou uma falha na medição [acho que sim].

## 6. Projeção para Campo Grande

O case pede uma expectativa de impacto. A projeção usa o público de 18 a 24 anos de Campo Grande e três cenários. Depois do teste, os valores de M1, K, M2 e M3 são trocados pelos medidos, **com desconto de 50%** pelo viés da amostra engajada [especulando].

**Premissas:**

| Premissa | Conservador | Base | Otimista | Fonte |
|---|---|---|---|---|
| Pessoas de 18 a 24 anos em Campo Grande | 90.568 | 90.568 | 90.568 | IBGE, Censo 2022, tabela 9514 ([SIDRA](https://apisidra.ibge.gov.br/values/t/9514/n6/5002704/v/93/p/2022/c2/6794/c287/all/c286/113635)) [certeza] |
| Usam o iFood | 39% | 60% | 80% | O survey dá 93% (133/143), mas a amostra é engajada. O conservador usa a penetração de delivery no Brasil projetada pela [Statista](https://www.statista.com/topics/6993/online-food-delivery-in-brazil) (38,8%). Base e otimista são [especulando] |
| Não conhecem o Comer Fora | 86% | 86% | 86% | Survey: só 14,3% conhecem [certeza na amostra] |
| Recebem o link "de primeira mão" no ano (sementes) | 5% | 10% | 20% | [especulando]: depende de quanto o link é divulgado, por exemplo pelo próprio iFood |
| M1, K, M2 e M3 | 4%, 1, 5%, 10% | 10%, 2, 15%, 20% | 15%, 3, 17%, 30% | Pisos, valores sólidos e metas da seção 5 |

**Cálculo:** público-alvo = população × usa iFood × não conhece. Sementes = público-alvo × % de sementes. O fator viral é v = M1 × K. Como v < 1, o convite não se espalha sozinho, e o total de sessões é sementes ÷ (1 − v). Os convidados são o total menos as sementes. Quem chega à explicação do Comer Fora soma as sementes × M3 e os convidados × M2.

| Resultado (por ano) | Conservador | Base | Otimista |
|---|---|---|---|
| Público-alvo (jovens que usam o iFood e não conhecem o Comer Fora) | 30.271 | 46.570 | 62.093 |
| Sementes | 1.514 | 4.657 | 12.419 |
| Fator viral (v) | 0,04 | 0,20 | 0,45 |
| Convidados que chegam pelo link | 63 | 1.164 | 10.161 |
| **Pessoas que chegam à explicação do Comer Fora** | **155** | **1.106** | **5.453** |
| % do público-alvo | 0,5% | 2,4% | 8,8% |

**Leituras:**
- **O fator viral fica abaixo de 1 em todos os cenários** [certeza, pela conta]. O BoraComerFora amplifica a divulgação, mas não substitui a divulgação. O número que mais move o resultado é o de sementes, ou seja, quanto o iFood (ou o restaurante) põe o link na frente das pessoas.
- **Para comparar com o briefing:** o briefing quer levar o Comer Fora de 2,5 para 5 mi de usuários ativos até 2028, dobrando a base, que é cerca de 4% dos 65 mi de usuários do iFood (números fictícios do briefing) [certeza]. No cenário base, o BoraComerFora leva 2,4% do público-alvo jovem da cidade até a explicação do Comer Fora por ano. Isso é intenção, não usuário ativo [certeza].
- **O que a projeção não mede:** se a pessoa usou o cupom e se a saída substituiu um delivery. Sem integração com o iFood, é uma limitação assumida (seção 2).
- **Próximo passo para a ativação:** medir a retenção como **segunda visita com check-in em até 30 dias** depois da primeira, como propôs o Fernando. Isso depende de dados do iFood e substituiria a premissa de 30% de ativação da seção 6.2.

### 6.1 Potencial teórico no Brasil (só 18 a 24 anos)

**Decisão do Fernando (28/11, 19:54):** "Justamente, esse produto é um "jet-ski", pra testar localmente antes de escalar. Foque nos jovens por agora". Então:
- **Campo Grande é o número que será medido.** A seção 6 é a projeção que o teste valida.
- **O Brasil aparece só como potencial teórico**, ao lado, e sempre com os jovens de 18 a 24 anos. As faixas adultas ficam fora desta versão.

Aplicar as taxas de Campo Grande ao país é uma premissa [especulando]. Além disso, o Comer Fora não está em todas as cidades: ele foi lançado em abril de 2026 e está chegando a mais de 50 cidades [certeza, Canaltech, citado no relatório de pesquisa]. Por isso, o número nacional é um teto, não uma previsão. A penetração do iFood fica mais baixa que a de Campo Grande, porque o uso de apps de delivery é menor fora dos grandes centros, segundo a Klavi ([Gironews](https://gironews.com/food-service/ifood-domina-92-do-mercado-de-delivery-no-brasil-no-1o-trimestre-de-2025-aponta-estudo/)) [acho que sim].

| Premissa | Conservador | Base | Otimista | Fonte |
|---|---|---|---|---|
| Pessoas de 18 a 24 anos no Brasil | 21.237.108 | 21.237.108 | 21.237.108 | IBGE, Censo 2022, tabela 9514 ([SIDRA](https://apisidra.ibge.gov.br/values/t/9514/n1/all/v/93/p/2022/c2/6794/c287/all/c286/113635)) [certeza] |
| Usam o iFood | 25% | 40% | 60% | [especulando], abaixo de Campo Grande. Referência: 65 mi de usuários do iFood para 203 mi de habitantes dá cerca de 32% da população total |
| Não conhecem o Comer Fora, sementes, M1, K, M2 e M3 | iguais aos de Campo Grande | | | Extrapolação [especulando] |

| Resultado (por ano) | Conservador | Base | Otimista |
|---|---|---|---|
| Público-alvo | 4,55 mi | 7,28 mi | 10,92 mi |
| **Chegam à explicação do Comer Fora** | **23 mil** | **173 mil** | **959 mil** |

**Para comparar com o briefing:** a meta é ganhar mais 2,5 mi de usuários ativos do Comer Fora até 2028. No cenário base, os jovens levariam 173 mil pessoas por ano até a explicação, cerca de 7% desse ganho. Isso é **intenção**, não usuário ativo, e o número só vale se o teste em Campo Grande confirmar as taxas [certeza].

**Sensibilidade:** o resultado é proporcional ao número de sementes. Em escala nacional, quem pode semear é o próprio iFood, por push ou destaque no app, e isso já está nas recomendações ao iFood [acho que sim].

### 6.2 Cálculo reverso: que taxas a meta do briefing exige?

Pergunta do Fernando (28/11, 19:56): "Pensando na meta: 2,5 → 5 mi meta de usuários ativos do Comer Fora até 2028. Qual seria o compartilhamento e conversão desejada?"

**Premissas extras** [especulando]:
- O prazo é de cerca de 2 anos (do fim de 2026 ao fim de 2028), então cada ano precisa entregar metade da contribuição.
- **Ativação:** 30% de quem chega à explicação do Comer Fora vira usuário ativo. É a premissa mais frágil, porque o teste não mede isso, já que não há integração.
- O resto vem do modelo do Brasil (18 a 24 anos, cenário base): público-alvo de 7,28 mi, K = 2 e M3 = 20%. Por simplicidade, M1 = M2.

| Contribuição para os +2,5 mi | Usuários ativos por ano | Explicações por ano (÷ 30%) | **M1 = M2 necessário**, com 10% de sementes | **M1 = M2 necessário**, com 20% de sementes |
|---|---|---|---|---|
| 10% | 125 mil | 417 mil | **28%** (v = 0,57) | **17%** (v = 0,34) |
| 25% | 313 mil | 1,04 mi | **38%** (v = 0,76) | **31%** (v = 0,62) |
| 50% | 625 mil | 2,08 mi | **43%** (v = 0,86) | **38%** (v = 0,76) |

**Leituras:**
- **K não precisa passar de 1**, nem o fator viral v = M1 × K. Com K = 2, todas as linhas fecham com v < 1 [certeza, pela conta]. O que sobe é a exigência de M1 e de M2.
- **Plausibilidade frente aos benchmarks:** o topo dos benchmarks fica perto de 20% (Extole 20,8% em compartilhamento, 17,1% em conversão; GrowSurf 19,2%) [certeza, nas fontes]. Então:
  - **10% da meta com 20% de sementes (M1 = M2 ≈ 17%)** é **plausível**, perto da nossa meta de 15% [acho que sim].
  - **10% com 10% de sementes (28%)** já está **acima do topo** dos benchmarks [acho que sim].
  - **25% e 50% da meta (31% a 43%)** são **implausíveis** só com o compartilhamento [acho que sim].
- **A alavanca que mais move é a de sementes, não as taxas.** Dobrar as sementes (de 10% para 20%) derruba a exigência de 28% para 17%. Em escala, quem semeia é o iFood, por push ou destaque no app.
- **Mensagem para a banca:** o BoraComerFora é uma alavanca plausível para cerca de **10% do acréscimo da meta** entre os jovens, se o iFood semear o link. Ele não entrega a meta inteira sozinho [acho que sim].

**Limite que vai para a banca:** a amostra é de conveniência, os dados são simulados e as premissas de penetração e de sementes são estimativas. O teste mostra sinais de comportamento, não impacto no negócio [certeza].

## 7. Critério de escala: escalar, iterar ou matar

Decidido **antes** do teste, para não mexer na régua depois de ver o resultado.

| Resultado | Critério | Decisão |
|---|---|---|
| **Escalar** | M1 ≥ 15% **e** M2 ≥ 15% **e** "mandaria no grupo" em ≥ 3 de 5 | Levar para outra cidade |
| **Iterar** | Qualquer métrica entre o piso e a meta | Mudar a tela ou a mensagem e testar de novo |
| **Matar** | M1 < 4% **ou** M2 < 5% | O compartilhamento não é o caminho |
| **Inconclusivo** | Menos de 30 sessões com feed | Ampliar a divulgação antes de decidir. Não é um fracasso |

**Leitura do Fernando para "compartilhamento alto e conversão baixa"** (28/11, 19:56): "ai o problema ta sendo talvez nas ofertas, se a conversão for baixa". É a mesma barreira de oferta que o survey mostrou na H3 (90%).

**Explicação alternativa** (sugestão do coordenador): a prévia do link no WhatsApp pode não despertar curiosidade. Para separar as duas causas, o Forms ganha uma quinta pergunta, opcional: "Se você recebeu um convite, abriu a explicação do Comer Fora? Se não, por quê?"

**Veto qualitativo** (sugestão do coordenador): se as pessoas compartilham, mas acham que a oferta é real, isso conta como risco, e não como sucesso.

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Revisão dos riscos para o produto publicado, plano de teste (moderado, não moderado e restaurante), medição na Cloudflare com janela de tempo e critérios de sucesso propostos |
| 2 | 28/11/2026 | Fernando + Claude | Definição de conversão do Fernando (amigo que chegou pelo link e seguiu para o Comer Fora), como o ID do convite cumpre o papel de ref e a lacuna da saída para o iFood |
| 3 | 28/11/2026 | Fernando + Claude | Viés de autoclique e falta de integração com o iFood registrados como limitações assumidas pelo Fernando |
| 4 | 28/11/2026 | Fernando + Claude | Frente aberta vira a principal (moderada encolhe, restaurante opcional); sem botão para o iFood; metas embasadas em benchmarks públicos; métrica K; projeção para Campo Grande com dados do IBGE e desconto pela amostra engajada |
| 5 | 28/11/2026 | Fernando + Claude | Extrapolação da projeção para o Brasil (18 a 24 anos e, à parte, 25 a 44), com dados do IBGE e penetração do iFood menor fora dos grandes centros |
| 6 | 28/11/2026 | Fernando + Claude | Produto como "jet-ski": foco só em 18 a 24 anos; faixa de 25 a 44 removida; o Brasil fica como potencial teórico ao lado de Campo Grande, que é o número medido |
| 7 | 28/11/2026 | Fernando + Claude | Cálculo reverso da meta do briefing (10%, 25% e 50% dos +2,5 mi); matriz escalar, iterar ou matar; leitura do Fernando de que conversão baixa aponta para a oferta; quinta pergunta opcional no Forms |
| 8 | 28/11/2026 | Fernando + Claude | Plano aprovado; tese adotada; link para a decisão do teste |
| 9 | 28/11/2026 | Fernando + Claude | Métrica de retenção (segunda visita com check-in em 30 dias) como próximo passo |
| 10 | 28/11/2026 | Fernando + Claude | Só três métricas no teste; o K sai das metas e fica como parâmetro da projeção |
| 11 | 28/11/2026 | Fernando + Claude | K volta a ser métrica do teste, com meta ≥ 2 e piso < 1 |
| 12 | 28/11/2026 | Fernando + Claude | Link para o script do Forms de feedback |

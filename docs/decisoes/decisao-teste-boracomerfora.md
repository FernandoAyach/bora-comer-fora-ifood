# Decisão: como testar o BoraComerFora

- **Data:** 28/11/2026
- **Status:** **decidida**. O teste roda a partir de 29/11.
- **Detalhes:** [plano de teste v7](../pesquisa/teste/plano-teste-boracomerfora.md), com a revisão dos riscos, a medição na Cloudflare, as fontes dos benchmarks e as contas da projeção.
- **Base:** [decisão do BoraComerFora](decisao-solucao-boracomerfora.md), [visão de produto v5](../descoberta/visao-produto-boracomerfora.md) e o [survey](decisao-survey.md).

## Decisão

Fazer um **teste aberto em Campo Grande, com jovens de 18 a 24 anos**, publicando o link do BoraComerFora nos mesmos grupos de WhatsApp e Facebook do survey, com um Forms anônimo de feedback.

Duas ou três sessões moderadas curtas dão apoio ao feedback qualitativo e à checagem da interpretação do LLM. A conversa com o dono de restaurante é opcional.

## Por quê

Nas palavras do Fernando:

> "vou publicar para várias pessoas, que nem no survey."

> "esse produto é um "jet-ski", pra testar localmente antes de escalar. Foque nos jovens por agora"

O teste local mede as taxas reais antes de qualquer escala. O Brasil entra só como potencial teórico.

## Métricas

| # | Métrica | O que mede |
|---|---|---|
| M1 | Compartilhamento | Sessões que compartilharam um convite ÷ sessões que receberam um feed |
| M2 | Conversão do link | Amigos que chegaram pelo convite e abriram a explicação do Comer Fora ÷ amigos que abriram o convite |
| M3 | Aberturas do Comer Fora | Total de aberturas da explicação, do feed e do convite |
| K | Amigos por convite | Amigos que abrem cada convite compartilhado. Alimenta a projeção |

**Quatro métricas.** O Fernando chegou a reduzir para três ("Na verdade eu tenho 3 métricas só") e depois devolveu o K: "faz seguinte, volta com ele, vou por nas métricas". O K sai da mesma consulta da conversão e também alimenta a projeção.

**A M2 é medida por proxy:** a abertura da explicação do Comer Fora, sem botão para o iFood. Nas palavras do Fernando: "não, para não confundir o usuário, afinal, a oferta é ficticia."

## Metas e pisos

| Métrica | Meta | Piso |
|---|---|---|
| M1 | ≥ 15% | < 4% |
| M2 | ≥ 15% | < 5% |
| M3 | ≥ 20% das sessões com feed | < 5% |
| K | ≥ 2 | < 1 |

As metas e os pisos vêm de benchmarks públicos de programas de indicação e de cliques em links de WhatsApp (Extole, Rivo, Kissmetrics, GrowSurf, Chatarmin e Meta). As fontes e as ressalvas estão no plano, seção 5.

## Critério de escala

| Resultado | Critério | Decisão |
|---|---|---|
| **Escalar** | M1 ≥ 15% **e** M2 ≥ 15% **e** "mandaria no grupo" em ≥ 3 de 5 | Levar para outra cidade |
| **Iterar** | Qualquer métrica entre o piso e a meta | Mudar a tela ou a mensagem e testar de novo |
| **Matar** | M1 < 4% **ou** M2 < 5% | O compartilhamento não é o caminho |
| **Inconclusivo** | Menos de 30 sessões com feed | Ampliar a divulgação antes de decidir |

Se o compartilhamento for alto e a conversão baixa, a leitura do Fernando é que "o problema ta sendo talvez nas ofertas". A quinta pergunta do Forms ajuda a separar isso de uma prévia de link pouco atraente.

## Tese adotada

> **O BoraComerFora responde por cerca de 10% do crescimento do Comer Fora entre os jovens. A alavanca maior é o iFood divulgar o link.**

O Fernando aprovou a tese: "Vamos usar essa tese." Pelo cálculo reverso do plano (seção 6.2), cobrir 10% dos +2,5 mi de usuários ativos da meta do briefing exige M1 e M2 perto de 17%, com 20% do público recebendo o link de primeira mão. Isso é plausível frente ao topo dos benchmarks, que fica perto de 20%. Cobrir 25% ou mais exigiria taxas acima de 30%.

## Limitações assumidas

- **Autoclique em outro aparelho:** o código já descarta as aberturas do convite feitas no mesmo navegador de quem o criou. Se o criador abrir em outro aparelho ou numa aba anônima, conta como amigo. "fica de viés assumido" (Fernando).
- **Sem integração com o iFood:** "é limitação do desafio" (Fernando). O teste mede intenção, não o uso do cupom.
- **Ativação de 30% não medida:** a projeção supõe que 30% de quem chega à explicação vira usuário ativo. Medir isso exige acompanhar a retenção por mais tempo. Nas palavras do Fernando: "o ideal seria uma medição de longo prazo para ver retenção, mas isso não era possivel no tempo de 3 dias."
- **Amostra de conveniência:** a rede do Fernando é engajada. Por isso, as taxas medidas entram na projeção com 50% de desconto.

## Próximos passos (fora deste teste)

- **Medir retenção e ativação reais,** com acompanhamento de longo prazo e integração com o iFood, para trocar a premissa de 30% por um dado.
  - **Métrica de retenção proposta pelo Fernando:** "uma segunda visita com o uso do checkin em 30 dias, pra ser mais exato". Ou seja, a porcentagem de quem chegou pelo BoraComerFora e faz um segundo check-in do Comer Fora em até 30 dias depois do primeiro.
  - **Depende de dados do iFood:** o check-in acontece no app do iFood, e o BoraComerFora não tem acesso a ele hoje.
- **Testar a escala** em outra cidade, se o critério der "escalar".

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Decisão registrada: teste aberto em Campo Grande com 18 a 24 anos, métricas, metas, critério de escala, tese adotada e limitações assumidas |
| 2 | 28/11/2026 | Fernando + Claude | Métrica de retenção como próximo passo: segunda visita com check-in em até 30 dias, que depende de dados do iFood |
| 3 | 28/11/2026 | Fernando + Claude | Só três métricas (M1, M2 e M3); o K sai das métricas e das metas e fica como parâmetro da projeção |
| 4 | 28/11/2026 | Fernando + Claude | K volta a ser métrica do teste, com meta ≥ 2 e piso < 1 (quatro métricas) |

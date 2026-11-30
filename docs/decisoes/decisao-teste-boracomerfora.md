# Decisão: como testar o BoraComerFora

**Data:** 28/11/2026 · **Autor:** Fernando Ayach

## Contexto

O BoraComerFora está publicado num link aberto, com eventos anônimos medidos no próprio app. A hipótese central, que as pessoas mandam o link para os amigos, nunca foi testada. Não há integração com o iFood, e as ofertas são simuladas.

## Decisão

Fazer um **teste aberto em Campo Grande, com jovens de 18 a 24 anos**, publicando o link nos mesmos canais do survey (grupos de WhatsApp e stories do Instagram), com um Forms anônimo de feedback e 2 ou 3 sessões moderadas de apoio.

| Métrica | Meta | Piso |
|---|---|---|
| Achou um lugar que combinava (Forms, "sim") | ≥ 60% | < 30% |
| M3. Aberturas do Comer Fora | ≥ 20% das sessões com feed | < 5% |
| M1. Compartilhamento | ≥ 15% | < 4% |
| M2. Conversão do link (amigo abre a explicação do Comer Fora) | ≥ 15% | < 5% |
| K. Amigos por convite | ≥ 2 | < 1 |

**Critério:** a experiência, que é o diferencial, e o convite, que leva o Comer Fora a gente nova, decidem juntos. Escalar exige todas as métricas na meta; matar, qualquer uma abaixo do piso; inconclusivo com menos de 30 sessões. As metas do convite vêm de benchmarks públicos de indicação e de links de WhatsApp. O corte do Forms não tem benchmark e é uma escolha do autor. O experimento completo e os resultados estão na [visão de negócio](../pesquisa/visao-de-negocio/visao-de-negocio.md).

**Tese adotada:** o BoraComerFora pode responder por cerca de 10% do crescimento do Comer Fora entre os jovens, se o iFood divulgar o link.

## Por quê

> "esse produto é um "jet-ski", pra testar localmente antes de escalar. Foque nos jovens por agora"

O teste local mede as taxas reais antes de qualquer escala. Os jovens são o público em que o survey achou mais gente e onde o convite em grupo faz mais sentido.

## Alternativas consideradas e trade-offs

| Alternativa | A favor | Contra |
|---|---|---|
| Critério só no convite (M1 e M2) | Mede o que leva o Comer Fora a gente nova | Não mede o diferencial principal, a experiência personalizada |
| **Teste aberto nos grupos** (escolhida) | Volume; comportamento real de compartilhar | Amostra engajada infla as taxas (desconto de 50% na projeção); o autoclique em outro aparelho conta como amigo |
| Só sessões moderadas | Feedback rico sobre a interpretação do LLM | Poucas pessoas; não mede compartilhamento real |
| Botão para o app do iFood | Mediria o acesso real ao Comer Fora | Oferta fictícia confundiria o usuário: "não, para não confundir o usuário" |
| Teste nacional | Números de escala | Caro e prematuro antes de validar localmente |

**Limitação assumida:** sem integração, o teste mede intenção, não o uso do cupom. A ativação (30%) é premissa; medi-la exige a segunda visita com check-in em até 30 dias, que depende de dados do iFood.

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Decisão registrada: teste aberto em Campo Grande com 18 a 24 anos, métricas, metas, critério de escala, tese adotada e limitações assumidas |
| 2 | 28/11/2026 | Fernando + Claude | Métrica de retenção como próximo passo: segunda visita com check-in em até 30 dias, que depende de dados do iFood |
| 3 | 28/11/2026 | Fernando + Claude | Só três métricas (M1, M2 e M3); o K sai das métricas e das metas e fica como parâmetro da projeção |
| 4 | 28/11/2026 | Fernando + Claude | K volta a ser métrica do teste, com meta ≥ 2 e piso < 1 (quatro métricas) |
| 5 | 30/11/2026 | Fernando + Claude | Sem rótulos de confiança e sem menções ao autor no texto |
| 6 | 30/11/2026 | Fernando + Claude | Links atualizados para o documento do teste reescrito |
| 7 | 30/11/2026 | Fernando + Claude | Link para a visão de negócio (pasta e arquivo renomeados) |
| 8 | 30/11/2026 | Fernando + Claude | Sem metadados no topo (data, status, base); o histórico de versão cobre isso |
| 9 | 30/11/2026 | Fernando + Claude | Reescrita no formato de decisão: nome, data e autor; contexto; decisão; por quê; alternativas e trade-offs. Máximo de 1 página |
| 10 | 30/11/2026 | Fernando + Claude | Canais de divulgação corrigidos: grupos de WhatsApp e stories do Instagram |
| 11 | 30/11/2026 | Fernando + Claude | Revisão em entrevista: a experiência entra no critério de decisão (M3 e "achou um lugar" no Forms, meta 60% e piso 30%), junto com o convite |

# Riscos do BoraComerFora

Todo risco tem uma mitigação. A coluna **Situação** diz se ela já está no produto, se depende do teste, se fica para depois do MVP ou se o risco é uma premissa externa, fora do controle do produto.

## Produto

| # | Risco | Mitigação | Situação |
|---|---|---|---|
| R1 | **O compartilhamento é uma hipótese.** Ninguém testou se as pessoas mandam o link no grupo | O teste mede o compartilhamento (M1) e a conversão do link (M2), com critério de escalar, iterar ou matar definido antes ([decisão do teste](../decisoes/decisao-teste-boracomerfora.md)). A votação dos amigos ficou fora do MVP, para não somar uma segunda hipótese | No teste |
| R2 | **O app do iFood já filtra por ocasião** ("romântico", "ao ar livre", "pra brindar"). Um filtro de ocasião sozinho não diferencia | O diferencial é falar o que quer em linguagem natural, com o porquê de cada lugar combinar. O teste mede se isso funciona: "achou um lugar que combinava" no Forms entra no critério de decisão | No teste |
| R3 | **O LLM entende errado a intenção** | O "Resumo do pedido" mostra o que foi entendido, e a pessoa percebe o erro e refaz o pedido. Se a chamada falha, a tela preserva o pedido e oferece tentar de novo. As sessões moderadas checam a interpretação | No produto |
| R4 | **O LLM inventa números ou lugares** | O LLM só escolhe IDs do catálogo e escreve textos. Preço, distância, horário e economia vêm do código. A resposta passa por schema, e IDs fora do catálogo, repetidos ou de lugares fechados são descartados | No produto |

## Dados e escala

| # | Risco | Mitigação | Situação |
|---|---|---|---|
| R5 | **Não há acesso aos dados do iFood.** Restaurantes, funcionamento e ofertas não têm API pública garantida | O MVP usa um catálogo curado de 24 restaurantes reais de Campo Grande, com ofertas simuladas. A integração com os dados do iFood fica como recomendação para escalar | No produto (MVP) |
| R6 | **A curadoria é manual.** Funciona na demo, mas não escala | O teste fica em uma cidade, como um "jet-ski", antes de escalar. Para outra cidade, a fonte do catálogo precisa ser o iFood | Pós-MVP |
| R7 | **Ofertas inventadas em restaurantes reais** podem fazer alguém ir ao restaurante esperando o 2 por 1 | Aviso "Dados simulados" em todas as telas, na prévia do link e na explicação do Comer Fora. Sem botão para o app do iFood, e o texto de divulgação do teste diz que as ofertas são fictícias | No produto |

## Negócio e medição

| # | Risco | Mitigação | Situação |
|---|---|---|---|
| R8 | **O resgate falha no caixa.** O Reclame Aqui mostra cupons que não validam | Fica declarado como premissa externa: depende do iFood. O teste não chega ao caixa | Premissa externa |
| R9 | **Incrementalidade é difícil de provar.** Não se sabe se a saída substituiu um delivery ou se aconteceria de qualquer jeito | Com integração, comparar quem recebeu o link com um grupo de controle que não recebeu, olhando visitas ao Comer Fora e pedidos de delivery no mesmo período | Pós-MVP |
| R10 | **A medição é contaminada** pelos testes do autor e por autocliques | As aberturas do criador no mesmo navegador ficam fora da M2. O autoclique em outro aparelho é um viés assumido. O autor não usa o link durante o teste | No produto |
| R11 | **Amostra de conveniência** infla as taxas | Resultados lidos como "entre os respondentes"; na projeção, as taxas do teste entram com 50% de desconto | No teste |

## Segurança e custo

| # | Risco | Mitigação | Situação |
|---|---|---|---|
| R12 | **Abuso de custo num link público, sem login** | Rate limit de 10 buscas por minuto por IP e teto de gasto na chave do OpenRouter. A chave fica como secret do Worker e nunca chega ao navegador | No produto |
| R13 | **Dados pessoais** | Sem login. Métricas anônimas, por sessão, sem IP nem texto do pedido. Fotos sem pessoas identificáveis, com créditos. Survey e Forms anônimos | No produto |

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 30/11/2026 | Fernando + Claude | Documento de riscos com uma mitigação para cada: os riscos da visão de produto e os do README, sem repetição |
| 2 | 30/11/2026 | Fernando + Claude | Mitigações de R6, R9 e R10 aprovadas; R6 e R9 passam de "Proposta" a "Pós-MVP" |

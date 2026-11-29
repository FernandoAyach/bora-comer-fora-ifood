# sessao-17-plano-de-teste

_Registro manual, na íntegra: conversa no chat do projeto. Horários em UTC-4._

## 19:40 — Fernando

Vamos lá, tenho uma solução utilizavel agora na cloudflare, só gostaria de revisar os riscos e como vamos fazer esse teste. Gostaria de avaliar as 3 métricas que definimos e ter algum aspecto de feedback dos usuários também

## 19:40 — Claude (coordenador)

Vou montar a revisão de riscos e o plano de teste com as 3 métricas da visão de produto e uma parte de feedback qualitativo. Enquanto isso, uma pergunta que muda o desenho do teste: você quer provar que as pessoas **compartilham** o link ou que o amigo **faz check-in**? Com poucos dias até 30/11, [especulando] provavelmente só dá para medir o compartilhamento de verdade, e o check-in fica simulado.

## 19:42 — Fernando

não vai dar pra saber se fez checkin, é simulado. Então só o compartilhamento, conversão e abertura do comer fora

## 19:42 — Claude (coordenador)

Fechado: o plano vai medir compartilhamento, conversão e abertura do Comer Fora. Uma lacuna para você pensar: [especulando] "conversão" em quê? Se for o clique para o iFood, ela é a mesma métrica da abertura. Qual evento separa as duas?

## 19:43 — Fernando

seria que um amigo que eu compartilhei acessou o ifood, sabe? é diferente eu ter somente a métrica de abrir

## 19:43 — Claude (coordenador)

Agora ficou claro, e a distinção é boa: a conversão mede o efeito da indicação, e a abertura mede só o interesse. [certeza, pela sua definição] Para medir isso, o link compartilhado precisa carregar quem compartilhou, como um `?ref=`, e vou deixar isso no plano. Um cuidado: [especulando] o clique para o iFood não prova que o amigo usou o Comer Fora depois. Como você vai apresentar esse limite para a banca?

## 19:44 — Fernando

Essa conversão já acontece por meio do link de convite. O viés é que pode ser eu mesmo quem clicou no convite, mas fica de viés assumido. O limite de não conectar com o ifood é assumido e é limitação do desafio

## 19:44 — Claude (coordenador)

Faz sentido assumir as duas limitações. A falta de integração está coberta pelo briefing. [certeza, pelo trecho que você citou antes] Já o autoclique dá para reduzir de graça: [especulando] se o navegador que clica no convite é o mesmo que gerou o link (um cookie ou o localStorage já resolvem), esse clique não conta. Vou deixar essa sugestão no plano como opcional.

## 19:44 — Claude (coordenador)

O plano de teste está pronto e commitado, mas preciso corrigir duas coisas que eu disse. [certeza, pelo código publicado] O `?ref=` e a marcação do autoclique já existem: cada convite tem um ID próprio, e as aberturas de quem criou o link não contam. Além disso, o check-in e o selo saíram do produto na visão v4.

**O teste é no dia 29/11, em três frentes:** 5 pessoas de 18 a 24 anos em sessão moderada, os grupos do survey com um Forms curto e 15 minutos com o seu contato dono de restaurante.

**Riscos:** o principal agora é ninguém compartilhar. A prévia do WhatsApp com restaurantes reais ainda pode enganar quem recebe, e entraram dois riscos novos, a interpretação do LLM e a medição contaminada.

**Precisam de você:**
1. Hoje não existe clique para o iFood. O botão "Comer Fora" só abre uma explicação da oferta, então a conversão mede "o amigo abriu a explicação". Você aceita isso como proxy, ou quer um botão "abrir no iFood" com evento próprio? É uma mudança pequena.
2. As metas são minhas, sem base [especulando]: compartilhamento ≥ 30%, conversão ≥ 30%, e "mandaria no grupo" em pelo menos 3 de 5. Você as defenderia para a banca?

## 19:46 — Fernando

vou publicar para várias pessoas, que nem no survey. 

Sobre o 1, não, para não confundir o usuário, afinal, a oferta é ficticia. Sobre a 2, agora que entra a projeção que o case pede, precisamos ter alguma expectativa disso

## 19:46 — Claude (coordenador)

Combinado: sem botão para o iFood, e a conversão fica como proxy. Vou fundamentar as metas com benchmarks públicos de indicação e com a base do survey, para que elas sirvam de premissa da projeção. Um alerta: [especulando] quem respondeu ao survey já é um público engajado com você, então as taxas tendem a sair otimistas. A projeção precisa de um desconto para isso. Qual público você usaria como base: Campo Grande, o Brasil, ou os usuários do Comer Fora?

## 19:46 — Fernando

Público primordialmente de campo grande

## 19:50 — Claude (coordenador)

O plano de teste foi atualizado com metas embasadas e com a projeção para Campo Grande.

**Teste:** o foco é a divulgação aberta, com meta de 100 sessões e 30 amigos convidados (mínimo de 30 e 10) e um Forms de 4 perguntas. Duas ou três conversas curtas trazem o feedback qualitativo.

**Metas:** compartilhamento ≥ 15%, conversão ≥ 15%, abertura do Comer Fora em ≥ 20% das sessões e pelo menos 2 amigos por convite. [acho que sim] Elas vêm de benchmarks de indicação (Extole, Kissmetrics, GrowSurf), mas essas fontes são de fornecedores e cada uma define as taxas de um jeito.

**Projeção:** a cidade tem 90.568 jovens de 18 a 24 anos [certeza, pelo Censo 2022 do IBGE]. Daí saem 155, 1.106 ou 5.453 pessoas por ano chegando ao Comer Fora, conforme o cenário.

O achado que importa: [especulando] o fator viral fica abaixo de 1 em todos os cenários. Ou seja, o produto amplifica a divulgação, mas não a substitui. Isso enfraquece ou fortalece a sua tese para a banca? Preciso do seu ok nas metas antes de você publicar.

## 19:51 — Fernando

como podemos incluir o público mais adulto nessa

## 19:51 — Claude (coordenador)

Dá para incluir, mas primeiro decida o papel desse público: ele entra como **segmento da projeção** ou como **público-alvo do produto**? São coisas diferentes.

- **Na projeção:** basta somar faixas do IBGE (25 a 34 e 35 a 44 anos) com taxas próprias. [especulando] Eles usam menos o compartilhamento em grupo, mas saem mais em casal ou em família, e o 2 por 1 combina com isso.
- **No teste:** segmente as métricas por faixa etária. Uma pergunta de idade no Forms resolve. Para recrutar, use grupos de trabalho ou de família em vez dos grupos de faculdade. [acho que sim] O survey teve só 36% de pessoas fora dos 18 a 24, então vai ser preciso buscar esse público ativamente.

Um contraexemplo para a sua visão de produto: ela diz "jovens de 18 a 24". Se o adulto entra, a frase muda, e o diferencial "circula nos grupos de amigos" fica mais fraco para ele. Por que um casal de 35 anos usaria o BoraComerFora em vez de abrir o iFood direto? Se você tiver a resposta, eu atualizo o plano e a projeção.

## 19:53 — Fernando

90.568 jovens é só em cg, mas e se fizermos a nivel de brasil?

## 19:53 — Claude (coordenador)

Vou fazer a projeção também em escala nacional, com as faixas adultas em um cenário separado. Mas há um cuidado: [especulando] o seu teste mede só Campo Grande, e o Comer Fora não está em todas as cidades. Por isso o número do Brasil é um teto teórico, não uma previsão. Sugiro apresentar Campo Grande como o número que você mediu e o Brasil como o potencial. Faz sentido para você?

## 19:54 — Fernando

Justamente, esse produto é um "jet-ski", pra testar localmente antes de escalar. Foque nos jovens por agora

## 19:54 — Claude (coordenador)

Fechado: o foco fica nos jovens, e o número do Brasil aparece só como potencial. A metáfora do jet-ski funciona bem para a banca, porque explica por que o escopo é pequeno. Para ela se sustentar, defina o critério de escala: [especulando] qual resultado do teste faria você dizer "vale levar para outras cidades"?

## 19:54 — Fernando

como posso definir isso?

## 19:54 — Claude (coordenador)

Você já tem quase tudo. Basta transformar as metas em três saídas possíveis, decididas **antes** do teste, para não ajustar a régua depois de ver o resultado.

| Resultado | Critério | Decisão |
|---|---|---|
| **Escalar** | compartilhamento ≥ 15% **e** conversão ≥ 15% **e** "mandaria no grupo" em ≥ 3 de 5 | Levar para outra cidade |
| **Iterar** | qualquer métrica entre o piso e a meta | Mudar a tela ou a mensagem e testar de novo |
| **Matar** | compartilhamento < 4% **ou** conversão < 5% | O compartilhamento não é o caminho |

Três cuidados: [especulando]
1. **O compartilhamento é a métrica que manda.** Sem ela, as outras não existem, então ela decide sozinha se o produto morre.
2. **Amostra mínima:** abaixo de 30 sessões, o resultado é inconclusivo, não um fracasso.
3. **Qualitativo como veto:** se as pessoas compartilham, mas acham que a oferta é real, isso é risco, não sucesso.

Leitura recomendada: *Lean Analytics* (Croll e Yoskovitz), o capítulo sobre "a linha na areia", que é exatamente isso.

Me diga com as suas palavras: se o compartilhamento der 20% e a conversão 3%, o que você decide, e por quê?

## 19:56 — Fernando

Pensando na meta: 2,5 → 5 mi meta de usuários ativos do Comer Fora até 2028. Qual seria o compartilhamento e conversão desejada?

Sobre sua pergunta, ai o problema ta sendo talvez nas ofertas, se a conversão for baixa

## 19:56 — Claude (coordenador)

Sobre a oferta, concordo em parte. Compartilhamento alto com conversão baixa sugere que quem envia gosta da ideia, mas quem recebe não se convence. [especulando] Ainda assim, há outra explicação: a prévia do link no WhatsApp pode não despertar curiosidade. A pergunta do Forms "por que você não abriu?" separa as duas causas.

Sobre a meta, vou fazer o cálculo reverso: quanto de compartilhamento e de conversão seria preciso para o BoraComerFora responder por 10%, 25% ou 50% dos +2,5 mi. Antecipo uma coisa: [especulando] no cenário base, o produto leva cerca de 173 mil pessoas por ano à explicação do Comer Fora. Isso é intenção, não usuário ativo. Então ele provavelmente é *uma* alavanca da meta, não a meta inteira.

## 19:58 — Claude (coordenador)

O cálculo reverso diz que o BoraComerFora sozinho não carrega a meta. [especulando] Para cobrir 10% dos +2,5 mi, seria preciso compartilhamento e conversão de cerca de 17%, e isso se 20% do público receber o link de primeira mão. Esse valor está perto da sua meta de 15%. Para cobrir 25% ou mais, seria preciso passar de 30%, acima do topo dos benchmarks, que fica perto de 20%.

**Tese para a banca:** o produto responde por cerca de 10% do crescimento entre jovens. A alavanca maior é o iFood divulgar o link, não as taxas.

A premissa mais frágil é a de que 30% de quem chega à explicação vira usuário ativo, e o teste não mede isso. Como você defenderia esse número se a banca perguntar? O critério escalar, iterar ou matar também já está no plano.

## 19:59 — Fernando

Vamos usar essa tese. Agora sobre o usuário ativo, o ideal seria uma medição de longo prazo para ver retenção, mas isso não era possivel no tempo de 3 dias.

Documenta a decisão desse nosso teste.

## 20:00 — Claude (coordenador)

Vou registrar a decisão do teste em um arquivo próprio, com a tese, as métricas, a matriz de decisão e as limitações. A retenção vai entrar como próximo passo. Para a banca, transforme essa limitação em proposta: [especulando] diga qual métrica de retenção você acompanharia, como a segunda visita em 30 dias, se o teste continuasse. Qual seria a sua?

## 20:01 — Fernando

uma possível métrica de retenção seria uma segunda visita com o uso do checkin em 30 dias, pra ser mais exato

## 20:01 — Claude (coordenador)

A decisão do teste está documentada, e o plano está marcado como aprovado. Vou acrescentar a sua métrica de retenção. Ela é boa porque usa o check-in, que é um dado que o iFood já tem. [acho que sim] Um ajuste para ela ficar comparável: meça a retenção em quem chegou pelo convite e em quem chegou direto pelo app. Assim você mostra se o convite traz um cliente que volta, e não só um que testa uma vez.

## 20:03 — Fernando

Na verdade eu tenho 3 métricas só: Taxa de compartilhamento, Conversão do link compartilhado e Aberturas do Comer Fora

## 20:03 — Claude (coordenador)

Vou deixar só as três métricas no plano e na decisão. O K, que é o número de amigos por convite, sai da lista. Mas ele continua como premissa da projeção, porque o cálculo dos ~10% da meta depende dele. [certeza, pelo cálculo reverso] Se a banca perguntar de onde veio esse número, a resposta é que ele sai do mesmo dado da conversão.

## 20:04 — Fernando

faz seguinte, volta com ele, vou por nas métricas

## 20:04 — Claude (coordenador)

Combinado: o K volta como quarta métrica, com meta de pelo menos 2 amigos por convite e piso abaixo de 1. Nos slides, apresente-o como "alcance do convite", que é mais fácil de entender do que K.

## 20:04 — Fernando

atualiza o diario

## 20:05 — Claude (coordenador)

O diário está em dia até 20:04, e o K voltou como quarta métrica no plano e na decisão. Uma dúvida: quando você disse "vou pôr nas métricas", quis dizer também na página /metricas do app? Hoje ela mostra só as outras três. O K sai dos mesmos eventos, então é uma mudança pequena. Quer que eu coloque?

## 20:09 — Fernando

ja fiz isso, agora cria o forms de feedback pra mim

## 20:09 — Claude (coordenador)

Vou montar o Forms de feedback com as perguntas do plano e a faixa etária, do mesmo jeito que o survey, com um script para você rodar no Google.

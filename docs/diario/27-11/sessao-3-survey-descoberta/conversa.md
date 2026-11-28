# sessao-3-survey-descoberta

_Registro manual, na íntegra: conversa no chat do projeto. Horários em UTC-4._

## 09:53 — Fernando

Quero embasar melhor estatisticamente minha hipotese da descoberta com um survey. Vou mandar no whatsapp, facebook, etc.

Conversando com amigos, ninguem conhece o Comer Fora.

O survey nao deve identificar o participante, quero saber se usa o ifood, se conhece o comer fora, e se ele utilizaria uma vez que conhecesse os beneficios (aqui podemos falar alguns)

## 09:53 — Claude (coordenador)

Vou montar o survey anônimo sobre o uso do iFood e o conhecimento do Comer Fora.

## 09:56 — Claude (coordenador)

O survey está pronto. São 14 perguntas anônimas, umas 3 minutos de resposta, para montar no Google Forms com a coleta de e-mails desligada. A pergunta se você conhece o Comer Fora vem antes de qualquer benefício, e a lista de apps tem um nome falso para pegar quem marca tudo. A meta é ter pelo menos 100 usuários do iFood respondendo.

O arquivo já está em `pesquisa/` no Mac, mas o commit não foi feito porque o git não tem seu nome e e-mail configurados. Para concluir, rode `git commit` nessa pasta.

Antes de enviar, defina: que resultado faria você abandonar a hipótese da Descoberta? A proposta é 50% ou mais dos respondentes já conhecendo o Comer Fora.

## 09:58 — Fernando

lembra de atualizar o nosso diário, hoje ja é outro dia

## 09:58 — Claude (coordenador)

Vou registrar a conversa de hoje no diário, numa sessão nova de 27/11.

## 09:59 — Claude (coordenador)

O diário de hoje já foi registrado e commitado. O survey também foi commitado, então você não precisa rodar nada.

## 10:06 — Fernando

agora crie um formulário no Google para que eu possa mandar o forms para outras pessoas

## 10:06 — Claude (coordenador)

Vou transformar o survey num Google Forms, com os pulos de pergunta, e te trago o link para compartilhar.

## 10:07 — Claude (coordenador)

O formulário depende de você rodar um script uma vez, porque não consigo criar o Google Forms direto daqui. Abra [script.google.com](https://script.google.com) e crie um **Novo projeto**. Cole o arquivo anexo e clique em **Executar**. Se aparecer o aviso de app não verificado, clique em *Avançado* e depois em *Acessar*, porque o script é seu. O link para compartilhar aparece no Registro de execução, na linha `LINK PARA ENVIAR`.

Antes de enviar, confira duas coisas. O e-mail precisa estar como *Não coletar*. E, se aparecer o botão **Publicar** no topo, clique nele.

_(anexo: `pesquisa/criar-formulario.gs`)_

## 10:11 — Fernando

A parte de como ficou sabendo deveria ser opcional, não?

## 10:11 — Claude (coordenador)

Eu manteria obrigatória, mas com uma opção "Não lembro". [certeza] Ela já só aparece para quem respondeu "Sim", e hoje é a principal checagem contra quem marca "sim" por educação, porque o item falso saiu. Se ficar opcional, quem chutou pula a pergunta e você perde essa verificação. Com o "Não lembro", ninguém fica travado e o chute aparece como dado.

Qual problema você quer evitar ao deixar opcional: abandono do formulário ou resposta inventada? Se concordar com o "Não lembro", eu atualizo o script.

## 10:22 — Fernando

tive feedback com um amigo meu e ele me ajudou a refinar a de impedir para esses pontos aqui. Tambem deixei mais claro que não tem mensalidade o Comer Fora

## 10:22 — Claude (coordenador)

Boas mudanças, e vou atualizar o arquivo do survey para bater com o formulário. Dois pontos antes de enviar:

1. "Nada me impediria" precisa ser exclusiva. O Forms não trava isso, então quem marcar essa opção e outra junto vira dado inconsistente na análise. [certeza]
2. "Quantas vezes posso usar", "Quais pratos" e "Datas limitadas" são *dúvidas*, enquanto as outras opções são *motivos para não usar*. [especulando] Misturar os dois tipos deixa a leitura ambígua. Reescrever como "Não sei quantas vezes posso usar o cupom" resolve isso.

Na banca, como você vai diferenciar "barreira de informação" de "barreira de valor" com essa pergunta?

## 10:23 — Fernando

me ajude a reformular essas perguntas então

## 10:23 — Claude (coordenador)

Sugiro manter uma pergunta só, com todas as opções escritas como motivo para não usar. Assim cada opção já indica o tipo de barreira:

**O que te impediria de usar o Comer Fora?** (marque até 2)

*Valor*
- Os restaurantes que eu frequento não participam
- O desconto é pequeno demais para compensar
- Já uso outro clube de desconto

*Confiança*
- Medo de o desconto não funcionar na hora de pagar
- Prefiro não depender de app no restaurante

*Informação (regras pouco claras)*
- Não sei quantas vezes posso usar o cupom
- Não sei quais pratos participam
- Acho que os dias e horários para usar são muito limitados

*Exclusiva*
- Nada me impediria (marque só esta)

Os títulos dos grupos ficam só na sua análise, não aparecem no formulário. Na hora de ler os resultados, [especulando] se o grupo Informação dominar, isso reforça a sua tese, porque o kit no salão pode explicar as regras. Se o grupo Valor dominar, o problema não é só a Descoberta.

Faz sentido para você o que cada grupo significa para a decisão? Se aprovar, eu atualizo o arquivo e o script.

## 10:23 — Claude (coordenador)

Um acréscimo à proposta: vale trazer de volta a opção "Desconto não muda onde eu como" no grupo Valor. É a única que mostra quem simplesmente não liga para desconto, e esse é o cenário que derrubaria a sua tese. Com 10 opções, eu subiria o limite para "marque até 3".

## 10:31 — Fernando

atualizei o formulário, validando com meu amigo. Agora vou validar com outra pessoa e depois enviar. Documente a decisão no projeto de fazer o survey. A decisão deve ter:

* Data
* A decisão e o por quê
* Alternativas consideradas


Elicite comigo cada campo desse para documentarmos ela

## 10:32 — Claude (coordenador)

Vou sincronizar o arquivo do survey com o PDF. Agora vamos levantar a decisão, um campo por vez.

**Data:** 27/11/2026. [certeza]

**Decisão e por quê:** escreva com suas palavras, em uma ou duas frases, o que decidiu e por quê. Para ajudar, pense em duas perguntas:
- Qual hipótese o survey testa, e qual resultado faria você abandoná-la? Na proposta anterior, a hipótese cai se 50% ou mais já conhecerem o Comer Fora.
- Por que só as conversas com amigos não bastavam como evidência?

## 10:32 — Claude (coordenador)

Um ajuste no formulário antes de enviar: a pergunta 11, sobre barreiras, não é obrigatória e não tem mais a opção "Nada me impediria". Se alguém deixar em branco, você não vai saber se a pessoa não vê nenhuma barreira ou só pulou a pergunta. Basta trazer de volta essa opção ou deixar a pergunta obrigatória.

## 10:41 — Fernando

Vamos definir juntos a hipóteses. Conversa com os amigos é uma amostra pequena e isolada e gostaria de ter um embasamento melhor, pois isso vai embasar minhas soluções depois.

## 10:42 — Claude (coordenador)

O porquê já está bom para registrar: conversas com amigos formam uma amostra pequena e enviesada, e a solução precisa de uma base mais sólida. Proponho três hipóteses. Cada uma tem um critério que a derruba, porque hipótese sem isso não dá para testar:

**H1 (principal): os usuários do iFood não conhecem o Comer Fora.**
Ela cai se 50% ou mais dos usuários do iFood já tiverem ouvido falar dele.

**H2: conhecer os benefícios gera interesse.**
Ela cai se a mediana da nota de intenção (0 a 10) ficar em 5 ou menos depois que a pessoa lê os benefícios. [especulando] Esse é o contraexemplo mais perigoso: se H1 se confirma e H2 cai, a descoberta não é o gargalo, e o kit de divulgação perde o sentido.

**H3: as barreiras são de informação, e não de valor.**
Ela cai se as opções de dúvida (quantas vezes posso usar, quais pratos, quais datas) forem menos marcadas que as de valor (o desconto é pequeno, meus restaurantes não participam).

Duas perguntas para você:
1. Os limites de 50% e de 5 fazem sentido para você, ou você mudaria algum?
2. A H3 vale como hipótese, ou ela é só exploratória?

## 10:43 — Fernando

1. Faz, pois estamos trabalhando com a maioria. Concordo com o 5 também. Não entendi a H3

## 10:43 — Claude (coordenador)

Combinado: 50% para a H1 e 5 para a H2. A H3 com um exemplo:

Imagine duas pessoas que leram os benefícios e mesmo assim não usariam o Comer Fora.
- **Ana** marca "Não sei quantas vezes posso usar o cupom". Ela *quer* usar, mas falta informação. Um display no salão que explica as regras resolve o caso dela.
- **Bruno** marca "O desconto é pequeno". Ele *sabe* como funciona e acha que não vale a pena. Nenhum display resolve, porque o problema é a oferta.

A H3 pergunta quem aparece mais no survey: as Anas ou os Brunos. [especulando] Se forem mais Anas, o seu kit no salão faz sentido, porque também ensina as regras. Se forem mais Brunos, divulgar mais não adianta.

No seu formulário, as opções de quantas vezes, quais pratos e quais datas são do tipo Ana. As de desconto pequeno, restaurantes que não participam e outro clube são do tipo Bruno.

Explique com as suas palavras: o que um resultado com mais Brunos mudaria na sua solução?

## 10:44 — Fernando

entendi, boa, vamos manter assim

## 10:45 — Claude (coordenador)

Fechado, as três hipóteses ficam. Último campo: **alternativas consideradas**. Para cada uma, o motivo de ter sido descartada:

1. **Seguir só com as conversas com amigos:** amostra pequena e enviesada (o seu porquê).
2. **Entrevistas em profundidade:** dão mais contexto, mas são lentas para chegar a dezenas de pessoas até 30/11.
3. **Dados secundários (relatórios e notícias do iFood):** não existe número público sobre quanta gente conhece o Comer Fora. [acho que sim]
4. **Observação no salão** (usar o cupom e ver se há display): é útil como complemento, mas é n=1.

Alguma dessas não foi considerada de verdade, ou faltou alguma que você pensou? Com isso eu documento a decisão.

## 10:45 — Fernando

1 só

## 10:46 — Claude (coordenador)

Vou registrar a decisão no projeto com a data, o seu porquê, as três hipóteses e seus critérios, e a única alternativa considerada.

## 10:47 — Claude (coordenador)

A decisão foi registrada no projeto e já tem link no relatório. Falta um ponto antes de enviar o formulário: do jeito que a pergunta 11 está, a H3 não tem como ser testada. Ela compara dúvida com valor, e todas as opções atuais são de valor. "Pratos" e "datas" viraram "não me interessam" e "muito limitados".

Você tem dois caminhos:
- **Manter a H3:** inclua "Não sei quantas vezes posso usar" e "Não sei quais pratos ou dias valem".
- **Tirar a H3:** o formulário fica como está e eu removo a H3 do registro.

Qual você prefere?

_(anexo: `pesquisa/decisao-survey.md`)_

## 11:10 — Fernando

como atualizar a h3 para contemplar isso?

## 11:10 — Claude (coordenador)

Com as opções que já existem no formulário, dá para reescrever a H3 sem mexer nele. As 7 opções se dividem em três grupos:

- **Oferta do restaurante:** meus restaurantes não participam, desconto pequeno, os pratos não me interessam, datas limitadas.
- **Confiança:** medo de o desconto não funcionar, prefiro não depender de app.
- **Concorrência:** já uso outro clube.

**Nova H3:** "Depois de conhecer o Comer Fora, a principal barreira é a oferta dos restaurantes, e não a confiança no app."
A H3 cai se as opções de Confiança forem mais marcadas que as de Oferta.

[especulando] Ela conversa melhor com a sua solução do que a antiga. Se a Oferta dominar, a solução precisa trazer mais restaurantes e ofertas melhores, e o kit também deveria convencer o *dono* a participar. Se a Confiança dominar, o QR de mesa ganha peso, porque mostra o desconto funcionando ali, na hora.

Um cuidado: o grupo Oferta tem 4 opções e o de Confiança tem 2, então compare a proporção de pessoas que marcam pelo menos uma de cada grupo, não o total de marcações. Concorda com essa versão?

## 11:11 — Fernando

ok, atualiza nosso protocolo do survey e a decisão com tudo isso

## 11:12 — Claude (coordenador)

Vou atualizar o protocolo do survey e o registro da decisão com a nova H3, os grupos e a regra de comparação.

## 11:12 — Claude (coordenador)

O protocolo e a decisão já estão atualizados com a nova H3. Ainda há um viés no critério que sugeri. O grupo Oferta tem 4 opções e o de Confiança tem 2, então a Oferta tende a ganhar mesmo contando quem marcou pelo menos uma opção. [certeza, é aritmética] Uma vitória apertada da Oferta prova pouco, e uma vitória da Confiança seria um sinal forte. Uma forma de corrigir é comparar a opção mais marcada de cada grupo.

Explique com as suas palavras: por que contar "pelo menos uma" ainda não deixa os grupos em pé de igualdade?

_(anexo: `pesquisa/decisao-survey.md`)_

## 16:15 — Fernando

Consegui 140 respostas! Vamos analisar juntos os resultados. Mas pelo o que eu vi, nossa hipótese se confirmou

## 16:16 — Claude (coordenador)

140 respostas é bem acima da meta de 100. Vou analisar as três hipóteses pelos critérios que definimos e te trago os números para interpretarmos juntos.

Enquanto isso, me responda: quando você diz que "confirmou", está falando só da H1 (ninguém conhece)? O teste mais importante é a H2. Se quase ninguém conhece o Comer Fora e a intenção depois de conhecer também for baixa, a descoberta não é o gargalo.

## 16:16 — Fernando

A h2 também, pois houve boa intenção com as respostas. A h1 foi descaradamente comprovada

## 16:16 — Claude (coordenador)

Pode ser. Mas "boa intenção" precisa virar o número que definimos, que é a mediana acima de 5. E há um cuidado para a banca: intenção declarada costuma superestimar o uso real. [acho que sim] As pessoas dizem 8 e não usam. Uma forma de se proteger disso é olhar quantos deram nota 9 ou 10, e não só a mediana.

Também vou checar se a H2 se sustenta *entre quem não conhecia* o Comer Fora, porque é esse o grupo que a sua solução quer atingir. Volto com os números.

## 16:17 — Fernando

mandei as respostas para você, consegue analisar?

## 16:17 — Claude (coordenador)

Consigo, sim. Recebi a planilha e a análise já está em andamento. Quando terminar, te trago os números de cada hipótese.

## 16:18 — Claude (coordenador)

Pelos critérios que definimos, as três hipóteses se sustentam, mas com forças bem diferentes. [certeza, pela planilha; 143 respostas]

- **H1 (não conhecem o Comer Fora): confirmada com folga.** Só 14% dos 133 usuários do iFood já ouviram falar dele. Contando só respostas consistentes, cai para 7,5%. Na pergunta aberta, 21 pessoas citaram o CG em Dobro e 1 citou o iFood.
- **H2 (conhecer gera interesse): passa raspando.** Entre os 114 que não conheciam, a mediana da nota é 6, um ponto acima do corte. Só 27% deram 9 ou 10, e 39% deram 5 ou menos. Aqui discordo de "boa intenção": é interesse moderado, e intenção declarada costuma superestimar o uso real.
- **H3 (a barreira é a oferta): confirmada com força.** 90% marcaram alguma barreira de oferta, contra 15% de confiança. A barreira mais marcada é "desconto pequeno demais", com 56%.

Campo Grande e as outras cidades dão o mesmo resultado. A amostra tem 64% de pessoas entre 18 e 24 anos.

Duas perguntas:
1. "Desconto pequeno" vem de quem nunca viu o desconto. Para você, isso é valor real ou uma expectativa que a divulgação corrige?
2. Kit + QR resolvem a descoberta. O que na sua solução responde à oferta?

_(anexo: `pesquisa/analise-survey.md`)_

## 16:22 — Fernando

1. Eles não estão falando que o desconto é pequeno, é o que impediria né. Então é uma hipótese
2. Com esses novos dados, vamos revisar nosso relatório de pesquisa. Inclusive, quero que todo documento meu tenha um histórico de versão. Deve ser uma tabela que fica no final do documento, que tem: versão, data, autor, mudança.


Atualiza os documentos atuais, atualiza o diário, e as decisões

## 16:22 — Claude (coordenador)

Sobre o ponto 1, você tem razão. [certeza] A pergunta mede o que *impediria* o uso, e não uma avaliação do desconto real. "Desconto pequeno" é, portanto, uma expectativa, e vai como hipótese a validar.

Vou revisar o relatório com os dados do survey e atualizar as decisões e o diário. Também vou colocar no fim de cada documento a tabela de histórico de versão, com versão, data, autor e mudança. A partir de agora, isso vale para todos os seus documentos.

## 16:25 — Claude (coordenador)

O relatório, a decisão do survey, o survey e a análise estão atualizados, e cada um ganhou a tabela de histórico de versão. O relatório agora traz os resultados de H1 a H3, a sua leitura de que "desconto pequeno" é uma barreira hipotética, e a oferta como ponto em aberto. O diário vai até 16:22.

Uma dúvida: o diário também deve ter a tabela de histórico de versão?

_(anexo: `relatorio-pesquisa.md`)_

_(anexo: `decisao-survey.md`)_

## 16:26 — Fernando

diário não

## 16:33 — Fernando

A P11 na versão final tem Nada me impediria, então não tem aquele vies

## 16:33 — Claude (coordenador)

Você tem razão quanto ao viés da resposta em branco. [certeza] Com a P11 obrigatória e a opção "Nada me impediria", deixou de ser possível confundir "sem barreira" com "pulou a pergunta". Esse ponto vou tirar dos documentos.

O outro viés continua: o tamanho dos grupos. Oferta tem 4 opções e Confiança tem 2, então a Oferta tende a ganhar. Mesmo assim, com essa correção o resultado se mantém. Comparando só a opção mais marcada de cada grupo, "desconto pequeno" tem 56% e "medo de não funcionar" tem 14%. A H3 continua de pé.

## 16:33 — Claude (coordenador)

Você está reorganizando as pastas no Mac? Os arquivos de pesquisa estão sendo movidos para `pesquisa/survey/` e `decisoes/`, e isso ainda não foi commitado. Se for você, posso commitar a nova estrutura e corrigir os links entre os documentos, que vão quebrar com a mudança. Prefere que eu faça isso ou espere você terminar?

## 16:35 — Fernando

ta muito confuso o relatório, deixa no seguinte formato, simples:

Introdução
Contexto (inclui dados de pesquisas + survey)
Hipóteses de causa raiz, baseado no contexto
Soluções (brainstorming e priorização)

Seja conciso, pontual, priorizando a facilidade de leitura

## 16:35 — Claude (coordenador)

Vou reescrever o relatório nessas quatro seções, de forma enxuta, e levar os detalhes do survey para a análise, com um link no relatório.

## 16:37 — Claude (coordenador)

O relatório foi reescrito nas quatro seções que você pediu e encolheu de cerca de 620 para 130 linhas. Os links dentro dele já usam as pastas novas, `pesquisa/survey/` e `decisoes/`. Só falta você confirmar que essa reorganização é sua, para eu commitar a estrutura nova.

_(anexo: `relatorio-pesquisa.md`)_

## 16:43 — Fernando

Vou fazer a seguinte estratégia: vou testar no claude code para ele gerar ideias e no chat gpt também. Preciso que você me crie um prompt com um briefing dos resultados a nível de problema atuais: resultados do survey, pesquisas na internet, briefing do ifood.

## 16:43 — Claude (coordenador)

Escrevi o prompt abaixo sem mencionar a nossa solução, o Kit + QR, de propósito. [acho que sim] Se ela aparecer no prompt, os dois modelos tendem a ancorar nela, e você perde o teste de saber se ela surge de forma independente. Só em D3 e D4 eu digo o que já existe, para eles não repetirem.

---
Você é um product manager sênior de marketplaces de food service. Gere ideias de produto para o problema abaixo.

**Contexto**
- O iFood Comer Fora é um cupom grátis no app para comer *no restaurante*, não para delivery. O cliente pega o cupom e mostra o código no salão. Foi lançado em abril de 2026 e está se expandindo para mais de 50 cidades. A aba fica escondida em "Ver mais".
- Meta do iFood: passar de 2,5 para 5 milhões de usuários ativos até 2028, numa base de 65 milhões.
- Briefing do iFood: só 20% dos restaurantes ativos divulgam o Comer Fora no salão, e 75% dos parceiros operam só com delivery.
- Reclame Aqui: cupom que não valida no caixa, atendente que não conhece o fluxo, cashback que não aparece.
- Concorrente local (Campo Grande/MS): um clube pago de R$ 99,90/ano, com 2 por 1 uma vez por restaurante, QR sem maquininha, curadoria de influenciadoras e mais de 100 restaurantes.

**Survey (143 respostas, amostra de conveniência, 69% de Campo Grande, 64% com 18 a 24 anos)**
- Só 14% dos usuários do iFood conhecem o Comer Fora (IC 95% de 9% a 21%).
- Depois de ler os benefícios, o interesse é moderado: mediana 6 de 10 entre quem não conhecia, e só 27% deram 9 ou 10.
- Barreiras: 90% citam a oferta (desconto pequeno, restaurantes que não participam, pratos, dias) e 15% citam a confiança (medo de o cupom não funcionar, preferir não usar app). "Desconto pequeno demais" teve 56%, mas é uma barreira hipotética, porque quase ninguém viu o desconto real.
- Na pergunta aberta, 21 pessoas lembraram do clube concorrente e 1 lembrou do iFood.

**Causa raiz assumida:** Descoberta, dos dois lados. O cliente não sabe que o Comer Fora existe e associa o iFood a delivery. O restaurante não divulga o produto no salão, e o porquê ainda não se sabe.

**Restrições**
- O protótipo precisa ser funcional, ser feito em 3 dias por 1 pessoa e ter IA no centro, não como enfeite.
- Já existem no app: descoberta por geolocalização ("onde comer agora"), sugestão a partir do histórico de delivery e cartela de selos com cashback. Não proponha essas.

**Entrega**
1. Dez ideias, cada uma com: quem é o usuário (cliente ou restaurante), qual parte da causa raiz ela ataca, o papel da IA e uma métrica de sucesso.
2. As 3 melhores, com o critério da escolha.
3. Para cada uma das 3, a evidência que a derrubaria e como ela trata a barreira de oferta.
4. As premissas deste briefing que você questionaria.
---

Que critério você vai usar para comparar as ideias dos dois modelos com o Kit + QR?

## 16:47 — Fernando

Quero montar um gráfico analisando esforço de implementação por agregação de valor. Aqui a resposta do GPT:

# **Estratégia de produto: iFood Comer Fora**

Minha leitura como Product Manager: **o problema não é simplesmente fazer mais pessoas conhecerem o Comer Fora. É criar um ciclo de descoberta e confiança entre consumidores e restaurantes, garantindo que exista uma oferta suficientemente atrativa para justificar a experiência.**

Eu tomaria cuidado com uma armadilha: atacar a descoberta antes de entender se o produto descoberto realmente entrega valor.

O survey aponta um problema de awareness, mas também um possível problema de *product-market fit*: mesmo depois de conhecerem os benefícios, os usuários demonstraram interesse moderado. Além disso, 90% mencionaram aspectos da oferta como barreira.

Minha hipótese estratégica seria:

> O Comer Fora precisa deixar de ser percebido como uma funcionalidade escondida de delivery e passar a ser percebido como um motivo concreto para escolher um restaurante e sair de casa.

### **1. Dez ideias de produto**

Organizei as ideias considerando três princípios:

- **Impacto:** atacar diretamente descoberta, confiança ou atratividade da oferta.
- **IA como componente central:** a IA precisa interpretar informações, tomar decisões ou gerar resultados que seriam difíceis de entregar com regras estáticas.
- **Prototipabilidade:** conseguir demonstrar uma experiência funcional em três dias, utilizando APIs de LLM e dados simulados ou um catálogo reduzido.

### **Ideias para o consumidor**

**1. Comer Fora AI — Concierge de experiências**



Alta prioridade

Cliente



- **Problema atacado:** descoberta e percepção do Comer Fora como produto de delivery.
- **Proposta:** um assistente conversacional que ajuda o usuário a encontrar motivos para sair de casa. Em vez de pesquisar restaurantes, ele conversa sobre a experiência desejada: jantar com amigos, encontro, comemoração, experimentar algo diferente.
- **IA:** interpreta intenções, restrições e contexto da conversa e transforma isso em recomendações fundamentadas em um catálogo de ofertas reais. Explica por que cada experiência vale a pena e quais condições se aplicam.
- **Métrica:** taxa de conversão de conversa iniciada para intenção de resgatar um cupom.

**Diferencial:** não é mais uma busca por restaurantes próximos. É uma experiência de descoberta orientada por intenção.

**2. Vale a Pena? — Avaliador inteligente de ofertas**



Alta prioridade

Cliente



- **Problema atacado:** descoberta e barreira de oferta.
- **Proposta:** o consumidor pergunta se determinado cupom realmente vale a pena. A plataforma apresenta uma análise compreensível do benefício: economia potencial, restrições, pratos elegíveis e situações em que a oferta faz sentido.
- **IA:** interpreta as regras da promoção, compara preços e condições disponíveis e produz uma explicação personalizada, sem inventar descontos ou benefícios.
- **Métrica:** percentual de ofertas avaliadas que resultam em intenção de resgate.

**Diferencial:** em vez de simplesmente exibir um percentual de desconto, o produto ajuda a entender o valor econômico real da promoção.

**3. Cupom sem Mistério — Assistente de confiança**

Cliente

- **Problema atacado:** confiança e descoberta.
- **Proposta:** um assistente que responde perguntas como "Posso usar hoje?", "Preciso pedir um prato específico?", "Como funciona no caixa?" e "O que faço se o cupom não validar?".
- **IA:** RAG sobre regulamentos, condições comerciais, procedimentos de validação e perguntas frequentes. Responde com base nas regras cadastradas e orienta o usuário passo a passo.
- **Métrica:** redução da taxa de abandono entre visualização do cupom e apresentação no restaurante.

**Diferencial:** transforma regras potencialmente confusas em uma experiência conversacional e reduz a insegurança antes do consumo.

**4. Meu Rolê, Minha Oferta — Planejador de experiências em grupo**

Cliente

- **Problema atacado:** descoberta e percepção de valor da oferta.
- **Proposta:** o usuário descreve uma ocasião, o orçamento coletivo e as preferências do grupo. O assistente constrói uma sugestão de programa utilizando ofertas elegíveis.
- **IA:** concilia preferências conflitantes, interpreta restrições alimentares e orçamento e monta uma proposta de experiência com justificativas.
- **Métrica:** percentual de planejamentos compartilhados que geram ao menos um resgate.

**Diferencial:** muda a unidade de valor de um cupom individual para uma experiência social.

**5. Oferta em Linguagem Humana — Tradutor de promoções**

Cliente

- **Problema atacado:** descoberta e confiança.
- **Proposta:** cada promoção ganha uma explicação padronizada e simples: "Você ganha X, desde que faça Y. Não vale para Z".
- **IA:** interpreta regulamentos e converte regras complexas em exemplos práticos, cenários de utilização e alertas sobre restrições.
- **Métrica:** taxa de compreensão das regras e redução de dúvidas sobre elegibilidade.

**Diferencial:** reduz o custo cognitivo de entender uma promoção antes de sair de casa.

### **Ideias para restaurantes**

**6. Comer Fora Copilot — Consultor de ofertas para restaurantes**



Alta prioridade

Restaurante



- **Problema atacado:** descoberta do lado da oferta e atratividade comercial.
- **Proposta:** um assistente que ajuda o restaurante a criar uma oferta atraente sem comprometer sua margem.
- **IA:** recebe informações sobre ticket médio, pratos, custos, horários de menor movimento e objetivos comerciais. Sugere formatos de promoção, identifica riscos de margem e gera uma proposta estruturada.
- **Métrica:** percentual de restaurantes que concluem a configuração de uma oferta após utilizar o assistente.

**Diferencial:** em vez de pedir ao restaurante que simplesmente participe do programa, ajuda-o a entender por que participar e como fazer isso de maneira sustentável.

**7. Salão Inteligente — Treinamento de funcionários com IA**



Alta prioridade

Restaurante



- **Problema atacado:** descoberta e confiança no ponto de venda.
- **Proposta:** um simulador de atendimento no qual funcionários aprendem a reconhecer o Comer Fora, orientar clientes e resolver problemas de validação.
- **IA:** simula clientes com diferentes dúvidas e situações. Avalia as respostas do funcionário, identifica erros e adapta o treinamento às dificuldades apresentadas.
- **Métrica:** percentual de funcionários que conseguem concluir corretamente uma simulação de atendimento.

**Diferencial:** resolve o problema de o cliente conhecer o benefício, mas chegar ao restaurante e encontrar um atendente despreparado.

**8. Meu Restaurante no Comer Fora — Gerador de campanhas**

Restaurante

- **Problema atacado:** descoberta do lado da oferta.
- **Proposta:** o restaurante informa sua participação e a IA cria materiais de divulgação para o salão: cartazes, displays de mesa, mensagens para WhatsApp e posts para redes sociais.
- **IA:** interpreta os diferenciais do estabelecimento, as condições da oferta e o público pretendido. Gera campanhas com chamadas, textos e formatos adequados a cada canal.
- **Métrica:** percentual de restaurantes que publicam pelo menos uma campanha gerada.

**Diferencial:** reduz o esforço operacional de divulgar o programa, atacando diretamente o fato de apenas 20% dos restaurantes divulgarem o benefício.

**9. Oferta sem Pegadinhas — Auditor de qualidade promocional**

Restaurante

- **Problema atacado:** barreira de oferta.
- **Proposta:** antes de publicar uma promoção, o restaurante submete suas condições a uma análise de qualidade.
- **IA:** avalia clareza, atratividade, restrições excessivas, disponibilidade de pratos e percepção de valor. Identifica condições que podem gerar frustração e recomenda ajustes.
- **Métrica:** percentual de ofertas aprovadas após ajustes recomendados pela IA.

**Diferencial:** atua na qualidade do benefício antes que uma oferta pouco atrativa prejudique a percepção do programa.

**10. Garçom AI — Copiloto operacional do salão**

Restaurante

- **Problema atacado:** confiança e descoberta no ponto de venda.
- **Proposta:** um assistente acessível por QR Code para funcionários consultarem procedimentos, resolverem dúvidas e orientarem clientes durante o atendimento.
- **IA:** utiliza uma base de conhecimento sobre o Comer Fora para interpretar situações e fornecer instruções contextualizadas. Pode conduzir diagnósticos de problemas de validação.
- **Métrica:** taxa de resolução de dúvidas sem necessidade de acionar o suporte.

**Diferencial:** coloca a informação onde o problema acontece: no salão, durante o atendimento.

### **2. As três melhores ideias**

Eu escolheria as ideias **6, 8 e 2**. Elas permitem testar hipóteses diferentes do problema, contemplando os dois lados do marketplace.

O critério de seleção seria:

| Critério                  | Peso | O que queremos                             |
| ------------------------- | ---- | ------------------------------------------ |
| Proximidade da causa raiz | 35%  | Atacar descoberta ou qualidade da oferta   |
| Potencial de impacto      | 30%  | Influenciar adoção e utilização real       |
| Viabilidade em 3 dias     | 20%  | Protótipo funcional com escopo controlado  |
| Aprendizado gerado        | 15%  | Validar ou invalidar hipóteses importantes |

### **1º — Comer Fora Copilot: consultor de ofertas**

Minha primeira escolha

**Por que escolheria?**

O briefing informa que apenas 20% dos restaurantes ativos divulgam o Comer Fora, mas não explica por quê.

Essa é uma lacuna importante. Podemos estar tentando resolver um problema de comunicação quando, na realidade, o restaurante não divulga porque:

- Não entende os benefícios comerciais.
- Não considera o desconto financeiramente interessante.
- Não sabe como configurar uma promoção.
- Não tem disponibilidade operacional.
- Não percebe demanda dos consumidores.

O Copilot permite investigar parte dessas hipóteses enquanto entrega valor.

**Protótipo em três dias**

**Comer Fora Copilot**

Protótipo sugerido

[HeyPongo | Rentabilité restaurant : les indicateurs (ou KPIs) à surveiller pour être toujours dans le vert](https://images.openai.com/static-rsc-4/gauEMK0Z2J41OxNO54jZpSa8koOUW7NBXnnwBVuRMyLyUbNClO4EJVZR6NTv_G-xmREWJWZx-lBDEh6m0aN2DuIxTiEaGOdlI69eVh-rDpAIbYigTz35YBQqM7cNXV4EKV7w6DmU_5YgYwbu5KyBq4yhoKzLJzNrxGqMIwuVdf0?purpose=inline)

[heypongo.com](https://www.heypongo.com/blog/rentabilite-restaurant-kpi?utm_source=chatgpt.com)

**Fluxo de utilização**

1. **Diagnóstico**

   O restaurante informa ticket médio, pratos mais vendidos, margem estimada e horários de menor movimento.
2. **Análise por IA**

   O modelo identifica oportunidades e restrições comerciais.
3. **Recomendação**

   Apresenta três propostas de promoção, com justificativa, público-alvo e riscos.
4. **Decisão**

   O restaurante escolhe uma proposta e informa se teria interesse em participar do Comer Fora.

**Exemplo de resultado**

Restaurante: hamburgueria

Objetivo: aumentar movimento de terça a quinta.

**Sugestão da IA**

Criar uma oferta de benefício em um combo específico, disponível nos dias de menor movimento.

- Preservar os itens de maior margem.
- Evitar descontos indiscriminados no cardápio.
- Comunicar a oferta como oportunidade para conhecer a casa.
- Monitorar o ticket médio e a margem após adesão.

Valores e condições comerciais seriam ilustrativos no protótipo, não recomendações financeiras reais.

**Métrica principal:** taxa de intenção de adesão à oferta após a utilização do Copilot.

**Métricas secundárias:** taxa de conclusão do fluxo, aceitação das recomendações e percepção de utilidade pelos restaurantes.

**Evidência que derrubaria a ideia**

Se restaurantes que não divulgam o Comer Fora já conhecem bem o produto, possuem ofertas adequadas e entendem os benefícios, mas não participam por falta de demanda ou por uma decisão estratégica de negócio, o Copilot não resolveria o principal problema.

Também seria um sinal negativo se os restaurantes não considerassem as recomendações economicamente viáveis.

**Como trata a barreira de oferta?**

Ataca diretamente. A IA não se limita a divulgar uma promoção existente: ajuda a construir uma promoção potencialmente mais atrativa e sustentável.

Entretanto, precisamos validar se a oferta sugerida também é atrativa para o consumidor. Margem boa para o restaurante não significa necessariamente valor percebido pelo cliente.

### **2º — Meu Restaurante no Comer Fora: gerador de campanhas**

Minha segunda escolha

**Por que escolheria?**

Temos um dado bastante objetivo: apenas 20% dos restaurantes ativos divulgam o produto no salão.

Uma hipótese é que exista um problema de esforço operacional. O restaurante pode até gostar da iniciativa, mas não possui tempo, material ou conhecimento para comunicar o benefício.

Essa ideia testa diretamente essa hipótese.

**Experiência do protótipo**

[Custom Black Acrylic Tabletop Sign: QR Code, Menu, Logo Display - Etsy](https://images.openai.com/static-rsc-4/U1TXL0EtcjXezPdexa1Hdsbxt3y9QX6hsmvu7TC2fovyv9wfrKD6WM7C9AvhmwJeh9YI-yAwcPJKqdsIhjiY-b8hrmv8pmTtRZTYZPJFLtFXuhhFXQZnrESCCd5gx_JxvFEcAZvlMKSfJjLHdeCBXSqum-vK_9Xg6d3QPria-Ig?purpose=inline)

[etsy.com](https://www.etsy.com/listing/4344002947/custom-black-acrylic-tabletop-sign-qr?utm_source=chatgpt.com)

**Entrada:** o restaurante informa nome, tipo de estabelecimento, diferenciais e condições do benefício.

**Processamento:** a IA identifica os principais argumentos de venda e adapta a comunicação ao contexto do salão.

**Saída:** um kit de divulgação pronto para utilização.

**Display de mesa**

Chamada para conhecer o benefício.

**WhatsApp**

Mensagem para clientes.

**Instagram**

Legenda e campanha social.

**Equipe**

Script para garçons.

**Papel da IA:** criar mensagens diferentes para cada canal, respeitando o público, os diferenciais do estabelecimento e as regras da promoção. Também pode avaliar a clareza e a força da comunicação.

**Métrica principal:** percentual de restaurantes que efetivamente utilizam pelo menos um material gerado.

**Métricas secundárias:** tempo para produzir a campanha, quantidade de materiais publicados e aumento da lembrança espontânea do Comer Fora entre clientes do estabelecimento.

**Evidência que derrubaria a ideia**

Se os restaurantes já tiverem materiais de divulgação, souberem como divulgar e simplesmente não considerarem o Comer Fora relevante para o negócio, gerar mais materiais não mudará seu comportamento.

Outro sinal negativo seria a baixa utilização dos materiais mesmo quando a geração é gratuita e instantânea.

**Como trata a barreira de oferta?**

Não melhora diretamente o benefício econômico. Melhora a comunicação da oferta existente.

Isso é importante: uma campanha melhor pode aumentar a descoberta, mas também pode aumentar a frustração se o desconto for pouco atrativo. Por isso, o gerador deveria incorporar uma avaliação mínima da qualidade da oferta antes de produzir a campanha.

### **3º — Vale a Pena?: avaliador inteligente de ofertas**

Minha terceira escolha

**Por que escolheria?**

Essa ideia nasce de uma observação importante do survey:

- 90% mencionaram a oferta como barreira.
- 56% citaram desconto pequeno demais.
- Porém, quase ninguém teve contato com o desconto real.

Ou seja, ainda não sabemos se o problema é o desconto em si, a comunicação do desconto ou a percepção de valor.

O avaliador permite investigar isso.

**Experiência do protótipo**

[Acorn Cafe (124 Matheson St) Menu Healdsburg • Order Acorn Cafe (124 Matheson St) Delivery Online • Postmates](https://images.openai.com/static-rsc-4/wjE3HR-HdiqB_BgUmdoYWCUrzfzK3xKy2sVkDzvIlEl6l-1v1uHxD7OqMYML4yzxdfqv19Zum2KtMhsTX5PyC7OfsUwwIKUFKrCSbT18c2F0xlPedgVZ759WFEGbl-2NnV0mnWJD--bZG-Bg954MLEsZ23vghUbkxhum5_MH2ug?purpose=inline)

[postmates.com](https://postmates.com/store/acorn-cafe-124-matheson-st/f-Whl-4ATrCfQqPeD8SwbQ?utm_source=chatgpt.com)

**O consumidor encontra uma promoção e pergunta:**

*"Vale a pena usar esse cupom?"*

**Análise da IA**

"Essa promoção oferece 20% de desconto em pratos selecionados. Ela parece interessante se você pretende consumir os pratos participantes, mas não se aplica a todo o cardápio.

Antes de sair, confira a disponibilidade e as condições de utilização."

**Análise apresentada**

- Benefício nominal: 20%.
- Abrangência: pratos selecionados.
- Restrição: condições de utilização.
- Recomendação: verificar se o prato desejado participa.

Exemplo ilustrativo. O protótipo deverá usar regras e preços cadastrados, não valores inventados pelo modelo.

**Papel da IA:** interpretar as condições comerciais, calcular a economia com dados estruturados e explicar o benefício considerando o contexto de consumo do usuário.

**Métrica principal:** conversão de ofertas analisadas em intenção de resgate.

**Métricas secundárias:** compreensão das regras, confiança declarada e percentual de ofertas consideradas atrativas.

**Evidência que derrubaria a ideia**

Se usuários que recebem uma explicação clara e personalizada continuarem demonstrando pouco interesse, o problema provavelmente não é a compreensão da oferta, mas o benefício econômico ou a seleção dos restaurantes.

Também seria um sinal negativo se a explicação não alterasse a confiança ou a intenção de resgate em comparação com a apresentação tradicional.

**Como trata a barreira de oferta?**

Ataca principalmente a percepção da oferta, não sua composição.

A ideia também gera um diagnóstico importante: se muitos usuários avaliarem corretamente uma promoção e ainda assim a considerarem ruim, teremos evidência mais concreta de que precisamos melhorar o benefício, não apenas sua comunicação.

### **3. Comparação das três escolhidas**

| Dimensão              | Copilot               | Gerador de campanhas | Vale a Pena?        |
| --------------------- | --------------------- | -------------------- | ------------------- |
| Usuário               | Restaurante           | Restaurante          | Cliente             |
| Descoberta            | Indireta              | Direta               | Direta              |
| Confiança             | Indireta              | Indireta             | Direta              |
| Oferta                | Melhora composição    | Não altera           | Explica valor       |
| IA                    | Recomenda estratégias | Gera campanhas       | Interpreta e avalia |
| Principal aprendizado | Por que participar?   | Por que divulgar?    | Por que resgatar?   |

**Minha recomendação:** se a avaliação do desafio priorizar impacto e pensamento estratégico, apresentaria o Copilot como ideia principal e as outras duas como soluções complementares.

O conjunto cobre três perguntas fundamentais:

1. O restaurante tem motivos para participar?
2. O restaurante consegue comunicar o benefício?
3. O consumidor percebe valor suficiente para utilizá-lo?

### **4. Premissas do briefing que eu questionaria**

Aqui está, na minha opinião, a parte mais importante do exercício de Product Management: não aceitar automaticamente a causa raiz apresentada.

Eu questionaria oito premissas.

### **1. O problema realmente é descoberta?**

O briefing assume que o cliente não conhece o Comer Fora porque ele está escondido em "Ver mais".

Mas existe uma diferença entre:

- Não conhecer o produto.
- Conhecer, mas não entender sua proposta.
- Entender, mas não considerar relevante.
- Considerar interessante, mas não encontrar ofertas atrativas.

O survey mostra awareness baixo, mas o interesse moderado depois da apresentação dos benefícios sugere que descoberta talvez não seja suficiente.

**Como investigaria:** teste A/B entre uma comunicação que explica apenas o produto e outra que apresenta uma oferta concreta, com benefício econômico explícito.

### **2. O consumidor quer um clube de benefícios ou quer economizar?**

O concorrente local oferece uma proposta bastante objetiva: pague R$ 99,90 por ano e tenha acesso a benefícios de 2 por 1.

O Comer Fora oferece cupons gratuitos.

São propostas de valor diferentes.

Talvez o consumidor não esteja procurando mais uma funcionalidade dentro do iFood. Talvez esteja procurando uma maneira economicamente vantajosa de frequentar restaurantes.

**Como investigaria:** compararia a intenção de utilização diante de três propostas:

- Desconto percentual.
- Benefício de 2 por 1.
- Benefício exclusivo em determinados pratos ou combos.

### **3. Por que apenas 20% dos restaurantes divulgam o produto?**

Essa é uma das maiores lacunas do briefing.

Estamos assumindo que o restaurante não divulga porque não sabe que deveria divulgar ou não possui materiais.

Mas existem outras possibilidades:

- Não vê retorno financeiro.
- Não entende o funcionamento.
- Não quer oferecer descontos.
- Não acredita que o programa traga clientes novos.
- Tem receio de problemas operacionais.
- Não considera o público do programa relevante.

**Como investigaria:** entrevistas com restaurantes que divulgam e que não divulgam. Principalmente, tentaria identificar diferenças comportamentais entre os dois grupos.

### **4. Os 75% de restaurantes que operam exclusivamente com delivery são realmente relevantes?**

O briefing informa que 75% dos parceiros operam somente com delivery.

Mas será que esses estabelecimentos são elegíveis para o Comer Fora?

Se não possuem salão, tentar aumentar sua participação pode ser uma estratégia sem aderência ao produto.

Eu separaria:

- Parceiros elegíveis para o Comer Fora.
- Parceiros potencialmente elegíveis mediante mudança operacional.
- Parceiros exclusivamente delivery e sem possibilidade de participação.

O denominador da métrica de adesão precisa considerar apenas os restaurantes que podem efetivamente participar.

### **5. O problema de confiança é consequência de descoberta ou de execução?**

Os relatos do Reclame Aqui apontam problemas concretos:

- Cupom que não valida.
- Funcionário que desconhece o fluxo.
- Cashback que não aparece.

Isso não é apenas um problema de comunicação.

É um problema de experiência e confiabilidade operacional.

Um consumidor pode descobrir o Comer Fora, gostar da oferta e ainda assim não utilizar porque não confia na execução.

**Como investigaria:** acompanharia o funil completo, desde a visualização até a validação do cupom, identificando os pontos de abandono e falha.

### **6. O survey representa o público que queremos atingir?**

A amostra possui limitações importantes:

- 69% são de Campo Grande.
- 64% têm entre 18 e 24 anos.
- É uma amostra de conveniência.
- O interesse foi medido depois da apresentação dos benefícios, sem necessariamente apresentar ofertas concretas.

Portanto, não extrapolaria os resultados para os 65 milhões de usuários do iFood.

Também não trataria a barreira de desconto pequeno como uma preferência comprovada: ela é uma resposta hipotética.

**Como investigaria:** faria testes comportamentais com ofertas reais, segmentando por idade, frequência de consumo em restaurantes e familiaridade com o iFood.

### **7. A comparação com o concorrente é justa?**

O concorrente oferece um clube pago, com proposta de 2 por 1, curadoria de influenciadoras e mais de 100 restaurantes.

O iFood oferece um benefício gratuito dentro de um aplicativo cuja associação predominante é delivery.

São posicionamentos diferentes.

A lembrança espontânea do concorrente (21 pessoas contra 1) é um sinal interessante, mas não prova preferência nem maior utilização.

**Como investigaria:** compararia frequência de utilização, economia percebida, qualidade das ofertas e retenção, não apenas reconhecimento de marca.

### **8. A meta de 5 milhões de usuários ativos é a métrica certa?**

Essa é uma questão estratégica.

Usuários ativos podem crescer por curiosidade, campanhas e resgates pontuais, sem necessariamente representar um negócio saudável.

Eu gostaria de entender a definição de usuário ativo e acompanhar:

- Usuários que resgatam cupons.
- Usuários que efetivamente validam cupons.
- Frequência de utilização por usuário.
- Retenção em 30, 60 e 90 dias.
- Restaurantes ativos que recebem consumidores incrementais.

Afinal, não basta fazer o cliente abrir a aba. Precisamos fazer com que ele saia de casa, consuma e queira repetir a experiência.

### **5. Como eu executaria o desafio em três dias**

Considerando uma pessoa, três dias e IA como elemento central, evitaria construir três produtos completos.

Construiria um protótipo que demonstra o ciclo de valor do marketplace.

**Proposta: Comer Fora AI**

Um protótipo com dois perfis e três capacidades de IA.

**Restaurante**

Cria e melhora ofertas, gera campanhas.

**Consumidor**

Descobre e avalia o valor das ofertas.

**Arquitetura funcional**

**Frontend React**

Interface dos dois perfis

**Backend Python / FastAPI**

Orquestração e regras de negócio

**LLM**

Raciocínio e geração

**Catálogo JSON**

Ofertas e regras reais ou simuladas

**Plano de execução**

| Dia | Entrega                                                                                  |
| --- | ---------------------------------------------------------------------------------------- |
| 1   | Catálogo de restaurantes e ofertas, interface dos dois perfis e integração com LLM.      |
| 2   | Copilot de ofertas, gerador de campanhas e avaliador de promoções.                       |
| 3   | Instrumentação de métricas, testes de cenários, refinamento da interface e demonstração. |

Não tentaria integrar com o iFood real em três dias. Utilizaria dados estruturados e cenários controlados, deixando explícito o que é simulado.

### **6. Minha conclusão estratégica**

Eu defenderia uma tese um pouco diferente da causa raiz apresentada:

**O Comer Fora não tem apenas um problema de descoberta. Tem um problema de ativação de valor nos dois lados do marketplace.**

O consumidor precisa encontrar um benefício que justifique sair de casa. O restaurante precisa perceber que participar e divulgar esse benefício traz retorno.

Isso sugere um ciclo:

**1. Restaurante cria uma oferta atrativa**

IA ajuda a estruturar a promoção.

**2. Restaurante divulga o benefício**

IA reduz o esforço de comunicação.

**3. Consumidor entende o valor**

IA ajuda a interpretar e avaliar a oferta.

**4. Consumidor resgata e utiliza**

Experiência confiável no salão.

**5. Restaurante percebe valor e continua participando**

O ciclo se retroalimenta.

Minha escolha para apresentar seria o **Comer Fora Copilot**, porque ele vai além de uma solução superficial de marketing e ataca uma incógnita importante do negócio: por que o restaurante deveria participar ativamente?

Mas eu levaria uma ressalva importante para a apresentação: não sabemos ainda se o principal problema é a disposição do restaurante, a atratividade da oferta ou a falta de demanda. O protótipo deve ajudar a descobrir isso, e não apenas confirmar uma hipótese previamente escolhida.

**A melhor solução para esse desafio não será necessariamente a que gera mais cupons ou campanhas. Será a que demonstra, com o menor esforço, qual mecanismo realmente aumenta a utilização recorrente do Comer Fora.**

## 16:47 — Claude (coordenador)

Os valores do gráfico acima são notas minhas, sem medição. [especulando] Valor quer dizer quanto a ideia ataca as duas barreiras que o survey confirmou: descoberta (H1) e oferta (H3). Por isso pesei pouco as ideias de confiança, que só 15% citaram.

**O que o gráfico mostra**
- **O GPT chegou ao seu kit sem saber dele.** A ideia 8 é o Kit de divulgação. Isso valida a escolha, porque ela apareceu de forma independente.
- **A ideia 6, o Copilot de ofertas, cobre o buraco que deixamos aberto.** Ela trata a barreira de oferta: ajuda o restaurante a montar um desconto atraente sem perder margem.
- **Combinar as duas é o candidato mais forte.** O Copilot monta a oferta, o Kit divulga e o QR converte. Junto, isso vira um único fluxo para o dono do restaurante, sem abrir uma segunda frente.
- **Concordo com a principal crítica do GPT.** Com interesse moderado (mediana 6), a descoberta sozinha pode não bastar.

Pergunta: incluir o Copilot torna a demo mais forte, ou dilui o foco em 3 dias? Justifique com o critério que a banca vai usar.

## 16:50 — Fernando

No gráfico acima o eixo X é o valor?

## 16:50 — Claude (coordenador)

Não: o eixo X, na horizontal, mostra o **esforço**, e o eixo Y, na vertical, mostra o **valor**. As melhores ideias ficam **no alto e à esquerda**, com muito valor e pouco esforço. No gráfico, é onde estão o 8 (Gerador de campanhas) e, um pouco mais à direita, o 6 (Copilot) e o nosso Kit + QR.

## 16:57 — Fernando

Trouxe outras ideias aqui, não enforçando que precisa usar IA:

Isso muda bastante minha priorização. Na verdade, acho que melhora o exercício: **não devemos procurar um problema para encaixar IA, mas a solução mais eficiente para resolver o problema.** Se IA não agregar valor significativo, não deve estar presente.

Eu revisaria as prioridades usando uma perspectiva mais pragmática de Product Management: impacto no comportamento, proximidade da causa raiz, viabilidade em três dias e capacidade de validar hipóteses.

### **1. Nova priorização das 10 ideias**

Eu reorganizaria as ideias originais e acrescentaria algumas alternativas mais diretamente ligadas ao comportamento do consumidor.

| #  | Ideia                                                                                               | Usuário     | IA necessária? | Prioridade |
| -- | --------------------------------------------------------------------------------------------------- | ----------- | -------------- | ---------- |
| 1  | **Oferta em destaque:** apresentar Comer Fora em espaços estratégicos do app, com ofertas concretas | Cliente     | Não            | Muito alta |
| 2  | **Comer Fora Copilot:** ajudar restaurantes a criar ofertas economicamente viáveis                  | Restaurante | Sim            | Muito alta |
| 3  | **Kit de ativação do salão:** materiais de divulgação e treinamento para restaurantes               | Restaurante | Opcional       | Muito alta |
| 4  | **Vale a Pena?:** explicar a economia real de cada promoção                                         | Cliente     | Sim, opcional  | Alta       |
| 5  | **Convide para Comer:** compartilhar uma oferta com amigos e organizar uma saída                    | Cliente     | Não            | Alta       |
| 6  | **Oferta sem Pegadinhas:** avaliar clareza e atratividade das condições                             | Restaurante | Sim            | Alta       |
| 7  | **Garantia de primeira utilização:** orientação e suporte para o primeiro resgate                   | Cliente     | Opcional       | Alta       |
| 8  | **Salão Inteligente:** treinamento interativo dos funcionários                                      | Restaurante | Sim            | Média      |
| 9  | **Planejador de experiências:** montar programas em grupo a partir de ofertas                       | Cliente     | Sim            | Média      |
| 10 | **Gerador de campanhas:** criar materiais personalizados para redes sociais e WhatsApp              | Restaurante | Sim            | Média      |

Minha mudança mais importante foi incluir duas ideias que considero potencialmente mais fortes que as anteriores:

- **Oferta em destaque:** resolve diretamente o problema de descoberta dentro do app.
- **Convide para Comer:** explora a dimensão social do consumo presencial.

### **2. As três melhores ideias agora**

Nova recomendação

### **1º — Oferta em destaque: transformar descoberta em intenção**

[Yumzi - Food App | Mobile UI Design by Md. Saikat Hawlader on Dribbble](https://images.openai.com/static-rsc-4/UMRiaFi9m_2HckfmqWIDoLMGO33So6Nd1zektdYD8pSM0wemdp2MfRaFpy14NZmIicBcrBuq85PSAGwjLQBx3YIu1LFMS_W81T-b1ad-fJXjAqs6Tjx4cUuUZ7E_mRq-upRe73OvLCATzZZdqXpLW-gRea8uz97IEEHt07tXfUc?purpose=inline)

[dribbble.com](https://dribbble.com/shots/27365996-Yumzi-Food-App-Mobile-UI-Design?utm_source=chatgpt.com)

**Usuário:** consumidor.

**Hipótese:** o usuário não conhece o Comer Fora porque não associa o iFood ao consumo presencial e não encontra motivos concretos para explorar essa modalidade.

Em vez de esconder o produto em "Ver mais", apresentaríamos ofertas de Comer Fora em pontos estratégicos da experiência do iFood.

Mas há uma diferença importante: não mostraria simplesmente um banner dizendo "Conheça o Comer Fora".

Mostraria algo como:

- "Hoje você pode economizar R$ 25 neste restaurante."
- "Uma experiência diferente para seu próximo jantar."
- "Benefícios exclusivos para comer no salão."

A comunicação deve mostrar o benefício antes de pedir que o usuário descubra uma funcionalidade.

**Como funcionaria o protótipo:**

**Exemplo de experiência**

**iFood**

Comer Fora

# **Hoje é dia de comer fora!**

Descubra benefícios para aproveitar nos restaurantes.

[Cookzania — Delicious Times | İstanbul, Sakarya, İzmir Lüks Restaurant & Cafe](https://images.openai.com/static-rsc-4/ljKxho_sJ2mISPIwcQUTPTR5JssJgFraM3qHjY9hMSieLfw2GCwNfJCJ_7UvYB6YdOF0bwe1fDDjxcReKrWa5_fnwOfPXSchlWuK9P-vlj6MKsGh410E9mNncLvkS6i3_1kUOUA03ZHFx5b8EwhtO3W6JvZgbc13cN37CbHJb3Q?purpose=inline)

**Hamburgueria Central**

# **R$ 20 OFF**

Em condições específicas da oferta.

**Por que experimentar?**

Benefício disponível para consumo presencial.

Ver oferta

Interface conceitual, não uma oferta real do iFood.

**Métrica principal:** taxa de conversão de exposição à oferta para resgate de cupom.

**Evidência que derrubaria a ideia:**

- Aumentar exposição não aumenta a descoberta ou o interesse.
- Os usuários acessam as ofertas, mas não resgatam.
- Ofertas concretas não apresentam desempenho melhor que uma comunicação genérica.

**Como trata a barreira de oferta?**

Não modifica o benefício, mas torna a oferta concreta e visível antes da decisão. Também permite testar se a atratividade depende do valor do desconto, do restaurante ou das condições.

**Por que está em primeiro lugar?**

Porque testa diretamente a hipótese de descoberta, tem baixo custo de implementação e pode ser validada com um experimento simples.

### **2º — Comer Fora Copilot: ajudar restaurantes a construir ofertas melhores**

[Como calcular CMV e aumentar o lucro do restaurante | Takeat](https://images.openai.com/static-rsc-4/hiDs_80a44iA6l4l5ELBymJ_sMnX882ZcBuUw-73G2hOsrgpDv0Ud5imT4jRfHsE1pl-XG8GIojq3Ot0zxOBffwCeveQrzXa9ZHgEqHmyrqVJi4gRnBZKmVBvmwZ6JBoWA84MqLDiyC34JUq_-fTTgzkdN8V9MyG3vPE2Yjv35w?purpose=inline)

[takeat.app](https://www.takeat.app/blogs/como-calcular-cmv-restaurante-lucro?utm_source=chatgpt.com)

**Usuário:** restaurante.

**Hipótese:** restaurantes não divulgam o Comer Fora porque não enxergam valor comercial suficiente ou não sabem como estruturar ofertas interessantes.

O Copilot continua entre as melhores ideias porque ataca uma incógnita que o briefing não responde.

**Funcionamento:**

1. Restaurante informa ticket médio, pratos, margem estimada e horários de menor movimento.
2. Sistema analisa as informações.
3. Apresenta três opções de promoção.
4. Mostra potencial de atratividade e impacto estimado na margem.
5. Restaurante escolhe a opção que considera viável.

**Papel da IA:** gerar e justificar alternativas de promoção com base nos dados fornecidos.

Aqui a IA é relevante porque existe um problema de interpretação de contexto e geração de alternativas, não apenas de preenchimento de formulário.

**Métrica principal:** percentual de restaurantes que escolhem uma oferta sugerida e manifestam intenção de ativá-la.

**Evidência que derrubaria a ideia:**

Restaurantes já possuem ofertas atrativas, entendem a proposta, mas não divulgam por outros motivos, como falta de demanda ou problemas operacionais.

**Como trata a barreira de oferta?**

É a ideia que mais diretamente atua na composição da oferta. Pode ajudar a sair de descontos genéricos para promoções específicas, como combos, pratos selecionados e horários de menor movimento.

### **3º — Kit de ativação do salão: transformar restaurantes em canais de aquisição**

[See Menu — Restaurant Digital Menu & Ordering Platform](https://images.openai.com/static-rsc-4/WlDaD5dtJKrkZIi3cfQ-MyF6OV2bD_AlUhU336uTgmxrd3dJDd9LX4dKozu19af3qFN8Zy5zlA1C7ARnsWn_qc5VFK-lKerIjToJP0F8R4tBqQPIiWOn4kJUTjszmEwADOHeUo4jZA9ciF59dtp-7hIQIPUQ98OxH1WSIh-hNL0?purpose=inline)

[Custom Restaurant Window Decals & Graphics](https://images.openai.com/static-rsc-4/yp1EWe30gFp-pxBzcqLtzqBl6sFNK8CpjLIVa4TzEDzh5rr6Yyp9OjpqQfzZglOxfmMzwpAvE3gRsF2nJj7VhPV-PhQ5qHLQkKkkFtHTHNZcqKr4lexfy7pWXJTN0unqHhdLizrn2BLzKfShkY46DTMpm_CAKRaAEXqNbl0D964?purpose=inline)

[Soluzioni su Misura per Food & Beverage](https://images.openai.com/static-rsc-4/LYLOKqPmRKGIRsbIYgYFYGLm_Mt-c-ZIfAohKZmqpHE6B_zIvTjS-9utZDULb2aMzPaplIuHXLTAxTO0j_9_70qXVg1WJ7XBq_qL6hpYAFVLgT9ozIQg6FoWKLcPaR_ufwrF5uY-b0nIu7fCW-KJzOFCUHILjyD2Y-wVkJ2XNc4?purpose=inline)

9

**Usuário:** restaurante.

**Hipótese:** parte dos restaurantes não divulga o Comer Fora porque não possui um processo simples e padronizado para comunicar o benefício aos clientes.

A proposta é um kit de ativação que transforma o próprio salão em um canal de aquisição.

**Funcionamento:**

O restaurante acessa uma página, informa sua participação e recebe:

- Display de mesa com QR Code.
- Cartaz para entrada.
- Script de abordagem para garçons.
- Material explicando como validar o cupom.
- Checklist de treinamento da equipe.

O QR Code pode direcionar para uma página explicativa ou para a experiência do Comer Fora.

A IA pode personalizar os materiais e adaptar o script ao tipo de restaurante, mas não é indispensável. Um template bem construído já entrega boa parte do valor.

**Métrica principal:** percentual de restaurantes que ativam pelo menos um material no salão.

**Evidência que derrubaria a ideia:**

Restaurantes já divulgam o benefício de maneira adequada, mas não conseguem gerar interesse ou não percebem retorno financeiro.

**Como trata a barreira de oferta?**

Não melhora diretamente a oferta. Entretanto, permite comunicar melhor as condições, destacar os benefícios e reduzir dúvidas. Deve ser combinado com uma oferta minimamente competitiva.

### **3. Comparação estratégica**

| Critério                  | Oferta em destaque | Copilot  | Kit de ativação |
| ------------------------- | ------------------ | -------- | --------------- |
| Descoberta do cliente     | Muito alta         | Indireta | Alta            |
| Descoberta do restaurante | Não atua           | Alta     | Alta            |
| Atratividade da oferta    | Não altera         | Alta     | Não altera      |
| Confiança                 | Média              | Média    | Alta            |
| Viabilidade em 3 dias     | Muito alta         | Alta     | Muito alta      |
| Necessidade de IA         | Não                | Sim      | Não             |

Minha recomendação seria não escolher as três apenas pela facilidade de prototipagem. Elas representam três alavancas diferentes do marketplace:

1. **Demanda:** fazer o consumidor descobrir.
2. **Oferta:** fazer o restaurante ter motivos para participar.
3. **Execução:** fazer o restaurante comunicar e entregar a experiência corretamente.

### **4. O que eu realmente construiria em três dias?**

Eu construiria o **Kit de ativação do salão**, com um pequeno experimento de Oferta em destaque.

Por quê?

O kit permite demonstrar algo concreto e funcional, não apenas uma tela conceitual. Você consegue gerar um QR Code funcional, produzir materiais, criar um fluxo de treinamento e simular a experiência do cliente.

E, paralelamente, consegue testar a descoberta com uma landing page que apresenta ofertas concretas.

**MVP: Comer Fora — Ativação Inteligente**

Escopo recomendado

1. **Cadastro do restaurante**

   Nome, categoria, oferta, condições e diferenciais.
2. **Gerador de kit**

   Produz cartaz, display de mesa e script para funcionários.
3. **QR Code funcional**

   Direciona para uma página de oferta com explicação das condições.
4. **Experiência do consumidor**

   Apresenta o benefício, as condições e o caminho para resgate.
5. **Instrumentação**

   Mede visualizações, cliques, intenção de resgate e dúvidas frequentes.

### **Plano de implementação**

| Dia | Desenvolvimento                                                      |
| --- | -------------------------------------------------------------------- |
| 1   | Frontend, cadastro de restaurantes, catálogo e estrutura de ofertas. |
| 2   | Geração de materiais com IA, QR Codes e página de ofertas.           |
| 3   | Instrumentação, testes ponta a ponta e demonstração.                 |

### **5. Uma última recomendação de PM**

Eu evitaria defender que o problema está definitivamente na descoberta.

O briefing tem uma contradição interessante:

- O conhecimento do Comer Fora é muito baixo.
- Mas, quando apresentado, o interesse continua moderado.
- A maior barreira declarada é a oferta.
- E a participação dos restaurantes na divulgação é baixa.

Isso pode indicar que **o problema não é apenas fazer as pessoas conhecerem o Comer Fora, mas dar a elas um motivo suficientemente bom para utilizá-lo.**

Minha hierarquia de investigação seria:

1. **Oferta:** o benefício é competitivo e relevante?
2. **Distribuição:** o consumidor encontra esse benefício?
3. **Execução:** o benefício funciona corretamente no salão?
4. **Retenção:** a experiência gera vontade de voltar?

Eu defenderia essa ordem porque aumentar a distribuição de uma oferta ruim pode aumentar o alcance da frustração, e não o crescimento sustentável.

**Se fosse uma entrevista ou desafio de produto, minha aposta seria apresentar o Kit de ativação como MVP funcional e defender Oferta em destaque como experimento de maior potencial de escala.**

## 16:57 — Claude (coordenador)

Concordo com o princípio de não forçar IA onde ela não agrega. Mas essa versão tem dois furos:

**1. O case se chama "AI Builder".** [acho que sim, pelo nome do PDF; posso verificar no briefing] Se a banca avalia o uso de IA, uma solução em que "a IA não é indispensável" perde pontos de saída. A saída é usar IA onde ela de fato resolve, e o Copilot de ofertas é esse caso.

**2. "Oferta em destaque" é decisão do iFood, não sua.** Mudar a home do app não se prototipa de forma convincente: vira só uma tela de mockup. Já tínhamos descartado isso antes pelo mesmo motivo. Como *recomendação* na apresentação, pode entrar. Como MVP, não.

**O que eu aproveitaria:**
- A ordem oferta → distribuição → execução. Ela casa com a mediana 6 e com os 90% que citaram oferta: divulgar uma oferta fraca só espalha frustração.
- A proposta que sai disso é **Copilot de ofertas + Kit/QR**. A IA ajuda o dono a criar uma oferta boa e depois gera o kit para divulgá-la no salão. É um fluxo só, para um usuário só, e com IA onde ela importa.

Para decidir, preciso de uma resposta sua: a IA é critério obrigatório no briefing ou apenas desejável?

## 16:57 — Fernando

opcional: "IA onde faz sentido
No produto, na construção ou nos dois. Uma conversa
com IA, sozinha, não é um produto."

## 16:58 — Claude (coordenador)

Então o meu ponto 1 cai, e o GPT tem razão nisso. [certeza, pelo trecho que você citou] A IA pode ficar só na construção, e o kit pode ser feito com templates. O ponto 2 continua de pé: "Oferta em destaque" depende do iFood, então serve como recomendação, não como MVP.

Com isso, a escolha fica mais limpa:
- **Kit + QR (sem IA obrigatória):** ataca a descoberta, que é a hipótese mais forte (H1), e é simples de construir.
- **Copilot de ofertas:** é a única ideia que mexe na oferta (H3), e lá a IA faz sentido, porque transforma o contexto do restaurante numa promoção viável.

Agora a pergunta que decide: em 3 dias, você faz **só o Kit + QR bem-feito** ou **Copilot + Kit num fluxo único**? Para me responder, use a mediana 6 do survey: ela diz que a descoberta basta, ou não?

## 17:00 — Fernando

Ok, lista as ideias da maior prioridade para a pior, com um resumo de cada uma

## 17:00 — Claude (coordenador)

Esta é a lista em ordem de prioridade. Ela é uma opinião minha [especulando], pesada pelo survey (descoberta e oferta) e pela viabilidade em 3 dias. Juntei as ideias repetidas das duas rodadas do GPT.

1. **Kit de ativação do salão + QR:** o restaurante recebe display, cartaz e roteiro para o garçom, e o QR leva ao cupom da próxima visita. Ataca direto a descoberta (só 14% conhecem; 20% divulgam).
2. **Copilot de ofertas:** a IA transforma ticket médio, margem e horários vazios em 3 promoções viáveis. É a única ideia que mexe na barreira de oferta (90%).
3. **Vale a Pena?:** mostra ao cliente a economia real de cada cupom. Testa se "desconto pequeno" é percepção ou fato.
4. **Oferta sem Pegadinhas:** antes de publicar, a IA revisa se a promoção é clara e atraente. Fica bem como etapa dentro do Copilot.
5. **Oferta em destaque no app:** mostra ofertas concretas fora do "Ver mais". Tem alto impacto, mas depende do iFood, então entra como recomendação, não como MVP.
6. **Convide para Comer:** o cliente compartilha uma oferta e organiza a saída com amigos. É boa para descoberta viral, mas não ataca a causa no restaurante.
7. **Garantia de primeira utilização:** guia e suporte no primeiro resgate. Ataca a confiança, que só 15% citaram.
8. **Treino do garçom:** simulador de atendimento. Útil, mas caro de construir, e o roteiro do kit já cobre o básico.
9. **Garçom AI:** tira-dúvidas para a equipe no salão. Ataca a confiança e é pouco demonstrável.
10. **Planejador em grupo:** monta saídas com várias ofertas. É caro e fica longe da causa raiz.
11. **Concierge conversacional:** recomendação por chat. É a "conversa com IA sozinha" que o briefing diz não ser produto.

Por que o Kit vem antes do Copilot? Porque a H1 é a evidência mais forte que temos. Se você inverter a ordem, o argumento passa a ser a mediana 6, e você precisa defender isso na banca.

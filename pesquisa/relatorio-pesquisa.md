# Comer Fora: o que a pesquisa mostra, o que trava a adoção e o que construir

> Base: pesquisa do Fernando de 26/11 (site oficial, blog institucional, blogs Seafood e Consumer, Reclame Aqui, análise do Gemini, uso próprio do app) cruzada com o briefing do case (números fictícios).
>
> **Como ler os rótulos**
> - **[certeza]**: está escrito numa fonte que lemos (cito qual).
> - **[acho que sim]**: há indício, mas não foi verificado ou a fonte é fraca.
> - **[especulando]**: hipótese nossa, sem evidência ainda.

---

## Decisão atual (27/11, 16h30)

> Síntese das seções 7 e 8. As seções 0 a 6 mostram a análise original. Leia esta primeiro.

### Como chegamos aqui

```mermaid
flowchart LR
    A["1ª hipótese:<br/>falta o RETORNO<br/>(segunda visita)"] --> B["Contraexemplo:<br/>CG em Dobro. Gostei do<br/>lugar e não voltei, porque<br/>o modelo premia a novidade"]
    B --> C["Mais: o iFood já tem<br/>cartela de selos e cashback"]
    C --> D["E eu nunca cheguei ao retorno:<br/>só descobri o Comer Fora hoje"]
    D --> E["Problema escolhido:<br/>DESCOBERTA,<br/>cliente e restaurante"]
    E --> F["Survey 27/11 (n = 143):<br/>86% dos usuários do iFood<br/>não conhecem"]
```

### Evidências

| Evidência | Confiança |
|---|---|
| **Survey (27/11):** só **14%** dos usuários do iFood já ouviram falar do Comer Fora (19/133; IC 95% de 9% a 21%). Na pergunta aberta, 21 pessoas lembraram do CG em Dobro e 1 do iFood | [certeza] dos números ([analise-survey.md](analise-survey.md)); amostra de conveniência, 69% de CG e 64% com 18 a 24 anos |
| Você, uma dona de restaurante e um configurador de iFood, todos de Campo Grande, não conheciam o Comer Fora, que **está disponível** em CG | [certeza] do relato; n = 3, todos de uma cidade |
| O produto é novo: lançado em abril de 2026, em expansão para mais de 50 cidades | [certeza], [Canaltech](https://canaltech.com.br/apps/alem-do-delivery-ifood-vai-oferecer-desconto-para-visitar-restaurantes/) e [Diário do Rio](https://diariodorio.com/rio-de-janeiro/2026/11/12/ifood-lanca-no-rio-aplicativo-de-descontos-para-quem-prefere-comer-fora.html) |
| Só 20% dos restaurantes ativos divulgam no salão | [certeza] do briefing (fictício) |
| A aba fica escondida em "Ver mais" | [certeza], seu teste |
| O CG em Dobro cresce com curadoria local, QR sem maquininha e regras definidas pelo restaurante | [certeza] do modelo; números de crescimento são do próprio projeto |

### O que o survey mostrou (detalhes na seção 8)

| Hipótese | Resultado | Situação |
|---|---|---|
| H1. Usuários do iFood não conhecem o Comer Fora | 14% conhecem (corte: 50%) | **Confirmada**, agora com evidência quantitativa |
| H2. Conhecer os benefícios gera interesse | Mediana 7 no total e **6** entre quem não conhecia (corte: 5); 27% deram 9 ou 10 | **Se sustenta**, mas o interesse é **moderado** |
| H3. A barreira principal é a Oferta, não a Confiança | Oferta 90% vs Confiança 15% | **Confirmada:** a oferta domina |

**Leitura do Fernando sobre a barreira nº 1:** "desconto pequeno demais" (56%) é uma barreira **hipotética**. A pessoa diz o que a impediria, não que viu o desconto e achou pequeno, porque quase ninguém viu. É uma hipótese **a validar**, não um fato.

### Solução escolhida: Kit do Salão com IA + QR de mesa

```mermaid
flowchart LR
    A["Dono informa cardápio,<br/>tom e horários vazios"] --> B["IA gera o display<br/>com QR, a frase do garçom<br/>e um post"]
    B --> C["Display na mesa<br/>e no balcão"]
    C --> D["Cliente lê o QR e<br/>se cadastra em segundos"]
    D --> E["Ganha cupom para a<br/>PRÓXIMA visita,<br/>em horário vazio"]
    E --> F["Painel do dono:<br/>leituras, cadastros, resgates"]
    F -.-> B
```

- **Usuário principal da interface:** o dono ou gerente do restaurante. O cliente usa só a página do QR.
- **Onde entra a IA:** gerar o material a partir do cardápio e do tom do restaurante, sugerir o horário e o tamanho do desconto, e resumir o painel em linguagem simples.
- **Por que o desconto vale na próxima visita, em horário vazio:** assim o restaurante não "paga" pelo cliente que já está ali (o medo de canibalizar) e ainda enche o horário ocioso.
- **Em aberto (27/11):** o survey diz que, depois de conhecer, o que pesa é a **oferta** (tamanho do desconto, restaurantes, pratos, dias). Kit + QR resolvem a descoberta. **Como a solução responde à barreira de oferta ainda não está decidido.**

### Métricas

- **Principal (iFood):** % de restaurantes que divulgam o Comer Fora no salão (o ponto de partida é 20%).
- **Funil:** % de leituras do QR que viram cadastro (a referência é 50% no totem, briefing). No survey, 78% disseram que escaneariam o QR, o que é um teto, não uma previsão.
- **Secundária:** % de cupons resgatados na volta.

### Riscos

1. **A causa dos 20% pode ser medo de canibalizar**, e não falta de material. O cupom para a próxima visita reduz esse risco, mas não elimina.
2. **Exigir o app no QR derruba a conversão.** Na demonstração, use uma página web com cadastro por telefone e deixe o app como passo seguinte.
3. **O iFood já pode ter material de salão** (totem, displays). O diferencial é o kit personalizado por IA, o cupom condicionado ao horário vazio e o painel.
4. **A evidência agora é quantitativa, mas de conveniência** (rede do Fernando, n = 143, maioria jovem e de CG). Na apresentação, fale em "entre os respondentes".
5. **Divulgar pode não bastar.** Se a percepção de desconto pequeno se confirmar com o desconto real, o kit precisa convencer o dono a oferecer algo que pareça valer a pena, e não só divulgar.

### Próximos testes

1. **Validar o "desconto pequeno":** mostre o desconto real de um cupom (o que você salvou, por exemplo) a algumas pessoas e pergunte se ele compensa. Isso separa expectativa de valor real.
2. **Teste no restaurante** com o cupom que você salvou (seção 4.2): há display? O garçom ofereceu? Quanto tempo levou para validar?
3. **Pergunte à dona de restaurante:** agora que sabe o que é, ela divulgaria? Se não, por quê? Usaria um display com QR que dá cupom só para a próxima visita, em horário vazio? (P2, P3 e P10)
4. **Pergunte ao configurador:** o Portal do Parceiro mostra o Comer Fora? Como um restaurante entra?
5. **Conte quantos restaurantes de CG** aparecem na aba, para dimensionar a oferta local.

---

## 0. Em uma página

1. **O produto que o cliente vê hoje é um cupom de desconto.** Pega no app, mostra o código no caixa, ganha desconto [certeza, site oficial]. Reserva, cardápio e pagamento pelo app aparecem em blogs, mas não no app que você abriu [certeza, seu teste]. O briefing, por outro lado, fala em +500 mil reservas/mês, totem e Giftback [certeza, briefing]. Ou seja: **existem pelo menos dois Comer Fora**, o do app (cupom) e o do salão (maquininha/totem, telefone, WhatsApp, Giftback).
2. **Onde a experiência quebra, ela quebra no salão, não no app.** As reclamações reais são de cupom ou cashback que não aplica, atendente que não sabe o fluxo e suporte que não tem por onde atender quem não tem pedido de delivery [certeza que os casos existem, Reclame Aqui; frequência desconhecida].
3. **O gargalo mais citado no briefing é do restaurante:** só 20% dos restaurantes ativos divulgam o Comer Fora no salão e 75% dos parceiros operam só com delivery [certeza, briefing].
4. **Minha recomendação de foco:** atacar o **salão como canal de aquisição**, com persona principal **dono/gerente do restaurante** e efeito medido no cliente. Detalhes e argumentos contra na seção 3.
5. **Atualização de 26/11 (seção 7):** o CG em Dobro mostra que a primeira visita com desconto já tem dono nas cidades em que ele atua, e que ninguém cuida da **segunda visita**. A recomendação passa a ter o retorno como centro.
6. **Solução escolhida (seção 7.8):** Kit do Salão gerado por IA + QR de mesa, com o dono do restaurante como usuário principal.
7. **Survey de 27/11 (seção 8):** 86% dos usuários do iFood não conhecem o Comer Fora (n = 133). Quem conhece pelo survey tem interesse moderado, e a barreira que pesa é a oferta.

```mermaid
flowchart LR
    A["Briefing: 20% divulgam no salão<br/>75% só delivery"] --> D{"Onde está o<br/>gargalo?"}
    B["Reclame Aqui: falha no caixa,<br/>cashback não aplica, sem suporte"] --> D
    C["Seu teste: aba escondida<br/>em 'Ver mais'"] --> D
    D --> E["Oferta: restaurante não divulga<br/>e equipe não sabe operar"]
    D --> F["Demanda: cliente não acha<br/>e não associa iFood a sair"]
    E --> G["Foco sugerido:<br/>salão como canal"]
```

---

## 1. Resumo dos achados

### 1.1 O que o Comer Fora é (segundo cada fonte)

| Fonte | O que diz que o produto faz | Viés | Quanto confiar |
|---|---|---|---|
| Site oficial | Cupom grátis → mostra código no restaurante → desconto na conta | Marketing do próprio iFood, mas descreve o fluxo real | Alto para o fluxo |
| Blog institucional (iFood Benefícios) | "Pessoas gostam de sair, mas não querem gastar muito"; cupons e recomendação | Conteúdo de marca | Médio; é tese, não dado |
| Blog Seafood | Reserva de mesa, descontos, cashback; para o restaurante, fila online, recorrência e dados no Portal do Parceiro; cita aquisição da Get In | Reproduz release de imprensa | Médio; descreve a visão anunciada, não o que está no ar |
| Blog Consumer | Cardápio, fotos e **pagamento via QR ou app**; "giro de mesa 20% mais rápido" | **Forte**: a Consumer vende comanda mobile e o texto tem link de afiliado | Baixo para números; útil como lista de dores do restaurante |
| Reclame Aqui | Fluxo sem app: paga na maquininha iFood, informa celular, recebe boas-vindas e cashback pelo WhatsApp; check-in que deveria dar cupom de delivery | Só aparece quem teve problema | Alto para "a falha existe"; nulo para "quão comum é" |
| Análise do Gemini | Barreiras: maquininha, medo de taxar cliente orgânico, treino de equipe, hábito, concorrência, desconfiança | Síntese de Reclame Aqui e Instagram; os itens sem link são opinião do modelo | Ver seção 2, item a item |
| Seu uso do app | Aba escondida em "Ver mais"; depois do primeiro clique passa a aparecer; tutorial foi essencial | n = 1, e você já estava procurando | Bom indício de descoberta difícil |

### 1.2 Os achados que importam

- **A1. Aba difícil de achar.** Você só encontrou em "Ver mais", e só porque estava procurando [certeza, seu teste]. O app passou a mostrar a aba depois do clique, o que sugere personalização por uso [acho que sim].
- **A2. Duas portas de entrada diferentes.** A do app (cupom, o cliente toma a iniciativa) e a do salão (garçom oferece, cliente só informa o celular) [certeza, site + Reclame Aqui]. A porta do salão **não exige app**, o que é uma pista forte: dá para captar quem não usa o iFood para sair [certeza, relato do Reclame Aqui]. O dado do briefing de que 50% aceitam dar o telefone no totem vai na mesma direção [certeza, briefing, fictício].
- **A3. A promessa dos blogs é maior que o produto visível.** Reserva, cardápio e pagamento pelo app não aparecem para você [certeza, seu teste]. Hipóteses para a contradição: (a) recurso existe só em alguns restaurantes ou cidades; (b) vive em outro produto (Get In / "Reserva") [acho que sim, o briefing chama a etapa de "Reserva" e fala em +500 mil reservas]; (c) foi anunciado e não lançado [especulando]. **Isso se resolve no teste presencial e com seu contato.**
- **A4. O ponto crítico é o caixa.** Fechar a conta é onde o cupom falha, o garçom não sabe o fluxo e o cliente passa constrangimento [certeza que acontece, Reclame Aqui; frequência desconhecida].
- **A5. O suporte foi desenhado para delivery.** O relato diz que a ajuda do app exige vincular um pedido em andamento, e quem usou no salão não tem pedido [certeza, relato]. Isso é estrutural, não um caso isolado: se o fluxo de ajuda é esse, **todo** problema de Comer Fora cai no mesmo buraco [acho que sim, precisa confirmar no app].
- **A6. Comer Fora também é usado como ponte para o delivery.** Check-in no salão rende cupom de R$20 para delivery [certeza, relato]. Ou seja, o iFood já trata o salão como canal de aquisição e retenção do ecossistema.
- **A7. Restaurante parece ser o elo fraco.** 80% dos restaurantes ativos não divulgam no salão [certeza, briefing]. O porquê ainda é hipótese (seção 2.2).

---

## 2. O que impede uma adoção maior

### 2.0 Antes dos problemas: a conta da meta

A meta é ir de 2,5 para 5 mi de usuários ativos até 2028, numa base de 65 mi [certeza, briefing]. Hoje isso é **~4% da base**. Dobrar exige uma de duas coisas (ou as duas):

```mermaid
flowchart TB
    M["+2,5 mi usuários ativos"] --> D1["Mais gente da base<br/>descobre e usa<br/>(alavanca de demanda)"]
    M --> D2["Mais restaurantes oferecem<br/>e divulgam no salão<br/>(alavanca de oferta)"]
    M --> D3["Quem usou volta<br/>(alavanca de retenção)"]
    D2 --> X["Cada salão que divulga vira<br/>um ponto de captação de usuários<br/>que nem abrem o app"]
```

**Uma ambiguidade que muda tudo:** "75% dos 400 mil parceiros operam só com delivery" pode significar (a) não têm salão (dark kitchen, balcão) ou (b) têm salão, mas só usam o iFood no delivery. No caso (a), esses 300 mil não são público. No caso (b), são a maior alavanca do case [especulando sobre qual é; pergunte ao seu contato se o restaurante dele estaria nessa conta].

**Outra pergunta aberta:** o que conta como "usuário ativo do Comer Fora"? Quem resgatou cupom no mês? Quem deu o telefone na maquininha sem ter o app? A resposta decide se a porta do salão conta para a meta [especulando; o briefing não define].

### 2.1 Lado do cliente

| # | Problema | Etapa | Evidência ou hipótese | Contraexemplo que enfraqueceria |
|---|---|---|---|---|
| C1 | Não sabe que o Comer Fora existe; aba escondida | Descoberta | **Evidência fraca** (seu teste, n = 1) | Se a maioria dos seus amigos usuários do iFood já viu a aba, o problema é outro |
| C2 | Associa iFood só a delivery ("quebra de hábito") | Descoberta | **Hipótese** (Gemini, sem fonte) | Gente que usa iFood Benefícios no restaurante já tem esse hábito |
| C3 | Já resolve descoberta e reserva no Google Maps, Instagram, TripAdvisor | Descoberta / Reserva | **Hipótese** (Gemini, sem fonte) | O desconto é algo que o Maps não dá; concorrência só importa se o cupom não for o motivo da ida |
| C4 | Reserva prometida, mas não visível no app | Reserva | **Contradição a resolver** (blogs vs seu teste vs briefing) | Se aparecer em restaurantes específicos, é problema de cobertura, não de produto |
| C5 | Atendente não conhece a promoção; cupom não valida; exige conta separada por CPF | Consumo (caixa) | **Evidência** de que acontece (Reclame Aqui); **frequência desconhecida** | Se no seu teste o caixa resolver em 30 s sem dúvida, pode ser raro |
| C6 | Cashback e cupom prometidos não aparecem na volta | Retorno | **Evidência** (2 relatos com detalhe) | Idem C5 |
| C7 | Sem canal de suporte para quem não tem pedido | Retorno | **Evidência** forte de um relato, **confirmar no app** | Se houver uma opção "Comer Fora" na ajuda que o relato não achou |
| C8 | Desconfia da mensagem de WhatsApp de "iFood para Comer Fora" | Retorno | **Hipótese** (Gemini) | O relato do Reclame Aqui mostra um cliente que confiou e voltou |
| C9 | Demora para pagar no salão cheio | Consumo | **Hipótese** com viés comercial (Consumer) + sua experiência na Alemanha (contexto diferente) | No Brasil a maquininha vem à mesa, o que já reduz essa dor [acho que sim] |

### 2.2 Lado do restaurante

| # | Problema | Etapa | Evidência ou hipótese | Contraexemplo que enfraqueceria |
|---|---|---|---|---|
| R1 | Não divulga no salão (só 20% divulgam) | Descoberta / Chegada | **Dado do briefing** (fictício). O **porquê** é hipótese | — |
| R2 | Medo de dar desconto para cliente que viria de qualquer jeito (canibalização) | Toda | **Hipótese** com indício (posts de Instagram citados pelo Gemini) | Se o desconto for só em horário ocioso, o medo some ou diminui |
| R3 | Benefício depende da maquininha iFood Pago; já tem contrato com outra adquirente | Consumo | **Indício** (título de reclamação: "falta de máquina iFood no restaurante") | Se o cupom do app funcionar sem maquininha (o site oficial sugere que sim: "mostre o código ao atendente") |
| R4 | Equipe não sabe operar o fluxo; rotatividade alta; pico de movimento | Consumo | **Indício** (Reclame Aqui) + **hipótese** de rotatividade | Restaurante pequeno, com dono no caixa, não teria esse problema |
| R5 | Não enxerga o retorno (não sabe se o cupom trouxe cliente novo) | Retorno | **Hipótese** [especulando] | Se o Portal do Parceiro já mostra isso claramente |
| R6 | Não tem motivo para ligar o Comer Fora se só vende delivery | Antes da jornada | **Hipótese**, depende da ambiguidade do 75% | — |

**Uma reflexão sobre R1.** "Não divulga" tem pelo menos quatro causas diferentes, e cada uma pede solução diferente [especulando]:

1. **Não tem material** → resolve com kit pronto.
2. **Esquece / não é rotina** → resolve com o garçom oferecendo na hora da conta.
3. **Não vê valor** (não sabe se dá retorno) → resolve com medição.
4. **Não quer** (medo de canibalizar, R2) → resolve com desconto restrito a horário ocioso.

Se a causa real for a 4, um kit de divulgação bonito não muda nada. **Essa é a pergunta mais importante para o seu contato.**

### 2.3 Jornada com as dores

```mermaid
flowchart LR
    subgraph DESC["1. Descoberta"]
        d1["C1 aba escondida"]
        d2["C2 iFood = delivery"]
        d3["C3 Maps e Instagram"]
        d4["R1 restaurante não divulga"]
    end
    subgraph RES["2. Reserva"]
        r1["C4 reserva some do app"]
    end
    subgraph CHE["3. Chegada"]
        c1["R4 equipe não oferece"]
    end
    subgraph CON["4. Consumo"]
        k1["C5 cupom não valida"]
        k2["R3 depende da maquininha"]
        k3["R2 medo de canibalizar"]
    end
    subgraph RET["5. Retorno"]
        t1["C6 cashback não aplica"]
        t2["C7 sem suporte"]
        t3["R5 não vê retorno"]
    end
    DESC --> RES --> CHE --> CON --> RET

    classDef evid fill:#f8d7da,stroke:#b02a37,color:#000
    classDef hip fill:#fff3cd,stroke:#997404,color:#000
    class d1,d4,k1,t1,t2 evid
    class d2,d3,r1,c1,k2,k3,t3 hip
```

Vermelho = há evidência de que acontece. Amarelo = hipótese ou indício fraco.

**O que o mapa mostra:** as dores com evidência se concentram em **Consumo e Retorno**, e quase todas são causadas por **operação do restaurante** (equipe, maquininha, fluxo). As dores de **Descoberta** são as que mais limitam escala, mas quase só têm hipótese. Ou seja: o problema mais provado não é necessariamente o maior [especulando].

---

## 3. Brainstorming de soluções

### 3.1 Critérios

- **Valor:** quanto move a meta (usuários ativos) ou remove uma dor com evidência.
- **Esforço em 3 dias:** precisa sair funcionando num link, com interface, lógica, dados guardados e IA que faz algo além de conversar (o briefing diz: "uma conversa com IA, sozinha, não é um produto").
- **Testável com o que você tem:** seu contato com restaurante e uma ida a campo.

### 3.2 As ideias

**I1. Kit do Salão com IA.** O restaurante informa nome, tipo de cozinha, pratos e horários vazios. A IA gera o material de divulgação: display de mesa com QR, frase curta para o garçom falar na hora da conta, post para Instagram. O QR leva a uma página onde o cliente pega o cupom ou deixa o telefone.
- Problema: R1 (causas 1 e 2), C1.
- Persona: dono/gerente.
- Métrica: % de restaurantes que divulgam no salão (20% → ?) e cadastros por QR por semana.
- IA: geração de texto e layout adaptados ao restaurante.
- Risco: se a causa de R1 for "não quero" (causa 4), não move nada.

**I2. QR de mesa sem app (check-in web).** O cliente escaneia na mesa, informa o telefone e ganha Giftback para a próxima visita. Replica o totem em papel, sem hardware.
- Problema: R3 (maquininha), R1, C1 (capta quem não usa o app).
- Persona: cliente no salão; dono vê o resultado.
- Métrica: % de mesas que fazem check-in (referência: 50% no totem, fictício) e retorno em 30 dias.
- IA: fraca aqui; entra se combinada com I4.

**I3. Simulador de cupom em horário ocioso.** O restaurante informa ou importa (dados fictícios) o movimento por hora. A IA sugere em que horários e com que desconto vale oferecer cupom, e estima custo do desconto vs receita de mesas que estariam vazias.
- Problema: R2 (canibalização), R5 (retorno).
- Persona: dono.
- Métrica: ocupação no horário ocioso e receita incremental estimada.
- IA: raciocínio sobre os dados e explicação em linguagem simples ("terça 15h está 80% vazia; um cupom de 15% custa R$X e enche Y mesas").
- Força: ataca a objeção econômica com número, que é o que convence dono de restaurante [acho que sim].

**I4. CRM de retorno com IA.** Com a base de telefones captados (I2 ou totem), a IA segmenta clientes (novos, sumidos, frequentes) e escreve a mensagem de volta, com Giftback calibrado. O sistema registra quem voltou.
- Problema: R5, etapa Retorno.
- Persona: dono.
- Métrica: taxa de retorno em 30 dias.
- IA: segmentação + redação personalizada.
- Risco: o briefing diz que a Reserva já oferece CRM e Giftback. Construir de novo só vale se a IA for o diferencial claro [certeza que o CRM existe, briefing].

**I5. Treinador de bolso para a equipe.** Um guia curto para garçom e caixa: como oferecer, como validar, o que fazer quando não valida. Inclui simulação em que a IA faz o papel de cliente ("meu cupom não entrou, e agora?") e avalia a resposta.
- Problema: R4, C5.
- Persona: garçom/caixa.
- Métrica: % de contas em que o Comer Fora foi oferecido; erros de validação.
- IA: roleplay e correção.
- Risco: difícil provar efeito no case; rotatividade apaga o treino [especulando].

**I6. Assistente de cupom que não entrou.** O cliente descreve o problema, a IA classifica (cupom expirado, sem maquininha, check-in sem crédito), confere num registro fictício de transações e resolve ou abre chamado já preenchido, **sem exigir pedido de delivery**.
- Problema: C6, C7.
- Persona: cliente.
- Métrica: % resolvido sem humano e tempo até resolver.
- IA: classificação + extração de dados do relato.
- Força: ataca a dor com mais evidência. Fraqueza: move pouco a meta de **novos** usuários; é retenção e confiança.

**I7. "Onde comer agora" em linguagem natural.** O cliente escreve "quero um japonês barato perto do trabalho hoje às 19h" e recebe restaurantes com cupom.
- Problema: C1, C2, C3.
- Persona: cliente.
- Métrica: cupons pegos por busca.
- IA: entendimento da intenção + ranqueamento.
- Risco: é o que todo mundo vai fazer, e chega perto de "uma conversa com IA, sozinha". Compete com o Maps sem vantagem além do desconto [especulando].

**I8. Calculadora "vale abrir meu salão?" para restaurante só-delivery.** Mostra quanto o restaurante poderia ganhar ativando o Comer Fora, com base no bairro e no histórico de pedidos (fictícios).
- Problema: R6.
- Persona: dono que só vende delivery.
- Métrica: % que ativa o Comer Fora depois da simulação.
- Risco: só faz sentido se o "75%" for o caso (b) da seção 2.0.

### 3.3 Valor x esforço

```mermaid
quadrantChart
    title Valor para a meta x esforço em 3 dias
    x-axis Pouco esforço --> Muito esforço
    y-axis Pouco valor --> Muito valor
    quadrant-1 Grandes apostas
    quadrant-2 Fazer primeiro
    quadrant-3 Talvez depois
    quadrant-4 Evitar
    I1 Kit do Salao: [0.30, 0.70]
    I2 QR de mesa: [0.40, 0.75]
    I3 Horario ocioso: [0.50, 0.80]
    I4 CRM de retorno: [0.65, 0.60]
    I5 Treinador equipe: [0.45, 0.45]
    I6 Cupom nao entrou: [0.35, 0.40]
    I7 Onde comer agora: [0.55, 0.35]
    I8 Abrir meu salao: [0.60, 0.50]
```

As posições são julgamento meu, não medição [especulando]. Os dois testes da seção 4 podem mover as bolinhas.

### 3.4 Problema → solução

```mermaid
flowchart LR
    R1["R1 restaurante<br/>não divulga"] --> I1["I1 Kit do Salão"]
    R1 --> I2["I2 QR de mesa"]
    R2["R2 medo de<br/>canibalizar"] --> I3["I3 Horário ocioso"]
    R3["R3 depende da<br/>maquininha"] --> I2
    R4["R4 equipe não<br/>sabe operar"] --> I5["I5 Treinador"]
    R5["R5 não vê<br/>retorno"] --> I3
    R5 --> I4["I4 CRM de retorno"]
    R6["R6 só delivery"] --> I8["I8 Abrir meu salão"]
    C1["C1 aba escondida"] --> I1
    C1 --> I7["I7 Onde comer agora"]
    C5["C5 cupom não valida"] --> I5
    C6["C6/C7 cashback e<br/>sem suporte"] --> I6["I6 Cupom não entrou"]

    classDef top fill:#d1e7dd,stroke:#146c43,color:#000
    class I1,I2,I3 top
```

### 3.5 Recomendação (você decide)

> Revisada na seção 7.4 depois da pesquisa sobre o CG em Dobro.

**Combinar I3 + I1 + I2 num fluxo só, para o dono do restaurante:**

```mermaid
flowchart LR
    S1["Dono informa movimento<br/>por hora e cardápio"] --> S2["IA acha horários ociosos<br/>e propõe cupom com custo e<br/>retorno estimados"]
    S2 --> S3["IA gera o kit:<br/>display com QR + frase<br/>do garçom + post"]
    S3 --> S4["Cliente escaneia na mesa,<br/>deixa telefone, ganha Giftback"]
    S4 --> S5["Painel: check-ins, retornos,<br/>ocupação no horário ocioso"]
    S5 -.-> S2
```

**Por que esse foco** [especulando, com base nos dados acima]:
- Ataca o número mais forte do briefing (20% divulgam) e a objeção econômica que provavelmente explica parte dele (R2).
- Usa a porta do salão, que capta usuário sem depender de o cliente achar a aba (A2).
- Tem IA fazendo trabalho de verdade (análise de dados + geração), não só conversa.
- Dá uma métrica clara: **ocupação no horário ocioso** para o restaurante e **check-ins por mesa que viram usuários ativos** para o iFood.
- Você tem como testar com o seu contato.

**Por que pode estar errado:**
- Se o seu contato disser "não divulgo porque ninguém pergunta e eu esqueço", a causa é 2, não 4, e I3 vira enfeite. Nesse caso, o foco seria I1 + I2 + I5.
- Se "usuário ativo" exigir app, quem faz check-in pelo QR não conta para a meta, e o funil precisa empurrar para o download (como o cupom de R$20 para delivery já faz, A6).
- O cliente é a persona mais fácil de demonstrar ao vivo. Uma banca pode preferir ver a jornada do consumidor. Dá para mitigar mostrando a tela do QR do ponto de vista do cliente.

**Alternativa se escolher persona cliente:** I6 (dor mais comprovada) ou I7 (maior alcance, maior risco de ser genérico). Eu iria de I6 só se o teste presencial mostrar falha no caixa.

---

## 4. Coleta de dados

Para cada alternativa, o que buscar e o resultado que **derruba** a ideia. Uma ideia que nenhum resultado derrubaria não está sendo testada.

> **Prioridade nº 1 (atualizada em 26/11, depois da escolha da seção 7.8):** pergunte ao seu contato **por que ele divulga, ou não divulga, o Comer Fora no salão** (P2), e se usaria um display com QR cujo cupom vale só para a próxima visita em horário vazio (P3 + P10). Se a resposta for "não quero dar desconto para quem já vem", a solução escolhida precisa mudar.

> **Survey com clientes (decidido em 27/11):** para sair dos 3 depoimentos, um survey anônimo no Google Forms testa a hipótese de Descoberta com critérios combinados antes. Veja a decisão em [decisao-survey.md](decisao-survey.md) e as perguntas em [survey-descoberta.md](survey-descoberta.md). **Resultado (27/11, n = 143):** seção 8 e [analise-survey.md](analise-survey.md).

### 4.1 Perguntas para o seu contato com restaurante no iFood

Faça as perguntas abertas antes das fechadas, e não conte qual é a sua ideia antes de ouvir.

| # | Pergunta | Testa | Resposta que derruba |
|---|---|---|---|
| P1 | Você usa o Comer Fora? Desde quando, e por que ativou (ou não)? | R6, base | — (contexto) |
| P2 | Você divulga no salão? Se não, por quê? | **R1: qual das 4 causas** | "Divulgo e não adianta" derruba I1 |
| P3 | Você tem medo de dar desconto para quem viria de qualquer jeito? Se o cupom valesse só em horário vazio, mudaria? | R2, I3 | "Não ligo para isso" enfraquece I3 |
| P4 | Quais horários ficam vazios? Você sabe quanto perde neles? | I3 | "Não tenho horário vazio" derruba I3 para ele |
| P5 | Você tem a maquininha do iFood? Usa outra adquirente? O cupom funciona sem ela? | R3, I2 | "Funciona sem maquininha e não tem problema" enfraquece I2 |
| P6 | Quantas vezes por semana alguém mostra cupom? Já deu problema no caixa? | C5, I5, I6 | "Nunca deu problema" enfraquece I5 e I6 |
| P7 | Sua equipe sabe oferecer e validar? Quanto tempo um garçom fica com você? | R4, I5 | Equipe estável e treinada enfraquece I5 |
| P8 | Você usa o CRM, Giftback ou avaliações? Olha o Portal do Parceiro? O que falta lá? | R5, I4 | "Uso e me atende" derruba I4 |
| P9 | Você tem salão? Conhece restaurantes que têm salão e só usam o iFood no delivery? | Ambiguidade do 75%, I8 | — (resolve a ambiguidade) |
| P10 | Se eu te desse um display de mesa e uma frase pronta para o garçom, você usaria amanhã? | I1, I2 | "Não, porque…" diz o motivo real |

Se possível, peça para ele mostrar a tela do Portal do Parceiro do Comer Fora (sem dados de cliente). Não guarde dados pessoais de ninguém, nem dele, no repositório (regra do case).

### 4.2 Teste no restaurante (ir a campo)

Leve um roteiro e anote tempo e reação.

1. **Antes de sair:** procure no app restaurantes com Comer Fora perto. Algum tem **reserva**, **cardápio** ou **pagamento pelo app**? (resolve C4 e A3)
2. **Na chegada:** há display, adesivo ou menção ao Comer Fora? (R1)
3. **Na conta:** o garçom ofereceu algo sem você pedir? Quanto tempo levou para validar o cupom? Precisou chamar alguém? Usou maquininha do iFood? (C5, R3, R4)
4. **Telefone:** pediram seu celular? Chegou mensagem no WhatsApp? Ela parece confiável? (A2, C8)
5. **Depois:** o cupom ou cashback de retorno apareceu? Tente abrir a ajuda do app sobre isso sem ter pedido de delivery. (C6, C7)
6. **Se der tempo:** pergunte ao gerente, em 2 minutos, a P2 e a P3.

Ir a **dois** restaurantes diferentes (um pequeno, com dono no caixa, e um maior) ajuda a separar problema do produto de problema daquele restaurante.

### 4.3 Fontes públicas

| Fonte | O que buscar | Testa |
|---|---|---|
| Reclame Aqui (busca "comer fora") | Contar reclamações dos últimos 12 meses e classificar por tipo (cupom, cashback, maquininha, suporte). Ver se o iFood respondeu e resolveu | C5, C6, C7, R3 |
| Avaliações na App Store e Google Play | Menções a "comer fora", "cupom restaurante", "reserva" | C1, C4 |
| Notícias e site institucional do iFood | Aquisição da Get In, lançamento de reserva, iFood Pago, números públicos do Comer Fora | A3, C4 |
| Central de ajuda do iFood e Portal do Parceiro (páginas públicas) | Existe ajuda específica de Comer Fora? O cupom exige maquininha? | C7, R3 |
| Google Trends | "reserva restaurante" vs "cupom restaurante" vs "ifood comer fora" | Tamanho da demanda de descoberta |
| Abrasel e pesquisas do setor | Ocupação por horário, margem de restaurantes, uso de desconto | R2, I3 |
| Instagram (posts citados pelo Gemini) | Ler os comentários dos donos, não só o post | R2 |

### 4.4 Teste rápido com usuários (opcional, 30 min)

Pergunte a 5 a 10 pessoas que usam iFood: "Você sabe que dá para pegar desconto para comer no restaurante pelo iFood?" e "Onde você procura lugar para sair?". Se a maioria já conhece, C1 cai; se todo mundo responde "Google Maps", C3 sobe.

---

## 5. Três perguntas para você

1. Quando o seu contato disser por que não divulga no salão, qual resposta faria você **abandonar** a recomendação da seção 3.5?
2. Se o usuário captado no QR não tiver o app, você considera que ele conta para a meta de 5 mi? Por quê?
3. Entre "ocupação no horário ocioso" e "check-ins que viram usuários ativos", qual você colocaria como métrica principal na apresentação, e qual seria a secundária?

---

## 6. Para aprofundar

- **Rob Fitzpatrick, *The Mom Test*.** Como perguntar ao seu contato sem induzir a resposta. Curto e direto ao ponto para a seção 4.1.
- **Parker, Van Alstyne e Choudary, *Platform Revolution*.** Por que plataformas de dois lados travam por um dos lados (aqui, o restaurante) e como resolver o "ovo e galinha".
- **Andrew Chen, *The Cold Start Problem*.** Como redes atingem massa crítica bairro a bairro; ajuda a pensar se vale concentrar o piloto numa região.
- **Kivetz, Urminsky e Zheng, "The Goal-Gradient Hypothesis Resurrected" (Journal of Marketing Research, 2006).** O estudo clássico do cartão de selos de café: mostra por que selos e pontos trazem o cliente de volta mais do que um desconto solto.
- **Utpal Dholakia, "How Businesses Fare with Daily Deals" (2011, estudo sobre Groupon e similares).** Mostra quantos clientes de promoção voltam ou não, que é o risco central do encaixe de segunda visita (seção 7.4).

---

## 7. Atualização de 26/11: o que o CG em Dobro muda

> Pesquisa na web em 26/11, com depoimento seu. Quase todos os números vêm do próprio projeto, repassados por matérias de imprensa. Nenhuma fonte independente os confirma.

### 7.1 Como o CG em Dobro funciona

| Item | O que encontrei | Confiança e fonte |
|---|---|---|
| Proposta | "Compre um prato e ganhe outro" (o segundo de valor igual ou menor sai grátis), **uma vez por restaurante** | [certeza] [A Crítica, 03/08/2026](https://acritica.net/light/campo-grande-em-dobro-restaurantes-pre-venda/); [Diário do Pará](https://diariodopara.com.br/cotidiano/app-belem-em-dobro-anuncia-3a-edicao-para-comer-em-dobro-em-restaurantes-veja-onde-e-como-participar/) |
| Preço para o cliente | Pagamento único de **R$ 99,90** na pré-venda de 06/08/2026, sem mensalidade e sem renovação automática | [certeza] A Crítica |
| Validade | Cupons valem **até agosto de 2027**. Então não é vitalício: é uma "temporada" de um ano | [certeza] A Crítica; [Correio do Estado](https://correiodoestado.com.br/cidades/aplicativo-nasceu-da-paixao-pela-gastronomia/471711/) |
| Tamanho em CG | +100 estabelecimentos, +130 cupons, "+R$ 5 mil em benefícios" | [certeza que foi divulgado] A Crítica, Correio do Estado |
| Validação | QR code no estabelecimento, sem maquininha | [certeza] Correio do Estado |
| Regras do restaurante | "Cada restaurante faz a sua regra" sobre horário, pratos e dias da semana | [certeza] para Belém (Diário do Pará); [acho que sim] que vale para CG, pois é a mesma empresa |
| Quem está por trás | Rede nacional **Brasil em Dobro**, criada em Florianópolis em 2023 por influenciadores. Em cada cidade, criadores locais fazem a curadoria (em CG, as do perfil Comer em CG) | [certeza] A Crítica; [Jornal do Comércio, 17/03/2026](https://www.jornaldocomercio.com/ge2/noticias/2026/03/1241002-tour-gastronomico-de-porto-alegre-chega-a-canoas-e-deve-movimentar-rs-100-milhoes.html) |
| Escala nacional | 17 ou 18 cidades, "+2,3 mil restaurantes", "cerca de 200 mil usuários ativos" | [acho que sim]: dado do próprio projeto, e as fontes divergem no número de cidades |
| Clientes novos | "64% dos usuários visitam pela primeira vez" (A Crítica); "72% de novos clientes" em POA (Jornal do Comércio) | [acho que sim]: dado do próprio projeto, sem metodologia |
| Movimento | POA "movimentou cerca de R$ 60 milhões" em 2025 | [acho que sim]: dado do próprio projeto |
| Preço sobe com a marca | Em POA, foi de R$ 119,90 em 2023 para **R$ 249,90** em 2026, com +250 restaurantes | [certeza] [Jornal do Comércio 2023](https://www.jornaldocomercio.com/ge2/noticias/2023/10/1125696-compre-um-prato-e-ganhe-outro-influenciadoras-criam-guia-com-descontos-em-mais-de-150-restaurantes-de-porto-alegre.html) e 2026 |
| Escassez | A pré-venda de POA em 2023 (+2 mil passes) "foi vendida em menos de 30 minutos"; em CG houve sorteio de iPhone para quem comprou na pré-venda | [certeza que foi dito] Jornal do Comércio 2023, A Crítica |
| Quanto o restaurante paga | **Não encontrei.** Nenhuma fonte diz se o restaurante paga taxa ou entra de graça | Lacuna: pergunte ao seu contato |
| Reclamações | App de POA tem nota **2,3 com 342 avaliações**: cai na pré-venda, é ruim em acessibilidade, "a ideia é ótima, o aplicativo é péssimo em execução". O CG tem 7 avaliações (pouco para concluir) | [certeza] [App Store POA](https://apps.apple.com/br/app/poa-em-dobro/id6467032392); [mwm.ai](https://mwm.ai/apps/cg-em-dobro/6789332056) |

Existem cópias do modelo (o Tudo em Dobro, no Paraná, é de outra empresa), o que sugere que ele é fácil de replicar [certeza que a cópia existe, App Store].

### 7.2 Seu depoimento (U0)

Você **não conhecia o Comer Fora**, **sempre associou o iFood a delivery** e **já pagou o CG em Dobro**, então não vê por que escolher o iFood, a não ser que os descontos se somem.

É n = 1, de alguém de Campo Grande que já é cliente do concorrente. Mesmo assim, o depoimento acerta três pontos de uma vez:
- confirma **C1** (não sabe que o Comer Fora existe) e **C2** (iFood = delivery), que antes eram só o seu teste e o Gemini;
- cria um problema novo, o **C10**: nas cidades que têm um "em Dobro", o cliente já pagou por um pacote de descontos para comer fora. O custo afundado puxa o uso para lá ("já paguei, então vou usar").

Uma correção: pelas fontes, o passe **não é vitalício**, ele vence em agosto de 2027 [certeza, A Crítica]. Isso importa, porque **todo ano o cliente decide de novo** se compra. Essa é uma janela para o iFood.

Se os descontos se somam: **não encontrei regra pública**. Como cada restaurante define as próprias regras no em Dobro, a resposta provavelmente muda de restaurante para restaurante [especulando]. Fica na coleta (7.5).

### 7.3 Comparação

```mermaid
flowchart TB
    subgraph EMD["CG em Dobro"]
        e1["Descoberta:<br/>influenciadora local faz a curadoria"] --> e2["Compra:<br/>passe pago R$ 99,90, 1 ano"]
        e2 --> e3["Consumo:<br/>2 por 1, QR, sem maquininha"]
        e3 --> e4["Retorno:<br/>nada; o cupom vale<br/>1 vez por restaurante"]
    end
    subgraph CF["iFood Comer Fora"]
        f1["Descoberta:<br/>aba escondida no app de delivery"] --> f2["Compra:<br/>cupom grátis"]
        f2 --> f3["Consumo:<br/>código no caixa ou maquininha"]
        f3 --> f4["Retorno:<br/>Giftback, CRM, WhatsApp"]
    end
    e4 -. "buraco que o<br/>Comer Fora pode ocupar" .-> f4

    classDef forte fill:#d1e7dd,stroke:#146c43,color:#000
    classDef fraco fill:#f8d7da,stroke:#b02a37,color:#000
    class e1,e3,f4 forte
    class e4,f1 fraco
```

| | CG em Dobro | Comer Fora |
|---|---|---|
| Quem descobre o restaurante por você | Criadora local em quem você confia | O algoritmo de um app de delivery |
| Compromisso do cliente | Pagou, então quer recuperar o valor | Nenhum (cupom grátis) |
| Força do desconto | 50% em 2 pratos, fácil de entender | Varia; "desconto na conta" |
| Controle do restaurante | Define dias, horários e pratos | Não está claro [acho que sim, pouco controle] |
| Hardware | Nenhum | Maquininha no fluxo de cashback |
| Sensação | Evento, temporada, escassez | Recurso permanente, sem urgência |
| Retorno ao mesmo restaurante | Não cobre | É o que o produto diz fazer (Giftback, CRM) |
| Escala | ~200 mil usuários [acho que sim] | 2,5 mi [briefing, fictício] |

### 7.4 O que confirma, derruba ou muda

**Confirma**
- **R2 (medo de canibalizar) tem solução conhecida:** deixar o restaurante escolher dias, horários e pratos. Um 2 por 1 é muito mais agressivo que os cupons do iFood e mesmo assim atrai +100 restaurantes em CG [certeza do número divulgado]. Isso reforça a **I3 (horário ocioso)** [acho que sim].
- **R3 (maquininha) atrapalha:** o modelo que cresce valida com QR, sem hardware. Isso reforça a **I2 (QR de mesa)** [acho que sim].
- **Descoberta depende de confiança, não de lista.** Quem faz o CG em Dobro funcionar é a curadoria local, e o Comer Fora não tem isso [especulando sobre a causa, mas é a diferença mais visível].

**Derruba ou enfraquece**
- **"Falta desconto" não é o problema.** O cliente que quer economizar já tem uma opção mais forte. Competir com o iFood dando mais desconto que um 2 por 1 sai caro e não diferencia [especulando].
- **A I7 ("onde comer agora") fica mais fraca:** um chat de recomendação não substitui a confiança de uma criadora local.

**Muda**
- **Novo problema, C10:** concorrência com clubes de desconto pagos, com custo afundado. Etapa: Descoberta. Evidência: seu depoimento (n = 1) + a existência da rede em 17 ou 18 cidades.
- **Novo encaixe para o Comer Fora: a segunda visita.** O em Dobro vale uma vez por restaurante e para aí. O restaurante ganha um cliente novo (64% a 72%, pelo projeto) e não tem ferramenta para trazê-lo de volta. É justamente a etapa de Retorno do briefing (CRM, Giftback). Em vez de brigar pela primeira visita, o Comer Fora pode ser **o que transforma a primeira visita em cliente fiel**, venha ela de onde vier [especulando, mas coerente com os dados].
- **Contraexemplo a esse encaixe:** quem caça promoção pode não voltar para pagar preço cheio. Os estudos sobre Groupon apontaram exatamente isso [acho que sim, ver Dholakia na seção 6]. Se o retorno de clientes do em Dobro for muito baixo mesmo com Giftback, o encaixe cai.
- **Evidência nova (26/11, U0):** você **não voltou** a nenhum restaurante do CG em Dobro pagando preço cheio. O motivo: *"gostei do lugar, mas a ideia de usar o CG em Dobro é sempre tentar algo novo, pra pegar o desconto também"*. É n = 1, mas o motivo é revelador.
  - **Não faltou lembrança nem gosto.** O lugar agradou. O que pesou foi a **concorrência com a novidade**: o próprio modelo do em Dobro ensina o cliente a procurar o próximo lugar novo com 50% de desconto [especulando, mas é a leitura mais direta do seu relato].
  - **Consequência:** um Giftback comum (10% a 20% na volta) **perde** para um 2 por 1 num lugar novo enquanto o passe estiver valendo (até ago/2027). A tese da segunda visita "genérica" cai [especulando].
  - **O que sobrevive:** a segunda visita só acontece em três casos: (1) o incentivo para voltar supera o da novidade; (2) **a volta também é novidade** ("volte para provar o prato X que você não pediu", menu da estação, prato fora do cardápio); (3) o cliente não está no "modo caça" (almoço perto do trabalho, ocasião com amigos, ou depois que o passe vence).
  - **Segunda resposta de U0:** *"Eu trocaria um lugar novo por um que eu gostei por: qualidade do restaurante + algum incentivo como cupons, selos, pontos"*. Duas coisas importam aqui:
    1. **Qualidade é pré-condição.** Nenhum incentivo traz de volta quem não gostou. Então só vale convidar a voltar quem saiu satisfeito.
    2. **Ele citou selos e pontos, e isso é diferente de um cupom de volta.** Selo e ponto dão sensação de **progresso** ("faltam 2 para ganhar"). Pesquisas sobre cartão fidelidade mostram que as pessoas aceleram a compra quando se aproximam da recompensa [acho que sim, Kivetz et al., seção 6]. O Giftback, pelo que se entende no varejo brasileiro, é um crédito único para a próxima compra [acho que sim, o briefing não detalha].
  - **Cuidado:** isso é preferência **declarada**. Na prática, muita gente diz que usaria cartão fidelidade e não usa. Restaurantes de CG talvez já tenham cartão de papel, e vale perguntar a si mesmo por que eles não te fizeram voltar [especulando].
  - **Limite desta evidência:** você **nunca usou o Comer Fora** e só o descobriu em 26/11 [certeza, seu relato]. Ou seja, tudo o que U0 diz sobre retorno vem do **CG em Dobro**, não do Giftback do iFood. No Comer Fora, a sua barreira está bem antes, na **Descoberta** (C1). Isso não derruba a tese do retorno, porque ela é uma ferramenta do restaurante que serve para qualquer primeira visita. Mas a tese não pode ser apresentada como "validada" pela sua experiência [especulando sobre o peso].
  - **Por que isso reforça o QR de mesa (I2):** se nem quem estuda o case conhecia o Comer Fora, esperar que o cliente ache a aba é fraco. Captar o cliente **no salão**, onde ele já está, contorna a Descoberta [especulando, n = 1].

**Recomendação revisada** (antes: I3 + I1 + I2):

Continuo recomendando a persona **dono do restaurante**, e o CG em Dobro reforça isso: ele mostra que o restaurante aceita dar muito desconto quando tem controle e recebe cliente novo. O que muda é o centro da solução. Ele sai da primeira visita e vai para a **segunda**:

```mermaid
flowchart LR
    A["Cliente novo chega<br/>(em Dobro, Comer Fora, rua)"] --> B["QR de mesa:<br/>deixa o telefone e ganha<br/>Giftback para a 2ª visita"]
    B --> C["IA monta a volta como novidade:<br/>prato que o cliente não provou,<br/>em horário ocioso, Giftback só se precisar"]
    C --> D["Cliente volta"]
    D --> E["Painel: taxa de 2ª visita<br/>e custo por cliente que voltou"]
    E -.-> C
```

- **Confiança nesta tese:** [especulando]. Ela foi rebaixada e **ajustada** depois da resposta de U0 (ver acima): a volta precisa competir com a novidade.
- **Ajuste na IA (passo C):** em vez de só dar desconto, a IA monta a **volta como novidade**. Ela usa o que o cliente pediu na primeira visita para oferecer o que ele ainda não provou, escolhe o horário ocioso e só aumenta o Giftback quando a novidade não basta. Assim, o restaurante gasta menos desconto por cliente que volta.
- **Diferencial frente ao CRM e Giftback que já existem** (o briefing diz que a Reserva oferece os dois) [certeza que existem, briefing]. Disparar cupom de volta não basta. A proposta só se justifica se fizer o que o Giftback de crédito único não faz:
  1. **Progresso, não crédito único:** cartão de selos digital por restaurante, ligado ao telefone do QR, sem app.
  2. **Filtro de satisfação:** depois da visita, o cliente dá uma nota rápida, e a IA só convida a voltar quem gostou.
  3. **IA decide quem, quando, o quê e quanto:** horário ocioso, prato ainda não provado, e o menor incentivo que provavelmente funciona.
  4. **Prova de retorno para o dono:** custo por cliente que voltou, comparado com o de atrair um novo.

  Se o Giftback real do iFood já fizer os itens 1 a 3, o diferencial some. **Pergunte ao seu contato como o Giftback funciona hoje** (P8) [especulando sobre o que ele faz].
- **Segmentação:** separar quem veio "caçando" (em Dobro, cupom) de quem veio por rotina. O primeiro grupo recebe a volta-novidade, e o segundo, o lembrete simples.
- **Métrica principal:** taxa de segunda visita em 60 dias entre clientes captados no QR.
- **Métrica de controle:** custo de desconto por cliente que voltou, comparado com o custo de atrair um cliente novo. Se voltar custar mais que conquistar, a solução não se paga.
- **Ideias que sobem:** I4 (CRM de retorno, que agora é o centro), I2 e I3. **Ideias que descem:** I1 (vira um apoio) e I7.
- **Risco que continua:** o briefing diz que a Reserva já tem CRM e Giftback. O diferencial precisa ser a IA decidir **quem chamar, quando e com quanto**, em vez de só disparar mensagem.

### 7.5 Coleta de dados nova

**Para você, como cliente do CG em Dobro (U0)**
1. Quantos cupons você já usou desde agosto? Em quantos restaurantes que você não conhecia?
2. **Você voltou a algum deles pagando preço cheio?** Esse é o teste mais barato do encaixe de "segunda visita".
3. Algum restaurante recusou o cupom ou impôs regra (dia, prato)? Como foi no caixa, comparado com o que se vê no Reclame Aqui do Comer Fora?
4. Você compraria de novo em agosto de 2027? O que te faria trocar pelo iFood?
5. **Teste da volta-novidade:** de um restaurante de que você gostou, qual destas mensagens te faria voltar no próximo mês? (a) "20% de desconto na próxima visita"; (b) "volte e prove o [prato que você não pediu] por nossa conta"; (c) nenhuma, prefiro um lugar novo. Faça a mesma pergunta para 5 amigos que usam o em Dobro. Se a maioria responder (c), a tese cai de vez.

**Para o seu contato com restaurante**
- P11. Você está no CG em Dobro (ou conhece quem está)? Paga alguma coisa para entrar? Quais regras colocou?
- P12. Quantos clientes do em Dobro voltaram sem cupom? Você tem como saber?
- P13. Se uma ferramenta trouxesse de volta quem veio pelo em Dobro, quanto isso valeria para você?
- P14. Aceita somar cupom do iFood com o do em Dobro na mesma conta?

**Fontes públicas**
- Termos de uso do app CG em Dobro: regras de acumulação e do restaurante.
- Instagram do Comer em CG e do Brasil em Dobro: comentários de clientes e de restaurantes.
- Avaliações do app no Google Play: há mais volume que na App Store em CG?

### 7.6 Decisão provisória (26/11, 20h02)

**Problema principal escolhido por você: Descoberta (tese A), valendo para os dois lados.**
- **Cliente:** não sabe que o Comer Fora existe e associa o iFood a delivery (C1, C2, e agora C10). A evidência é o seu teste, o seu depoimento e o do Gemini [acho que sim: é consistente, mas ainda n = 1 em primeira mão].
- **Restaurante:** a leitura mais provável é que o restaurante também não é descoberto pelo Comer Fora, ou não usa o salão para divulgá-lo (R1, só 20% divulgam) [certeza do dado, briefing fictício; o porquê ainda é hipótese].

**Ainda em aberto:** quem é o **usuário principal da interface**, o cliente ou o dono do restaurante. Esta decisão ainda não reescreve as seções 3 e 7.4.

**Ponto de atenção:** no mapa da seção 2.3, Descoberta é a etapa com **menos** evidência e **mais** impacto em escala. Escolher Descoberta é apostar no maior problema, e não no mais provado. A coleta (4.4, teste com 5 a 10 pessoas) passa a ser a prioridade para sustentar essa escolha.


### 7.7 Alternativas para o problema de Descoberta

> Sua justificativa: *"acho ser a descoberta pois nem tive a oportunidade de experienciar o retorno"*. Ponto de atenção: esse é um motivo sobre a **sua** jornada (n = 1). Ele se sustenta melhor somado ao dado de que só 20% dos restaurantes divulgam no salão e à aba escondida. Use os dois argumentos juntos na apresentação.

**Ideia central para comparar:** o iFood tem uma vantagem que o CG em Dobro não tem, que é **saber o que 65 mi de pessoas pedem em casa** [certeza do tamanho da base, briefing]. Uma boa alternativa de Descoberta usa essa vantagem, em vez de competir com o Google Maps ou com influenciadores.

| # | Alternativa | Lado | Prós | Contras | Métrica | Onde entra a IA |
|---|---|---|---|---|---|---|
| D1 | **Kit de divulgação no salão** (I1): display com QR, frase do garçom, post | Restaurante → cliente | Ataca o dado mais forte (só 20% divulgam); barato; testável com o seu contato | Não funciona se o restaurante "não quer" divulgar (R2); efeito leva semanas para aparecer | % de restaurantes que divulgam; cadastros por QR | Gera o material com base no cardápio, no tom e nos horários vazios |
| D2 | **QR de mesa sem app** (I2) | Cliente no salão | Contorna a Descoberta: pega quem já está lá; sem maquininha; o em Dobro prova que QR funciona | Só alcança quem já foi ao restaurante, então não traz gente nova; pode não contar como "usuário ativo" se exigir o app | % de mesas com check-in; quantos baixam o app depois | Fraca sozinha; entra ao combinar com D1 ou D4 |
| D3 | **"Onde comer agora" para quem passa na rua** (geolocalização) | Cliente | Ataca a "invisibilidade" citada pelo blog Consumer | Depende de o cliente abrir o iFood na rua, e o hábito é o Maps (C3); difícil demonstrar ao vivo | Cupons pegos por proximidade | Ranqueia por intenção, horário e cupom |
| D4 | **Pós-delivery → salão**: a IA sugere conhecer o salão de um restaurante de que a pessoa já pede | Cliente (e restaurante ganha) | Usa a vantagem exclusiva do iFood (histórico de pedidos); confiança já existe ("eu já gosto da comida"); toca o cliente no momento em que ele está no app | 75% dos restaurantes podem não ter salão, então é preciso filtrar; quem pede em casa pode preferir ficar em casa; usa dados de pedido (só fictícios no case) | % de quem recebe a sugestão e resgata cupom no salão em 30 dias | Escolhe o restaurante, o momento e a mensagem a partir do histórico (fictício) e explica o porquê ("você pediu 6 vezes do X; o salão fica a 2 km") |
| D5 | **Recomendador conversacional** (I7) | Cliente | Fácil de entender na demonstração | É o que todo mundo faz; "uma conversa com IA, sozinha, não é um produto" (briefing); perde para a curadoria humana do em Dobro | Cupons pegos por conversa | Entende o pedido em linguagem natural |
| D6 | **Roteiro curado por bairro ou temporada** (lição do em Dobro): "Comer Fora de dezembro no Centro" | Cliente | Copia o que funciona no em Dobro: curadoria, evento, urgência; um cartão de progresso ("3 de 8 lugares") também puxa retorno | Sem influenciador, a curadoria por IA perde credibilidade [especulando]; dá trabalho de conteúdo | Inscritos no roteiro; % que visita 2 ou mais lugares | Monta o roteiro a partir de avaliações e cupons; escreve as descrições |
| D7 | **"Vale abrir meu salão no Comer Fora?"** (I8) | Restaurante | Ataca a oferta (os 75% só-delivery) | Depende da ambiguidade do 75%; o efeito no cliente é indireto | % que ativa o Comer Fora depois da simulação | Estima o ganho com base no bairro e nos pedidos (fictícios) |

```mermaid
quadrantChart
    title Descoberta: valor x esforço em 3 dias
    x-axis Pouco esforço --> Muito esforço
    y-axis Pouco valor --> Muito valor
    quadrant-1 Grandes apostas
    quadrant-2 Fazer primeiro
    quadrant-3 Talvez depois
    quadrant-4 Evitar
    D1 Kit do salao: [0.30, 0.65]
    D2 QR de mesa: [0.40, 0.55]
    D3 Na rua: [0.60, 0.40]
    D4 Pos-delivery: [0.45, 0.80]
    D5 Chat: [0.40, 0.30]
    D6 Roteiro curado: [0.65, 0.60]
    D7 Abrir salao: [0.60, 0.45]
```

As posições são julgamento meu [especulando].

**Leitura:**
- **D4 é a que mais usa o que só o iFood tem.** Ela também responde ao seu depoimento: você associa o iFood a delivery, e D4 transforma esse hábito em porta de entrada, em vez de brigar com ele [especulando].
- **D1 é a mais barata e a mais testável** com o seu contato, mas depende de por que os 80% não divulgam (P2).
- **Combinação possível: D4 + D2.** O cliente descobre pelo pedido de delivery (D4), vai ao salão e faz o check-in no QR (D2). Isso fecha o ciclo e gera dados para o restaurante. Nesse caso, o usuário principal da interface seria o **cliente**, com um painel simples para o restaurante.
- **Contraexemplo para D4:** se a maioria dos restaurantes de que a pessoa pede for dark kitchen ou ficar longe, o funil se esvazia. Teste rápido: veja no seu histórico do iFood quantos dos seus 10 restaurantes mais pedidos têm salão e ficam a menos de 5 km.

**Coleta específica:**
- Para D4: o teste do histórico acima (5 min) e a pergunta para 5 amigos: "Você iria comer no salão de um restaurante de que você pede delivery, se ganhasse um desconto?".
- Para D1: a P2 e a P10 para o seu contato.
- Para D6: o resultado do em Dobro (7.1) já serve como evidência de que curadoria e temporada funcionam [acho que sim, dados do próprio projeto].

### 7.8 Solução escolhida (26/11, 20h08): Kit do Salão com IA + QR de mesa (D1 + D2)

**Sua formulação:** *"Eu uso a IA para fazer o display, ajudando na divulgação, e o usuário consegue acessar o app com o QR pra ter desconto, rapidamente."*

**Por que você descartou as outras:** "onde comer agora" (D3) e algo parecido com o pós-delivery (D4) **já existem no app** [certeza, seu relato; eu não verifiquei]. O recomendador conversacional (D5) é possível, mas vale menos.

```mermaid
flowchart LR
    A["Dono informa cardápio,<br/>tom e horários vazios"] --> B["IA gera o kit:<br/>display com QR, frase<br/>do garçom, post"]
    B --> C["Display na mesa<br/>e no balcão"]
    C --> D["Cliente lê o QR"]
    D --> E["Página rápida:<br/>cadastro e cupom"]
    E --> F["Cupom vale na próxima<br/>visita, em horário vazio"]
    F --> G["Painel do dono:<br/>leituras, cadastros, resgates"]
    G -.-> B
```

**Usuário principal da interface:** o **dono ou gerente do restaurante**, que gera o kit e acompanha o painel. O cliente usa só a página do QR [acho que sim, decorre da sua formulação; confirme].

**Métricas candidatas**
- Para o iFood: **% de restaurantes que ativam a divulgação** (o ponto de partida é 20%, briefing fictício).
- Para o funil: **conversão de leitura do QR em cadastro** (a referência é 50% no totem, briefing fictício).
- Opcional: resgates do cupom na volta, o que conecta com a seção 7.4.

**Riscos**
1. **A causa dos 20% pode não ser falta de material.** Se os restaurantes não divulgam por medo de canibalizar (R2, causa 4 da seção 2.2), um display bonito não muda nada [especulando; é a pergunta nº 1 da coleta].
2. **O QR dá desconto para quem já está no salão.** Esse é o cliente que o dono tem medo de "taxar" (R2). **Mitigação:** o cupom vale para a **próxima visita, em horário vazio**. O restaurante não perde margem na conta atual e enche horário ocioso, e assim a primeira visita vira motivo para a segunda.
3. **"Acessar o app com o QR"**: se o QR exigir baixar o app, a conversão cai muito. O em Dobro e o totem funcionam sem app ou só com o telefone [certeza para o em Dobro, 7.1]. Para a demonstração, uma página web com cadastro por telefone é mais rápida, com o app como passo seguinte opcional [acho que sim].
4. **O produto pode já existir em parte.** O briefing cita o totem e materiais de salão. O diferencial é o kit **personalizado por IA**, o cupom **condicionado a horário vazio** e o **painel** que mostra o retorno [especulando sobre o que o iFood já oferece; pergunte ao seu contato se recebeu material do iFood].
5. **Demonstração:** você precisa de dados de restaurante fictícios e de um fluxo que rode do começo ao fim sem você (critério do briefing).

**Onde entra a IA:** (1) gerar o texto e o layout do display a partir do cardápio e do tom do restaurante; (2) sugerir o horário e o tamanho do desconto com base nos horários vazios; (3) opcional: resumir o painel em linguagem simples para o dono ("esta semana, 40 leituras e 18 cadastros; terça à tarde ainda está vazia").

### 7.9 Evidência nova (26/11, 20h11): ninguém em CG conhece o Comer Fora. Será por cobertura?

**O que você trouxe:** uma dona de restaurante e um amigo que configura iFood para restaurantes, os dois em Campo Grande, **não sabiam o que é o Comer Fora** (n = 2, e mais você = 3).

**O que encontrei sobre onde o Comer Fora funciona**
- Lançado em **29/04/2026**, "disponível apenas nas cidades de Campinas (SP) e Curitiba (PR)" [certeza, [Canaltech, 30/04/2026](https://canaltech.com.br/apps/alem-do-delivery-ifood-vai-oferecer-desconto-para-visitar-restaurantes/)].
- Teste em Salvador em abril de 2026, depois Campinas e Curitiba, São Paulo em junho e Rio em outubro. O plano é chegar a "mais de 50 cidades brasileiras" [certeza, [Diário do Rio, 12/11/2026](https://diariodorio.com/rio-de-janeiro/2026/11/12/ifood-lanca-no-rio-aplicativo-de-descontos-para-quem-prefere-comer-fora.html)]. As duas fontes divergem sobre o mês de Campinas e Curitiba.
- **Campo Grande não aparece em nenhuma fonte que consegui ler** [certeza de que não aparece; não prova que não exista]. Três outras páginas (Tecnoblog, Giro News e Bem Paraná) não abriram.

**O que isso muda**
1. **A evidência de Descoberta enfraquece.** Se o Comer Fora não opera em CG, quem mora lá não conhece porque **o produto não chegou**, e não porque está escondido. O problema ali é **cobertura**, não descoberta [acho que sim; falta confirmar se existe em CG]. Os 3 depoimentos não servem como prova de C1 nem de R1 em cidades onde o produto já está.
2. **Mas o seu teste no app mostrou a aba.** Pergunta-chave: **que endereço estava no seu app** quando você achou o Comer Fora? Se era de São Paulo (a dica do briefing), fecha com a cobertura. Se era de Campo Grande, o produto existe aí e os 3 depoimentos voltam a valer como Descoberta.
3. **Um dado público a favor do retorno:** no Rio, "63% dos clientes que usaram o Comer Fora voltaram aos restaurantes em menos de um mês" [acho que sim: dado do próprio iFood, sem metodologia, e "voltaram aos restaurantes participantes" pode ser outro restaurante, não o mesmo]. Isso contraria em parte o contraexemplo do "caçador de promoção não volta".
4. **O diferencial da seção 7.4 enfraquece:** o iFood já oferece ao restaurante "programas de fidelidade com cartela de selos digital e cashback", além de dados de "frequência de visitas" e "pratos preferidos" [certeza, Diário do Rio]. O cartão de selos **já existe**. Isso não afeta a solução escolhida (7.8), mas tira força da tese de retorno.
5. **Para a solução escolhida (D1 + D2), isso pode até ajudar:** o produto é novo (abril de 2026) e está em expansão para 50 cidades. Cada cidade nova começa com **restaurantes que não sabem o que é o Comer Fora**. Um kit de divulgação gerado por IA para o restaurante que acabou de entrar é exatamente o que uma expansão rápida precisa [especulando]. O argumento da apresentação passa de "restaurante não divulga" para "**restaurante que entra numa cidade nova precisa divulgar no primeiro dia**".

**Resolvido em 26/11, 20h12:** o Comer Fora **está disponível em Campo Grande**, e você salvou um cupom de um restaurante daí [certeza, seu relato]. Os pontos 1 e 2 caem: **não é cobertura**. Os 3 depoimentos (você, a dona de restaurante e o configurador) voltam a valer como **evidência de Descoberta** dos dois lados, cliente e restaurante [acho que sim, n = 3, todos de CG].
- Peso extra: o configurador trabalha justamente com o iFood de restaurantes. Se nem ele conhece, o canal pelo qual o iFood apresenta o Comer Fora ao restaurante (Portal, onboarding, comercial) provavelmente não está funcionando em CG [especulando].
- Ressalva: não sabemos **quando** o Comer Fora chegou a CG. Se chegou há pouco, parte do desconhecimento é natural de lançamento. Isso reforça o argumento do ponto 5: o restaurante recém-chegado precisa de divulgação pronta.
- **Próximo passo viável:** com o cupom salvo, faça o teste no restaurante (seção 4.2).

**Coleta atualizada**
- ~~Confirme no app se existe em CG~~ (confirmado). Anote quantos restaurantes aparecem em CG, para dimensionar a oferta local.
- Para o seu amigo que configura iFood: o Portal do Parceiro mostra alguma opção de Comer Fora para restaurantes de CG?

---

## 8. Atualização de 27/11: resultado do survey

> Survey anônimo no Google Forms, 143 respostas (133 usuários do iFood), coletadas em 27/11. Critérios combinados antes em [decisao-survey.md](decisao-survey.md). Números completos em [analise-survey.md](analise-survey.md).

### 8.1 H1. Descoberta: confirmada com folga

- **14%** dos usuários do iFood já ouviram falar do Comer Fora (19/133; IC 95% de 9% a 21%). O corte para derrubar era 50% [certeza, survey].
- Na versão estrita, cai para **7,5%**: 8 das 19 pessoas que disseram "sim" responderam "não sabia" depois de ler a descrição.
- Na pergunta aberta, **21 pessoas lembraram do CG em Dobro e só 1 do iFood**. A descoberta é possível nesse mercado, e o concorrente faz isso melhor [certeza do número; a interpretação é minha].
- Só 1 das 19 pessoas que conheciam soube **no restaurante**. Isso é coerente com os 20% que divulgam no salão (briefing), mas o n é pequeno [acho que sim].

### 8.2 H2. Interesse: se sustenta, mas moderado

- Mediana da intenção de uso em 30 dias: **7** entre todos os usuários (n = 133) e **6** entre os que não conheciam (n = 114). O corte era 5.
- Só **27%** deram 9 ou 10, e **39%** deram 5 ou menos.
- É intenção declarada depois de ler um texto favorável, então é um **teto**, não uma previsão [acho que sim, padrão conhecido de perguntas de intenção].

### 8.3 H3. Barreira: a oferta domina

- **90%** marcaram pelo menos uma barreira de Oferta, contra **15%** de Confiança e 3% de Concorrência (n = 133).
- Pela opção mais marcada de cada grupo: "o desconto é pequeno demais para compensar" **56%**, contra "medo de o desconto não funcionar" **14%**. A diferença não é efeito do número de opções.
- **Leitura do Fernando:** "desconto pequeno" é uma barreira **hipotética**. A pergunta era "o que **impediria** você", e quase ninguém viu o desconto real. Isso fica como **hipótese a validar** (próximo teste nº 1 da Decisão atual), não como fato.

### 8.4 O que isso muda

1. A **Descoberta** deixa de se apoiar em 3 depoimentos e passa a ter evidência quantitativa, ainda que de uma amostra de conveniência.
2. Descobrir não garante uso. O interesse é moderado, e a barreira que aparece é de **oferta**.
3. **Em aberto:** como kit + QR respondem à barreira de oferta. Por exemplo: o kit ajudar o dono a escolher um desconto que pareça valer a pena, ou mostrar o desconto concreto já no display. Ainda não há decisão.

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 26/11/2026 | Fernando + Claude | Relatório inicial: achados, barreiras, brainstorming de soluções e plano de coleta |
| 2 | 26/11/2026 | Fernando + Claude | Seção 7: o que o CG em Dobro muda |
| 3 | 26/11/2026 | Fernando + Claude | Decisão provisória (Descoberta), solução escolhida (kit + QR) e checagem de cobertura em CG (7.6 a 7.9) |
| 4 | 27/11/2026 | Fernando + Claude | Link para a decisão do survey na seção 4 |
| 5 | 27/11/2026 | Fernando + Claude | Seção "Decisão atual" atualizada com o survey, item 7 no resumo e seção 8 (resultado do survey). Leitura do Fernando: "desconto pequeno" é barreira hipotética. Inclui o histórico de versão |

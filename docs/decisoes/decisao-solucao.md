# Decisão: construir o Kit + QR

- **Data:** 28/11/2026
- **Status:** **descartada** (28/11). O Fernando descartou o Kit + QR depois do fato novo: "Precisamos pensar em outra coisa". A nova solução está pendente.
- **Base:** [decisao-survey.md](decisao-survey.md) (H1: só 14% dos usuários do iFood conhecem o Comer Fora) e o relatório de pesquisa.

## Decisão

Construir o **Kit de ativação do salão + QR** (ideia 1 da lista priorizada de 27/11).

## Por quê

Nas palavras do Fernando:

> "vamos começar com a Kit + QR, pois é mais simples de trabalhar e ataca diretamente nosso problema."

O problema é a **Descoberta**. A H1 foi a hipótese mais forte do survey, e só 20% dos restaurantes divulgam o Comer Fora no salão, segundo o briefing.

## MVP sem integração com o iFood

A solução não depende de integrar com o Comer Fora para funcionar, só para converter.

1. **Gerador do kit (web):** o dono informa o nome, o tipo de cozinha e o desconto que já tem no Comer Fora, e recebe o display de mesa, o cartaz e o roteiro do garçom em PDF.
2. **Landing do QR:** explica o Comer Fora em 3 passos e leva o cliente ao app do iFood, por link de download ou deep link para a busca. O resgate continua dentro do próprio iFood.
3. **Medição:** registro de cada leitura do QR e de cada clique em "abrir iFood". É o dado de descoberta.
4. **Piloto:** o kit vai para o salão do restaurante do contato do Fernando.

## Alternativas descartadas

Lista priorizada de 27/11, com os motivos do Fernando (mensagem de 28/11, 08:58):

| # | Ideia | Motivo do Fernando |
|---|---|---|
| 2 | Copilot de ofertas | "qual é o diferencial? O prompt? E se eu for no GPT e fazer a mesma coisa sabe." |
| 3 | Vale a Pena? | "acho muito ruim" |
| 4 | Oferta sem Pegadinhas | "não me tem diferencial" |
| 5 | Oferta em destaque no app | "é muito simples" |
| 6 | Convide para Comer | "parece promissor". Fica fora do escopo inicial e pode entrar como botão "chamar amigos" na landing (sugestão do coordenador, ainda sem decisão) |
| 7 | Garantia de primeira utilização | "pode perder retenção após a primeira. Sem falar que depende do restaurante o desconto." |
| 8 | Treino do garçom | "é uma conversa com IA, evitar" |
| 9 | Garçom AI | "se resolve com um FAQ, sem IA" |
| 10 | Planejador em grupo | "deixaria de fora" |
| 11 | Concierge conversacional | "deixaria de fora" |

## Riscos

R1 a R5 estão nas palavras do Fernando. As observações marcadas como **sugestão do coordenador** ainda não foram validadas por ele.

**R1.** "pode ser que a adoção por parte do restaurante seja menor, visto que assim como o Comer Fora, é uma funcionalidade a parte (sistema ou parte do Comer Fora) e pode ficar no esquecimento."

**R2.** "como fica a disponibilização do kit? Tem um manual pro restaurante imprimir?"
- *Sugestão do coordenador:* isso é mais uma pergunta em aberto do que um risco. O risco por trás dela seria "o dono não imprime ou imprime mal, e o kit não chega ao salão".

**R3.** "A solução só funciona para quem já está no restaurante."

**R4.** "Quem não usa o Comer Fora do iFood não tem incentivo para usar ainda e não vai divulgar. A solução funciona para os restaurantes que tem salão e não divulgam."
- *Sugestão do coordenador:* R3 e R4 se completam. Juntos, dizem que o alcance fica restrito a quem já está no salão de um restaurante que já participa.

**R5.** "Pode ser que o usuário acesse o desconto, analise, e não goste. Pode ser que o desconto fique no display, mas ai se eu quiser mudar eu tenho que gerar de novo?"
- *Sugestão do coordenador:* aqui há duas coisas. A primeira, o cliente achar o desconto ruim, é a H3 de volta (barreira de oferta). A segunda, o display desatualizado, se resolve com um QR dinâmico que aponta para uma página editável, sem reimprimir.

**R6 → premissa externa.** O resgate falha no caixa. O Reclame Aqui já mostra cupom que não valida e atendente que não conhece o fluxo. Nesse caso, o kit leva o cliente direto para a frustração.
- *Fernando:* "R6 não é controlável da minha parte, é coisa do iFood."
- **Confirmado pelo Fernando:** "Ok, R6 entra como premissa externa."
- Fica registrado como **premissa externa**: a solução supõe que o resgate no caixa funcione. O Reclame Aqui é a evidência de que isso nem sempre acontece.

**R7 (proposto pelo coordenador, pendente do ok do Fernando).** A medição sem integração mostra quantos leram o QR, mas não quantos resgataram o cupom. É um limite a admitir na banca.

**R8. Canibalização.** Nas palavras do Fernando: "se o kit ta no restaurante, tem a possibilidade das pessoas que estão ali já serem clientes fidelizados. Então a próxima visita pouco importa"
- *Sugestão do coordenador:* o R8 piora o R1, porque o dono perde margem com cliente fiel, e explicaria em parte por que só 20% divulgam hoje. Um contraexemplo: o cliente fiel do restaurante A não é cliente de B, C e D. Se o QR apresenta o Comer Fora como um *programa*, e não só como o cupom de A, o salão de A vira porta de entrada para a rede.
- **Confirmado pelo Fernando:** "R8 entra também e acredito que faz muito sentido, qual o sentido do dono, certo?"
- **Em aberto:** qual é o incentivo para o dono de A divulgar algo que manda o cliente dele para B? Opções propostas pelo coordenador, ainda sem escolha:
  1. **Reciprocidade da rede:** A divulga a rede, e os salões de B, C e D mandam clientes novos para A. Só funciona se muitos restaurantes aderirem (problema do ovo e da galinha).
  2. **Horário vazio:** o QR divulga o desconto só para os horários ociosos de A. O cliente fiel é levado para quando A tem mesa sobrando, e a margem perdida vira ocupação. O coordenador acha que é a única que o Fernando controla e que transforma a canibalização em benefício. O contato do Fernando pode validar se tem horário vazio.
  3. **Incentivo do iFood:** o restaurante que divulga ganha destaque no app ou paga menos taxa. Depende do iFood, então entra como recomendação, não como MVP.

### Criticidade

- **Críticos: R2 e R1.**
  - R2: "Pra mim o mais crítico é o 2, que inviabiliza a nossa solução sabe." (Fernando)
  - R1: "Agora o R1 é crítico mesmo, precisa de algum incentivo." (Fernando, depois de o coordenador argumentar que um dono que esquece o kit dá no mesmo que um kit nunca impresso)
- **Premissa externa: R6** (confirmado). Depende do iFood e não é controlável pelo Fernando.
- **R3, R4 e R5:** otimização, na leitura do Fernando ("O restante é otimização").
- **R7:** ainda pendente do ok do Fernando.
- **R8:** confirmado como risco; a criticidade ainda não foi definida. Está ligado ao R1 pelo incentivo do dono.

## Fato novo (28/11)

Fonte: post do blog de parceiros do iFood, publicado em 26/11/2026, salvo em [pesquisa/fontes/ifood-blog-comer-fora-2026-11-26.md](../pesquisa/fontes/ifood-blog-comer-fora-2026-11-26.md).

- **O iFood já entrega um kit com display e QR.** "Todo restaurante que entra no Comer Fora recebe o kit padrão, com display de balcão, displays de mesa com QR Code e um adesivo com as instruções para a equipe", em 5 a 7 dias. Isso **resolve o R2**.
- **O QR no salão esconde o 2 por 1 e mostra a fidelidade.** Quem escaneia na mesa faz check-in, "o 2 por 1 deixa de aparecer e a jornada de fidelidade ganha destaque". Isso **mitiga o R8**.
- **O diferencial do Kit + QR está em xeque.** Se o kit já existe e a divulgação continua baixa, a questão em aberto passa a ser a **ativação**, ou seja, o restaurante usar o que já recebeu (**R1**).

- **Dado novo (n=1):** o contato do Fernando é parceiro do iFood, não tem o kit e não conhecia o Comer Fora. Nas palavras dele: "Meu contato não tem o kit, e nem conhecia o Comer Fora também. Nossa estatística ainda está valendo, só 14% conhecem, na nossa amostra." Ele também observou: "O desafio foi publicado no dia 26/11 também."
- **Desfecho:** o Kit + QR foi **descartado** como solução ("Precisamos pensar em outra coisa"). A nova solução foi registrada em [decisao-solucao-boracomerfora.md](decisao-solucao-boracomerfora.md).

## Mitigações

Não se aplicam: a solução foi descartada antes de chegar a esta etapa.

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Decisão registrada: Kit + QR, porquê, MVP sem integração, alternativas descartadas, riscos R1 a R5 (Fernando) e R6 e R7 (propostos). Mitigações pendentes |
| 2 | 28/11/2026 | Fernando + Claude | Criticidade dos riscos: R2 crítico para o Fernando; coordenador contesta R1 e R6 (em discussão) |
| 3 | 28/11/2026 | Fernando + Claude | R1 passa a crítico (precisa de incentivo); R6 vira premissa externa; novo R8 (canibalização) com a pergunta do incentivo do dono em aberto |
| 4 | 28/11/2026 | Fernando + Claude | Fernando confirma R6 como premissa externa e R8 como risco; três opções de incentivo ao dono (rede, horário vazio, iFood) registradas, em aberto |
| 5 | 28/11/2026 | Fernando + Claude | Fato novo: post do iFood de 26/11 (kit + QR já existem; R2 resolvido, R8 mitigado). Decisão em revisão; solução não trocada |
| 6 | 28/11/2026 | Fernando + Claude | Kit + QR descartado pelo Fernando; dado novo do contato (parceiro, sem kit, não conhecia o Comer Fora; n=1). Nova solução pendente |
| 7 | 28/11/2026 | Fernando + Claude | Link para a nova decisão (BoraComerFora) |

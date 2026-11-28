# Decisão: construir o Kit + QR

- **Data:** 28/11/2026
- **Status:** **solução escolhida**. Os riscos foram levantados, a criticidade está em discussão e as mitigações estão pendentes.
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

**R6 (proposto pelo coordenador, pendente do ok do Fernando).** O resgate falha no caixa. O Reclame Aqui já mostra cupom que não valida e atendente que não conhece o fluxo. Nesse caso, o kit leva o cliente direto para a frustração.

**R7 (proposto pelo coordenador, pendente do ok do Fernando).** A medição sem integração mostra quantos leram o QR, mas não quantos resgataram o cupom. É um limite a admitir na banca.

### Criticidade (em discussão)

- **Fernando:** "Pra mim o mais crítico é o 2, que inviabiliza a nossa solução sabe. O restante é otimização"
- **Coordenador (contesta):** concorda que o R2 é crítico, mas acha que o R1 e o R6 também derrubam a solução. O R1 é o mesmo risco por outro ângulo: um dono que esquece o kit dá no mesmo que um kit nunca impresso, e hoje só 20% divulgam. O R6 faz o kit trazer o cliente para a frustração no caixa, o que multiplica as reclamações.
- **Status:** em aberto. O R2 é crítico para os dois; R1 e R6 ainda em discussão.

## Mitigações

Pendente.

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Decisão registrada: Kit + QR, porquê, MVP sem integração, alternativas descartadas, riscos R1 a R5 (Fernando) e R6 e R7 (propostos). Mitigações pendentes |
| 2 | 28/11/2026 | Fernando + Claude | Criticidade dos riscos: R2 crítico para o Fernando; coordenador contesta R1 e R6 (em discussão) |

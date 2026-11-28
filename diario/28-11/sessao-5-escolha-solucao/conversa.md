# sessao-5-escolha-solucao

_Registro manual, na íntegra: conversa no chat do projeto. Horários em UTC-4._

## 08:58 — Fernando

Pensando no cenário em que eu não consigo fazer a integração com o Comer Fora do iFood, o que eu posso construir para que eu possa finalizar o desafio do iFood até segunda, pensando na ideia 1.

A ideia 2 me preocupa, pois qual é o diferencial? O prompt? E se eu for no GPT e fazer a mesma coisa sabe.

A 3 eu acho muito ruim. 4 também não me tem diferencial. 5 é muito simples. 6 parece promissor. 

7 parece boa, mas pode perder retenção após a primeira. Sem falar que depende do restaurante o desconto.

8 é uma conversa com IA, evitar. 9 se resolve com um FAQ, sem IA. 10 e 11 deixaria de fora também.

Lembre de atualizar o diário para o dia de hoje e de documentar nossa decisão de solução, uma vez que a decidimos aqui

## 08:58 — Claude (coordenador)

Dá para fechar até segunda sem integração. O Kit + QR não precisa do iFood para funcionar, só para converter. [especulando] Uma proposta de MVP:

1. **Gerador do kit (web):** o dono informa o nome, o tipo de cozinha e o desconto que já tem no Comer Fora, e recebe o display de mesa, o cartaz e o roteiro do garçom em PDF.
2. **QR com landing própria:** explica o Comer Fora em 3 passos e manda o cliente para o app do iFood (link de download ou deep link para a busca). Sem integração, o resgate continua dentro do próprio iFood.
3. **Medição:** você registra cada leitura do QR e cada clique em "abrir iFood". Esse é o seu dado de descoberta.
4. **Piloto real:** coloca o kit no restaurante do seu contato no fim de semana. Mesmo poucas leituras já valem mais que um mockup.

Sobre a 2, você tem razão. [acho que sim] Só o prompt não protege nada. O diferencial seria o iFood ter os dados do restaurante, como ticket, horários vazios e conversão, e você não tem acesso a isso. A 6 conversa bem com o QR, porque um botão "chamar amigos" na landing aumenta o alcance sem esforço extra.

Ainda falta você decidir:
1. A solução fica em **Kit + QR**, com a 6 só como botão de compartilhar, ou em Kit + QR sem a 6?
2. Com a mediana 6 e o "desconto pequeno" em 56%, como você vai defender para a banca que a descoberta basta, se a oferta não muda?

Assim que você responder, eu registro a decisão. O diário de hoje já está sendo atualizado.

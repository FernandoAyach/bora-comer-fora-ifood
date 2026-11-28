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

## 09:07 — Fernando

vamos começar com a Kit + QR, pois é mais simples de trabalhar e ataca diretamente nosso problema. Vamos elencar os riscos da proposta agora. Isso tudo vai para a decisão. Depois pensamos nas mitigações.

Risco 1: pode ser que a adoção por parte do restaurante seja menor, visto que assim como o Comer Fora, é uma funcionalidade a parte (sistema ou parte do Comer Fora) e pode ficar no esquecimento.

Risco 2: como fica a disponibilização do kit? Tem um manual pro restaurante imprimir?

Risco 3: A solução só funciona para quem já está no restaurante.

Risco 4: Quem não usa o Comer Fora do iFood não tem incentivo para usar ainda e não vai divulgar. A solução funciona para os restaurantes que tem salão e não divulgam.

Risco 5: Pode ser que o usuário acesse o desconto, analise, e não goste. Pode ser que o desconto fique no display, mas ai se eu quiser mudar eu tenho que gerar de novo?

## 09:07 — Claude (coordenador)

Decisão registrada: Kit + QR. Antes de documentar os riscos, três ajustes:

- **O 2 é uma pergunta em aberto, não um risco.** O risco por trás dela seria "o dono não imprime ou imprime mal, e o kit não chega ao salão". [especulando]
- **O 5 junta duas coisas.** Uma é o cliente achar o desconto ruim, que é a H3 de volta. A outra é o display ficar desatualizado. Dá para resolver a segunda com um QR dinâmico que aponta para uma página editável, sem reimprimir nada. [acho que sim]
- **O 3 e o 4 se completam.** Juntos, eles dizem que o alcance fica restrito a quem já está no salão de um restaurante que já participa.

Faltaram dois riscos, na minha opinião:
- **R6, o resgate falha no caixa:** o Reclame Aqui já mostra cupom que não valida e atendente que não conhece o fluxo. [certeza, pelo relatório] Nesse caso, o kit traz o cliente direto para a frustração.
- **R7, a medição sem integração:** você vai saber quantos leram o QR, mas não quantos resgataram o cupom. Esse é um limite que você vai ter que admitir para a banca.

Pergunta: de todos esses riscos, qual derruba a solução se acontecer? Esse é o primeiro que precisa de mitigação.

## 09:08 — Claude (coordenador)

A decisão do Kit + QR está documentada e commitada. Os seus riscos R1 a R5 entraram com as suas palavras, e o R6 e o R7 ficaram como propostos, esperando o seu ok. As mitigações ficaram como pendentes. Uma pendência antiga continua: você me confirma que a reorganização das pastas em `decisoes/` e `pesquisa/survey/` foi sua? Com isso eu faço o commit do restante da estrutura.

## 09:09 — Fernando

Pra mim o mais crítico é o 2, que inviabiliza a nossa solução sabe. O restante é otimização

## 09:09 — Claude (coordenador)

Concordo que o R2 é crítico. [especulando] Se o kit não chega impresso ao salão, nada mais da solução acontece. Mas discordo de que o resto seja só otimização, em dois pontos:

- **O R1 é o mesmo risco visto de outro ângulo.** Um dono que esquece o kit dá no mesmo que um kit que nunca foi impresso. A sua própria tese é que só 20% divulgam hoje, então por que eles imprimiriam algo novo?
- **O R6 também derruba a solução.** Se o cupom falha no caixa, o kit funciona, mas o cliente sai frustrado. Divulgar mais, nesse caso, só multiplica as reclamações.

Me explique com as suas palavras: por que o R6 seria otimização e não um risco fatal? Se você me convencer, eu registro só o R2 como crítico.

## 09:11 — Fernando

R6 não é controlável da minha parte, é coisa do iFood. Agora o R1 é crítico mesmo, precisa de algum incentivo.

Além do mais, se o kit ta no restaurante, tem a possibilidade das pessoas que estão ali já serem clientes fidelizados. Então a próxima visita pouco importa

## 09:11 — Claude (coordenador)

Sobre o R6, concordo em parte. Não controlar um risco não o torna pequeno. Ele entra como **premissa externa**: "a solução supõe que o resgate no caixa funcione", com o Reclame Aqui como evidência de que isso nem sempre acontece. A banca valoriza quando você deixa explícito do que a solução depende.

O ponto novo que você trouxe é forte e merece virar o R8, **canibalização**. [especulando] Quem está no salão já é cliente, então o desconto vai para alguém que voltaria de qualquer jeito. Isso piora o R1, porque o dono perde margem com cliente fiel. E isso explicaria, em parte, por que só 20% divulgam hoje.

Um contraexemplo: o cliente fiel do restaurante A não é cliente de B, C e D. Se o QR apresenta o Comer Fora como um *programa*, e não só como o cupom de A, o salão de A vira porta de entrada para a rede.

Pergunta: nesse caso, qual é o incentivo para o dono de A divulgar algo que manda o cliente dele para B?

## 09:17 — Fernando

Ok, R6 entra como premissa externa. R8 entra também e acredito que faz muito sentido, qual o sentido do dono, certo?

## 09:17 — Claude (coordenador)

Certo, essa é a pergunta. Para um restaurante sozinho, o incentivo é fraco. [especulando] Vejo três saídas, cada uma com um custo:

1. **Reciprocidade da rede:** A divulga a rede, e os salões de B, C e D mandam clientes novos para A. Só funciona se muitos restaurantes aderirem, o que é o problema do ovo e da galinha.
2. **Horário vazio:** o QR divulga o desconto só para os horários ociosos de A. Assim o cliente fiel é levado para quando A tem mesa sobrando, e a margem perdida vira ocupação.
3. **Incentivo do iFood:** o restaurante que divulga ganha destaque no app ou paga menos taxa. Depende do iFood, então entra como recomendação, não como MVP.

[acho que sim] A 2 é a única que você controla e que transforma a canibalização em benefício para o dono. O seu contato pode validar isso: ele tem horário vazio?

Pergunta: qual das três você defenderia para a banca, e por quê?

## 09:28 — Fernando

O iFood, dia 26/11, literalmente chegou na mesma conclusão que a gente: https://blog-parceiros.ifood.com.br/comer-fora/

## 09:29 — Claude (coordenador)

Não consegui abrir a página, porque o site recusou o acesso automático. Então não sei o que ela diz de fato.

Se o iFood chegou mesmo à mesma conclusão, isso corta para os dois lados. [especulando]
- **A favor:** valida o diagnóstico. A descoberta no salão é um problema que o próprio iFood reconhece.
- **Contra:** se ele já entrega um kit, o seu MVP deixa de ser novidade. A banca vai perguntar o que você faz que o iFood ainda não faz.

Para eu avaliar, me diga: o post só *recomenda* que o restaurante divulgue, ou ele já *entrega* o material, como display e QR? E tem algum incentivo para o dono, o que responderia ao R8?

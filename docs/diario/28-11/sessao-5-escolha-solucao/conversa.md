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

## 09:29 — Fernando

O iFood pra Comer Fora coloca o seu restaurante dentro do app do iFood com uma oferta 2 por 1 para novos clientes. Quem está no app procurando onde comer descobre o seu salão e ganha um motivo claro para experimentar. Essa é a primeira metade da conta: atrair.
A segunda metade é fidelizar. Depois da primeira visita, a cartela de fidelidade digital dá ao cliente um motivo para voltar. E cada check-in vira informação: você passa a ter os dados de quem frequenta o seu salão e um CRM 1:1 para falar diretamente com cada cliente dentro do iFood.
Sem isso, a maioria das visitas termina na conta paga: o cliente gostou, foi embora e você nunca mais soube dele. Com o iFood pra Comer Fora, a primeira visita já vira o começo da próxima.
Resumo rápido

* Atrair: o seu restaurante aparece no app do iFood com uma oferta 2 por 1 para quem ainda não te conhece.
* Fidelizar: a cada check-in, o cliente ganha um selo na cartela de fidelidade digital do seu restaurante.
* Conhecer e falar com o cliente: você acompanha frequência, preferências e histórico de quem vem ao salão e usa o CRM 1:1 para enviar mensagens e ofertas personalizadas.
* Tudo acontece dentro do app que o cliente já usa, sem precisar baixar nada novo.
* Para o restaurante, não precisa de integração com o sistema do caixa: o pedido é lançado normalmente.

O que é o iFood pra Comer Fora?
O iFood pra Comer Fora é uma solução do iFood que conecta pessoas a restaurantes com salão, dentro do mesmo app que o consumidor já usa para pedir delivery. Ele junta, numa campanha só, aquisição e fidelidade: o 2 por 1 traz cliente novo para o salão, e a cartela de selos faz esse cliente voltar.
O movimento é do digital para o salão e do salão de volta para o digital. O cliente descobre o seu restaurante no app, vai até o salão, faz check-in, ganha um selo na cartela de fidelidade e recebe um motivo claro para voltar. Você, do outro lado, conhece quem ele é e consegue falar com ele.
Por que o salão do seu restaurante precisa de uma estratégia própria
No delivery, o iFood já ajuda o seu restaurante a ser encontrado. No salão, a história costuma ser outra. Se você tem restaurante, provavelmente reconhece pelo menos uma destas situações:
Na hora de atrair quem ainda não te conhece:

* o alcance da sua divulgação depende só dos seus próprios canais;
* mídia paga custa caro e não garante gente nova no salão;
* quem nunca ouviu falar de você não tem motivo para aparecer.

Na hora de fidelizar quem já veio:

* a cartela de papel que ninguém preenche até o fim;
* o cliente que vem uma vez, gosta, mas não volta;
* nenhuma informação sobre quem frequenta o seu salão e nenhum jeito de falar com ele depois.

O iFood pra Comer Fora foi pensado para resolver as duas metades no mesmo lugar.
Como o iFood pra Comer Fora funciona na prática
A jornada começa no digital e continua no salão, em três passos: atrair, fazer o check-in e fidelizar.
1. Atrair: o 2 por 1 leva cliente novo para o seu salão
Na área do Comer Fora, dentro do app do iFood, o seu restaurante aparece para quem está procurando onde comer na região, com uma oferta 2 por 1 na primeira visita. O cliente também encontra o seu restaurante no mapa e em listas por proximidade, com filtros por culinária e ocasião, como “romântico”, “ao ar livre” ou “pra brindar”. Isso ajuda justamente na decisão de última hora, quando a pessoa ainda não escolheu onde ir.
Na página do seu restaurante, o cliente vê fotos, avaliações e dois motivos para escolher você: um motivo para experimentar, que é o 2 por 1 na primeira visita, e um motivo para voltar, que é a fidelidade da sua marca.
2. Check-in: o elo entre a visita e o relacionamento
Existem duas portas de entrada para o cliente:

* Pelo app: ele vê a oferta, salva o benefício na carteira do app e decide quando ir. No restaurante, faz o check-in pelo iFood: o benefício é concedido e o primeiro selo da cartela já fica registrado.
* Pelo salão: quem já está na mesa escaneia o QR Code do display e faz o check-in direto. Nesse caso, o app entende que o cliente já está no restaurante, o 2 por 1 deixa de aparecer e a jornada de fidelidade ganha destaque. Ou seja: você não gasta a oferta de primeira visita com quem já decidiu vir.

O check-in identifica a visita, gera informação sobre clientes novos e recorrentes, ativa o selo na cartela e cria um motivo claro para a volta.
3. Fidelizar: cartela de selos, dados e CRM 1:1
Cartela de fidelidade digital. A cada check-in, o cliente ganha um selo na cartela de fidelidade do seu restaurante, dentro do app do iFood. A primeira visita já vira o começo da próxima. Quando ele completa a cartela, o benefício é liberado na mesma visita do último selo e deve ser resgatado na hora. Você define o programa de selos e a recompensa, com a identidade do seu restaurante. Para o cliente, todas as cartelas ficam num só lugar, sem papel e sem risco de perder.
Dados de quem frequenta o salão. Cada check-in transforma uma visita em informação. No perfil do cliente, você entende a frequência, as preferências e o histórico de cada um, com uma visão única da relação dele com a sua marca no salão e no delivery. Quem frequenta o seu salão deixa de ser um desconhecido.
CRM 1:1 para falar com o seu cliente. Com as informações do perfil, você fala diretamente com cada cliente dentro do iFood e envia mensagens e ofertas personalizadas. É o que transforma o dado em ação: em vez de esperar o cliente lembrar de você, você dá o motivo para ele voltar.
O que o seu restaurante ganha com o iFood pra Comer Fora

* Mais clientes no salão: o 2 por 1 coloca o seu restaurante na frente de quem já está no iFood procurando onde comer, sem você precisar investir em mídia para isso.
* Recorrência: a fidelidade digital transforma a visita avulsa em hábito, com selos e recompensas.
* Conhecer quem frequenta o salão: cada check-in vira informação sobre quem veio, quantas vezes e quando voltou. Você também enxerga quem frequenta o salão e pede no delivery.
* CRM 1:1: você fala diretamente com cada cliente dentro do app do iFood, com mensagens e ofertas personalizadas a partir do perfil dele.
* Decisões com dados: você acompanha os visitantes, novos e recorrentes, o uso dos benefícios e o desempenho de cada campanha.
* Reputação: as avaliações depois da visita fortalecem a nota do seu restaurante na vitrine do app.

Programas de fidelidade existem há muito tempo. A diferença é que nenhum outro está dentro de um app como o iFood, onde a conquista de cliente novo faz parte do próprio programa.
Como fica a operação do salão no dia a dia
Uma dúvida comum de quem tem restaurante é se vai precisar mudar o sistema ou complicar o atendimento. A resposta é não.
Sem integração com o caixa. O iFood pra Comer Fora não depende de integração com o seu sistema. O garçom orienta o cliente, e o pedido é lançado normalmente:

1. Consumo normal: lançado como qualquer outro pedido.
2. 2 por 1 da primeira visita: lançado como campanha promocional, conforme a regra da casa.
3. Fidelidade: o pedido é normal, e os selos ficam por conta do app do iFood.
4. Benefício da cartela: lançado como brinde ou campanha promocional.

Kit de materiais para o salão. Todo restaurante que entra no Comer Fora recebe o kit padrão, com display de balcão, displays de mesa com QR Code e um adesivo com as instruções para a equipe. O prazo de entrega é de 5 a 7 dias. No portal, você também pode imprimir os QR Codes por conta própria, mas o kit é entregue do mesmo jeito.
O papel da equipe é simples:

* Quando o cliente mostrar o benefício, confirmar que ele está no app do iFood.
* Pedir que ele faça o check-in pelo app.
* Aplicar a regra da oferta ou o selo de fidelidade.
* Lembrar o cliente de que a visita já conta para a próxima.

Mais segurança. Para evitar fraudes, a sua equipe pode conferir no histórico a data e o horário do check-in. O mecanismo antifraude, com uma palavra-chave do dia para validar a visita, está disponível para todos os restaurantes, mas a adesão não é obrigatória.
Dica: treine a equipe do salão e do caixa antes de começar e deixe o adesivo de instruções em um lugar visível. Um bom atendimento é o que transforma o benefício em uma próxima visita.
Como montar uma campanha que traz gente para o salão e faz ela voltar
O iFood pra Comer Fora dá a vitrine, mas é a sua campanha que faz o cliente escolher o seu restaurante e voltar. Algumas dicas para acertar:

1. Aproveite o 2 por 1 da primeira visita. É ele que convence quem nunca foi, porque dá um motivo claro para experimentar, de preferência acompanhado.
2. Escolha uma recompensa de fidelidade que dê vontade de voltar. Pense em algo que o cliente valorize e que caiba na sua margem, como uma sobremesa, uma bebida ou um prato.
3. Use o CRM 1:1. Olhe o perfil de quem frequenta o salão e fale com cada cliente com mensagens e ofertas personalizadas. Fale como você fala com os seus clientes.
4. Capriche nas fotos do salão. O cliente que vai comer fora escolhe também pelo ambiente.
5. Acompanhe os resultados. Veja quantos clientes novos vieram, quantos voltaram e como os benefícios estão sendo usados, e ajuste a campanha se ela não estiver trazendo movimento.

Quem pode participar e como começar
O iFood pra Comer Fora é para restaurantes com salão físico, onde o cliente senta e passa um tempo no restaurante. Operações que trabalham só com retirada ou balcão não entram no programa.
A contratação e o cadastro são feitos pelo Portal do Parceiro:

1. Cadastre o seu salão. Boa parte dos dados, como endereço, horário e logo, já vem do seu cadastro do delivery. Você só precisa completar o que falta, como as fotos do salão.
2. Configure a sua campanha. Aquisição e fidelidade ficam numa campanha só: o 2 por 1 na primeira visita e a cartela de fidelidade, com a recompensa que você escolher. As duas mecânicas ficam sempre ligadas ao mesmo tempo.
3. Receba o kit de materiais e posicione os displays nas mesas e no balcão.
4. Treine a equipe e comece a receber clientes.

Condições: não há comissão sobre os pedidos do salão, apenas uma mensalidade. Os três primeiros meses são isentos e, depois, a mensalidade é de R$ 99. Confira as condições atualizadas no Portal do Parceiro.
Precisa de ajuda? No Portal do Comer Fora, clique em Ajuda, no canto superior direito, e siga o caminho Iniciar atendimento > Promoções e desempenho > Dúvidas sobre o Comer Fora. O atendimento funciona de segunda a sexta, das 9h às 21h.
Perguntas frequentes sobre o iFood pra Comer Fora
O que é o iFood pra Comer Fora?
É uma solução do iFood que leva clientes do app para o salão de restaurantes e ajuda a fazer esses clientes voltarem. Ela junta um 2 por 1 para novos clientes, check-in, cartela de fidelidade digital e CRM 1:1, tudo dentro do app do iFood.
Como o cliente usa o iFood pra Comer Fora?
Ele encontra o restaurante no app, salva o benefício e, ao chegar ao salão, faz o check-in pelo iFood. Quem já está na mesa pode escanear o QR Code do display e fazer o check-in direto. A cada check-in, ganha um selo na cartela de fidelidade.
O que acontece se o cliente salvou o benefício no app e só se identificou no restaurante?
Ao fazer o check-in, o benefício é concedido e o primeiro selo da cartela já fica registrado.
Posso contratar só o 2 por 1 ou só a fidelidade?
Não. A contratação é conjunta: todo restaurante tem as duas mecânicas ligadas ao mesmo tempo. O 2 por 1 atrai quem ainda não conhece o restaurante, e a fidelidade faz esse cliente voltar.
Quando o cliente recebe o benefício da cartela?
Na mesma visita em que completa o último selo, e o benefício deve ser resgatado na hora. Não é possível configurar outro momento para a liberação.
Preciso integrar o iFood pra Comer Fora ao sistema do meu restaurante?
Não. O pedido é lançado normalmente no seu sistema. Os selos de fidelidade são controlados pelo app do iFood.
Quanto custa o iFood pra Comer Fora?
Os três primeiros meses são isentos de mensalidade. Depois, a mensalidade é de R$ 99. Confira as condições atualizadas no Portal do Parceiro.
Todo restaurante recebe o kit de materiais? Em quanto tempo ele chega?
Sim. Todo restaurante recebe o kit padrão, em 5 a 7 dias. Se quiser, você também pode imprimir os QR Codes pelo portal, mas o kit é entregue do mesmo jeito.
Meu restaurante só trabalha com retirada no balcão. Posso participar?
O iFood pra Comer Fora é para restaurantes com salão físico, onde o cliente passa um tempo no local. Operações só de retirada ou balcão não entram no programa.
Comece a encher o seu salão
O cliente que quer sair para comer já está no iFood. Com o iFood pra Comer Fora, ele descobre o seu restaurante com um 2 por 1, volta pela cartela de fidelidade, e você passa a conhecer e a falar com quem senta à sua mesa.
Acesse o Portal do Parceiro e cadastre o seu salão no iFood pra Comer Fora.

## 09:29 — Claude (coordenador)

Isso muda bastante. O iFood não só chegou à mesma conclusão, como **já entrega o nosso MVP**. [certeza, pelo texto que você colou] Todo restaurante recebe um kit com display de balcão, displays de mesa com QR e um adesivo para a equipe. Ele ainda resolve dois riscos nossos:
- **R2:** o kit é enviado em 5 a 7 dias, então ninguém precisa imprimir.
- **R8:** quando o cliente lê o QR no salão, o 2 por 1 some e aparece a fidelidade. O cliente fiel não queima a oferta de novo cliente.

A consequência é dura. **Do jeito que está, o Kit + QR não tem diferencial.** Mas isso abre a pergunta mais interessante: se o kit já existe, por que só 20% divulgam? [especulando] Então o problema não é a falta de material, é a ativação: o kit chega e fica na caixa. Isso é exatamente o seu R1.

Três perguntas para o seu contato, que pode responder ainda hoje:
1. Ele recebeu o kit?
2. O kit está nas mesas? Se não está, por quê?
3. A equipe sabe explicar o fluxo?

Antes disso, me responda: a solução ainda é sobre descoberta, ou passou a ser sobre fazer o restaurante usar o que já recebeu?

## 09:29 — Claude (coordenador)

Mais dois pontos do post que pesam na sua decisão:

- **O post é de 26/11.** O kit pode ser novo, e o dado de que só 20% divulgam talvez seja anterior a ele. Nesse caso, a baixa divulgação pode já estar se resolvendo sozinha. [especulando] Vale confirmar com o seu contato desde quando ele tem o kit.
- **Não há incentivo para divulgar.** O dono paga R$ 99 por mês depois de 3 meses e não ganha destaque nem taxa menor por expor o kit. [certeza, pelo post] Isso reforça que o R1 é o ponto em aberto.

## 09:31 — Fernando

Meu contato não tem o kit, e nem conhecia o Comer Fora também. Nossa estatística ainda está valendo, só 14% conhecem, na nossa amostra. Precisamos pensar em outra coisa. O desafio foi publicado no dia 26/11 também.

## 09:31 — Claude (coordenador)

O seu contato traz um dado que muda o foco: **ele é parceiro do iFood e não conhece o Comer Fora.** [certeza, pelo seu relato, n=1] Então a descoberta falha também do lado do restaurante, e não só do lado do cliente. E sem restaurante na rede, a oferta fica pequena, o que liga a H1 à H3.

Uma hipótese de direção: [especulando]
- **Ativar o restaurante que já está no delivery.** Uma ferramenta mostra ao dono, com os números dele, quanto o Comer Fora traria: o custo do 2 por 1 contra o cliente novo e a fidelidade, comparado com os R$ 99 por mês. Isso responde ao R1 com um incentivo concreto, que é o retorno visível, e você pode testar hoje com o seu contato.

Dois cuidados:
1. **n=1.** Um dono que não conhece não prova que a maioria não conhece. Você consegue falar com mais 3 ou 4 donos até amanhã?
2. **O desafio e o post saíram no mesmo dia.** O briefing provavelmente já supõe esse modelo novo, com 2 por 1, fidelidade e kit. Releia o briefing pensando nisso: ele pede para atacar o cliente ou o restaurante?

Para você, o gargalo agora é o restaurante não aderir, ou o restaurante aderir e não divulgar?

## 09:45 — Fernando

Eu achei interessante 3 coisas, conversando com o GPT:

1. Parte da solução seria deixar o Comer Fora com mais destaque no app. Ponto.
2. Podemos pensar numa funcionalidade para incentivar a pessoa a compartilhar o Comer Fora com outra, o BoraComerFora. Ai quem compartilha pode ganhar desconto ou mais selos se a outra fazer checkin, sabe?
3. Diagnóstico de adesão: ajuda o iFood a entender o porquê de não haver adesão do programa por parte dos restaurantes. Seria uma ferramenta que seria base para uma nova solução.

## 09:45 — Claude (coordenador)

Os três funcionam melhor em papéis diferentes, e não como três soluções. [especulando]

1. **Destaque no app:** concordo, mas é uma decisão do iFood. Entra como recomendação, não como MVP, pelo mesmo motivo de antes.
2. **BoraComerFora:** é o candidato mais forte a MVP. O 2 por 1 já é social por natureza, já que o próprio post diz "de preferência acompanhado". A recompensa em selos usa a cartela que já existe, e o convite ataca a H1 sem depender do salão. O risco é o mesmo da H3: ninguém compartilha uma oferta que acha fraca.
3. **Diagnóstico de adesão:** como ferramenta para o iFood, é uma pesquisa, não um produto. A banca pode perguntar "e o que você resolveu?". Fica forte como *próximo passo*, ou como a evidência que você coleta com 3 ou 4 donos até amanhã.

Um contraexemplo para o 2: sem integração, você não tem como saber se o amigo fez o check-in. O que a sua demo mostraria de verdade: o fluxo simulado, ou só os compartilhamentos medidos?

Me explique com as suas palavras por que o BoraComerFora ataca a causa raiz, e não só um sintoma.

## 10:41 — Fernando

Crie uma planilha no google pra mim com esse formato, para eu mapear a jornada do usuário

## 10:41 — Claude (coordenador)

Vou montar a planilha de jornada nesse formato, como modelo para você preencher.

## 10:42 — Claude (coordenador)

A planilha de jornada está pronta no seu Drive. Ela já vem com as três fases de exemplo, a linha de experiência com emoji colorido e as abas de instruções e histórico. Antes de preencher, decida de quem é a jornada: do cliente que ainda não conhece o Comer Fora, ou do amigo indicado pelo BoraComerFora? A fase de descoberta muda bastante entre as duas.

_(anexo: [Jornada do usuário – iFood Comer Fora](https://docs.google.com/spreadsheets/d/1PElAftjNkCfkxEwqXLAlU5oQhSK_WDZETuMnBzpDJAY/edit))_

## 13:41 — Fernando

gostei desta proposta do GPT:

Produto 1 — BoraComerFora: seu próximo rolê

Minha aposta principal
Universitária · Casal · Caçador de 2 por 1

[Brasilia em Dobro](https://images.openai.com/static-rsc-4/OwzXUyoomu6XZX37seQbHv8SffNHBvUnnlnEaEHylGDVloaflo978xtGdLTcxZhLm52zAT66aA0XHI3v7TLB7K8dz2MrIj6Xo5ecm_oZuvLxc9RJdom8l390QsqXjfhWVP4IL0Tjuz2NnjFOPH8wwiVXJzYIc7hFMt0o-nx0n-Y?purpose=inline)
[brasiliaemdobro.com.br](https://www.brasiliaemdobro.com.br/lp-v4?utm_source=chatgpt.com)
Proposta: uma página compartilhável para descobrir lugares para comer fora, com ofertas reais do Comer Fora.
Em vez de começar pelo restaurante, começa pela intenção da pessoa.
Exemplos de entradas:

* Quero gastar até R$ 40.
* Quero sair com meus amigos.
* Quero um jantar romântico.
* Quero conhecer um lugar novo.
* Quero aproveitar uma promoção hoje.

Como funcionaria:

1. Pessoa acessa o link.
2. Escolhe o tipo de experiência ou orçamento.
3. Visualiza restaurantes próximos com fotos, preços e benefícios.
4. Enxerga quanto economiza em reais.
5. Clica para aproveitar e é direcionada ao fluxo do iFood.

O diferencial: a página é compartilhável. Uma pessoa pode mandar no grupo: "Olha esses lugares que encontrei para hoje".
O produto transforma o Comer Fora em algo que as pessoas recomendam umas às outras, em vez de uma funcionalidade que precisam lembrar de procurar.

## 13:42 — Claude (coordenador)

Tem força: ataca a H1 fora do app e conversa com a sua amostra, em que 64% têm de 18 a 24 anos. Mas antes de fechar, três furos:

1. **O app já filtra por intenção.** [certeza, pelo post de 26/11] Ele tem filtros por ocasião, como "romântico", "ao ar livre" e "pra brindar". O seu diferencial é só a página ficar *fora* do app e ser compartilhável. Sustente isso, não a busca por intenção.
2. **De onde vêm as "ofertas reais"?** Sem integração, alguém mantém a lista à mão. Para a demo, uma curadoria de 10 a 15 restaurantes de Campo Grande resolve. Para escalar, depende do iFood, e você precisa admitir isso para a banca. [acho que sim]
3. **Isso ainda é o BoraComerFora?** A ideia original premiava quem convida quando o amigo fazia check-in. Essa versão não tem incentivo para compartilhar. Por que alguém mandaria esse link no grupo, e não o do iFood?

[especulando] Juntar as duas resolve o item 3: a página compartilhável mais selos extras para quem traz o amigo.

Me explique com as suas palavras: o que essa página faz que o CG em Dobro já não faz?

## 13:43 — Fernando

Então, pensei em juntar as coisas também, eu posso, assim que escolher um restaurante, mandar para um amigo e, para cada amigo que fizer checkin, eu ganho selo, algo assim

## 13:43 — Claude (coordenador)

Juntar faz sentido, e tem um ganho que talvez você não tenha notado: **o selo sai da cartela do próprio restaurante.** [especulando] O dono só "paga" o selo quando ganha um cliente novo. Isso dá a ele um incentivo concreto, que é o que faltava no R1, e evita a canibalização do R8.

Dois casos de borda para fechar a regra:
1. **O amigo vai junto ou depois?** O 2 por 1 já é para duas pessoas. Se os dois vão juntos e os dois fazem check-in, quem convidou ganha selo por um amigo que comeu de graça na mesma mesa. Vale isso, ou o selo só conta quando o amigo volta em outra visita?
2. **Fraude:** o que impede alguém de criar contas falsas para "indicar"? O check-in exige presença física, e a palavra do dia ajuda, mas defina um limite, como 3 selos por indicação por mês.

Na demo, sem integração, o check-in do amigo fica simulado. Você consegue sustentar isso para a banca?

Se você responder o item 1, eu registro a decisão de solução.

## 13:45 — Fernando

Sobre o amigo, a ideia é ir junto.

Consigo simular sim, já que no Briefing ta assim: Sem dados fornecidos. Use dados públicos ou de exemplo criados por você. Os números deste briefing são fictícios.

## 13:45 — Claude (coordenador)

Fechado, a simulação está coberta pelo próprio briefing. [certeza, pelo trecho que você citou] Vou registrar a decisão: **BoraComerFora**, uma página compartilhável por intenção. Você escolhe o restaurante, manda para o amigo, e ganha um selo na cartela daquele restaurante quando ele faz check-in junto com você.

Um ponto fica em aberto como regra a definir: [especulando] se o amigo já usou o Comer Fora antes, ele conta? Se contar, dois amigos se revezam e ganham selos para sempre. Sugiro que só conte o amigo que faz a primeira visita àquele restaurante.

Me diga, com as suas palavras, por que essa solução ataca a causa raiz (H1) e não só um sintoma. Essa frase vai abrir a sua apresentação.

## 13:46 — Claude (coordenador)

A decisão pelo BoraComerFora está documentada e commitada, e o diário de hoje está em dia. Falta o seu ok para a regra de que só conta o amigo que visita aquele restaurante pela primeira vez.

## 13:46 — Fernando

ok

## 13:54 — Fernando

faça uma visão do produto provisoria do BoraComerFora, seguindo o template da visão de produto da Lean Inception

## 13:54 — Claude (coordenador)

**Visão de produto (provisória), no template da Lean Inception:**

> **Para** jovens de 18 a 24 anos que usam o iFood e gostam de sair com amigos,
> **cujo problema é** não saber que o Comer Fora existe nem onde há oferta boa para o rolê de hoje,
> **o BoraComerFora é uma** página compartilhável de descoberta de restaurantes
> **que** parte da intenção (orçamento, ocasião, turma), mostra quanto se economiza em reais e leva direto ao iFood.
> **Diferentemente do** app do iFood, onde o Comer Fora fica escondido em "Ver mais", e do CG em Dobro, que é pago,
> **o nosso produto** circula nos grupos de amigos e dá selo na cartela do restaurante a quem leva um amigo novo.

Dois pontos fracos para você revisar:
- **O público-alvo vem da sua amostra**, que tem 64% de pessoas de 18 a 24 anos. [certeza, pelo survey] Isso é conveniência ou é escolha? A banca vai perguntar.
- **"Circula nos grupos" ainda é hipótese.** [especulando] Ninguém testou se as pessoas compartilham esse link.

Em uma frase: qual linha você mudaria, e por quê? Depois disso, eu salvo a versão no projeto.

## 13:57 — Fernando

alem da visão do produto, traz mais contexto com base no que eu te falei, pra embasar melhor o prototipo que vou construri

## 13:58 — Claude (coordenador)

O documento de visão do BoraComerFora está salvo no repositório, em `produto/visao-produto-boracomerfora.md`, para embasar o protótipo. Ele reúne a visão provisória, as evidências do survey e do iFood, o fluxo em 6 passos, as regras com o status de cada uma, o escopo do MVP, as métricas sugeridas e os riscos.

Dois pontos seguem em aberto: o limite antifraude e se o público de 18 a 24 anos é uma escolha sua ou só reflete a amostra.

Pergunta: qual métrica você quer que o protótipo prove para a banca, o compartilhamento ou a conversão em check-in?

## 14:28 — Fernando

Olha o prototipo feito pelo Claude code, o que você acha. To achando muito similar ao iFood mesmo. Tinha pensado numa visualização de mapa, mas será que a proposta é muito fraca?

## 14:28 — Claude (coordenador)

O protótipo não chegou até mim. Me mande um print ou o caminho da pasta. Mas o seu diagnóstico já diz muito.

**Se ele parece o iFood, o problema é o centro da tela, não a visualização.** [especulando] Uma lista de restaurantes com desconto é exatamente o que o app já tem. E o mapa também não resolve: o post de 26/11 diz que o app já mostra os restaurantes "no mapa e em listas por proximidade". [certeza, pelo post] Com o mapa, você continuaria igual ao iFood, só com outra visualização.

A proposta não é fraca, mas o diferencial dela é o **grupo**, e não a busca. Um contraexemplo de tela: em vez de "veja restaurantes", a página abre com "monte o rolê". Você escolhe 3 opções e manda no grupo, os amigos votam, a mais votada vira o convite, e quem levou alguém novo ganha o selo. Isso o iFood não faz, porque ele é individual.

Me responda com as suas palavras: qual é a primeira coisa que alguém faz na sua tela que não conseguiria fazer no app do iFood? Se a resposta demorar, é esse o problema.

## 14:28 — Fernando

olha em /prototipo no repo

## 14:29 — Claude (coordenador)

Vi o protótipo. Você tem razão sobre a semelhança, e o motivo é concreto: **as 3 primeiras telas são uma busca individual**, com lista de cards, filtros por ocasião e o vermelho do iFood. [certeza, pelo código] O que é seu, o amigo, o check-in e o selo, só aparece depois, para um amigo só.

A proposta não é fraca. Ela está montada na ordem errada. [especulando] Três ajustes, do mais importante para o menos:
1. **Começar pelo grupo:** "Monte o rolê" → escolher 2 ou 3 opções → mandar no grupo → os amigos votam → a mais votada vira o convite. Isso o iFood não faz.
2. **Identidade visual própria:** sair do vermelho do iFood. Isso também deixa claro que é um produto seu.
3. **Nada de mapa:** o app já tem mapa.

Um ponto de cuidado: o protótipo usa **restaurantes reais de Campo Grande com ofertas inventadas**. Num link público, isso pode parecer uma promoção real. Use nomes fictícios ou ponha um aviso em cada card.

Você reconstrói começando pela votação no grupo, ou mantém o fluxo atual e só troca o visual?

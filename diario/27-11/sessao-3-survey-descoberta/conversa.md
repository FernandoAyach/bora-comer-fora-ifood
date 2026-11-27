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

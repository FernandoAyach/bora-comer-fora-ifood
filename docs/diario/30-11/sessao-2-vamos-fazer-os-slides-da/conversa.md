# sessao-2-vamos-fazer-os-slides-da

## 15:55

**Usuário:**

Vamos fazer os slides da apresentação agora, pensando num roteiro primeiro, de acordo com o que o case pede e o que vão avaliar e considerando que tenho 8min para apresentar ele por completo.

**Claude:**

Agora o briefing do case, para ver o que pedem e como avaliam.

Li o briefing, o README, a visão de negócio e a decisão do teste. Antes do roteiro, o que pesa:

- **Os 8 minutos incluem a demo ao vivo** ("apresentação sobre o case e demonstração ao vivo"). Ela precisa de uns 2 minutos e meio, então sobram pouco mais de 5 para os slides.
- **A banca avalia cinco coisas:** Diagnóstico, Solução funcionando, Profundidade da construção, Visão de negócio e Domínio. Cada bloco do roteiro cobre uma delas.
- **O slide do processo é obrigatório** e precisa mostrar prompts, APIs e riscos.
- **O domínio aparece de verdade nas perguntas** ("consegue mudá-la na hora"). Nos 8 minutos, deixo pistas que puxem essas perguntas.

## Roteiro proposto (8 min, 8 slides)

| # | Tempo | Slide | O que você fala | Critério |
|---|---|---|---|---|
| 1 | 0:00–0:20 | **14%** em letra grande | "Só 14% dos usuários do iFood conhecem o Comer Fora." Abre pelo problema, não por você (a apresentação pessoal já foi) | — |
| 2 | 0:20–1:30 | **Diagnóstico** | Fontes, uso do app ("escondido em Ver mais"), survey com 143 respostas e hipóteses com critério de refutação definido antes. H1: 14%. H3: o problema é a oferta (90%), não a confiança (15%). 21 pessoas lembram do CG em Dobro e só 1 do iFood. **Causa raiz: descoberta.** Em uma frase, a primeira ideia (kit do salão) que caiu porque o iFood já fazia isso | Diagnóstico |
| 3 | 1:30–2:10 | **Para quem e a aposta** | Jovens de 18 a 24 anos que decidem o rolê no grupo de amigos. "Você diz o que quer viver, a gente encontra onde." O diferencial é partir da experiência, não do desconto | Diagnóstico |
| 4 | 2:10–4:40 | **Demo ao vivo** (o slide só tem o link e o QR) | Falar por voz "cerveja com a galera até R$ 50" → resumo do pedido → feed com o porquê e a economia em reais → escolher 2 → convite no WhatsApp → abrir no segundo celular → explicação do Comer Fora → `/metricas` contando o evento na hora | Solução funcionando |
| 5 | 4:40–5:40 | **Como medir e o que deu** | As quatro métricas mais o Forms, com meta, piso e a regra de escalar, iterar ou matar definida antes. **Resultado do teste das 17h às 20h** e a decisão que ele aponta | Para quem e como medir |
| 6 | 5:40–6:30 | **Visão de negócio** | Valor para o cliente, o restaurante e o iFood. Projeção de 4% da meta no cenário base, até 10% se o iFood divulgar o link. Dizer as premissas: a ativação de 30% é suposição, e o fator viral fica abaixo de 1 | Visão de negócio |
| 7 | 6:30–7:40 | **Processo: prompts, APIs, riscos** | Grilling antes de construir (P1 a P22), prompts versionados e diário completo. No produto, o LLM só escolhe IDs e o código calcula preço e economia. A stack e o porquê. Os 3 riscos principais e como foram tratados | Profundidade |
| 8 | 7:40–8:00 | **Próximo passo** | Integração com o iFood para medir o cupom e a ativação, depois outra cidade. Fechar com o link do repositório | — |

## Decisões que tomei e por quê

- **A demo vem logo depois do problema.** A banca vê o produto funcionando antes de ouvir números, e as métricas depois dela ficam concretas ("o evento que vocês viram cair agora").
- **A demo termina em `/metricas`.** Isso liga a solução à medição sem precisar de outro slide.
- **Deixo um plano B para a demo:** um vídeo de 40 segundos ou capturas no slide 4, caso o LLM ou a rede falhem.
- **O slide 5 depende do teste**, que termina às 20h. Monto com espaço para os números e preencho depois.
- **Fica fora dos 8 minutos e vai para os slides de apoio:** as personas e jornadas, as 15 linhas de riscos, o detalhe do GQM e a conta da projeção. Servem para responder perguntas.

## Antes de montar, preciso de três respostas

1. **Formato:** slides publicados como página (exportam para .pptx/PDF) ou um arquivo .pptx direto?
2. **Dois celulares na demo?** Abrir o convite em outro aparelho é o momento mais forte, mas exige ter os dois à mão. A alternativa é abrir o link numa aba anônima.
3. **Roteiro de fala:** quer o texto de cada slide nas notas do apresentador, ou só os tópicos?

---

## 16:02

**Usuário:**

Gostei do roteiro. Slide como pdf mesmo. Vou usar um celular apenas, então da pra abrir na aba anonima mesmo. Sem roteiro.

**Claude:**

Estou montando o deck com a identidade do app (amarelo #FFB200, Space Grotesk). Primeiro subo o logo e as duas capturas.

Capa no ar; agora vão os slides de diagnóstico, aposta e demo.

---

## 16:05

**Usuário:**

quero fazer um teste, vamos usar a paleta do case do ifood no aplicativo pra ver como fica

**Claude:**

Paleta do case: fundo quase preto (#030303), superfície vinho escuro, vermelho #FE0037 de ação e texto claro. Troco só os tokens; o app inteiro já usa eles.

Troquei as cores do app para a paleta do case e subi o app local para você ver: **http://localhost:5180/**

A tela inicial ficou assim:

![](/private/tmp/claude-501/-Users-ayach-Developer-ifood/b7887a5c-5d90-4965-9c50-aa9e21afed51/scratchpad/case/app-teste.png)

Tirei as cores do próprio PDF do case: fundo #030303, cartões em vinho #1B080C com borda vermelha, vermelho #FE0037 nos botões e texto claro. Como o app pega todas as cores de um arquivo só, `src/app/tokens.css`, mexi só nele e no brilho do microfone em `src/app/app.css`. Não fiz commit, então o link publicado continua amarelo.

**O que não ficou bom:**
- **O logo continua amarelo e com fundo branco.** É uma imagem, então a troca de cores não chega nele. No fundo escuro ele aparece como um retângulo branco e o amarelo briga com o vermelho. Para ficar coerente, precisa de uma versão do logo sem fundo e em vermelho ou branco.
- **O texto branco no vermelho fica um pouco abaixo do contraste recomendado** (cerca de 3,9:1, quando o ideal para texto pequeno é 4,5:1). Os botões têm texto grande e em negrito, então ainda dá para ler, mas fica no limite.
- **Só olhei a tela inicial.** O feed, o convite e a explicação do Comer Fora usam as mesmas cores, mas não conferi.

Se gostar, eu ajusto o logo e as outras telas, e posso levar a mesma paleta para os slides. Se não gostar, `git checkout src/app` volta tudo ao amarelo.

---

## 16:06

**Usuário:**

e se a base for branco, ao invés do preto?

**Claude:**

_(sem texto)_

---

## 16:08

**Usuário:**

deixa como estava antes mesmo, com amarelo e etc

**Claude:**

Voltei o app ao amarelo: `src/app/tokens.css` e `src/app/app.css` estão como antes do teste, e não ficou nada de código alterado. Também desliguei o servidor local que subi para o teste.

Os slides não mudaram e continuam na paleta amarela do app.

---

## 16:10

**Usuário:**

não entendi o 90% × 15% no slide 2

**Claude:**

_(sem texto)_

---

## 16:13

**Usuário:**

da commite e push no que temos, ja ajustei o card

**Claude:**

_(sem texto)_

---

## 16:19

**Usuário:**

quando eu tento usar o momento sugerido do sair com os amigos e tomar uma cerveja num lugar descontraido, o modelo me retorna que não conseguiu entender

**Claude:**

"Não consegui entender agora" é a mensagem genérica de qualquer falha, não do modelo. Vou reproduzir direto na API publicada para ver o erro real.

Só esse pedido falha (o de pizza funciona), então o problema está na resposta do modelo para ele, não na chave nem no servidor. Vou ver o log de produção:

O modelo responde normalmente, mas o código descarta todas as experiências que ele escolheu (`nenhuma experiência válida`). Vou ver qual filtro está cortando:

A causa não é o momento em si. Antes de mexer, vejo o formato de `agora` e onde os testes cobrem isso:

Contexto ainda é usado. Agora o teste, com o relógio fixado numa segunda às 16h20 em Campo Grande:

O pedido do teste caiu no cenário "galera" do fake, que vem antes na lista. Troco a frase:

---

## 16:25

**Usuário:**

Se não especifica, mostra as opções de hoje e tenta predizer com base no horario também. Se for perto do almoço 11:00 - 13:00, vai mais nessa linha. Se for perto da janta, mesma coisa. Mas o importante é mostrar o feed, mesmo se não tiver nada. Hoje parece que houve erro no sistema sabe

**Claude:**

Entendi: sem horário, o app adivinha a próxima refeição de hoje pelo relógio, e nunca mostra erro só porque não achou lugar; mostra o feed, nem que vazio. Vejo como o prompt e o feed tratam isso hoje:

Ajusto a regra 31 para não perder o caso "agora", depois o feed vazio na interface:

Os testes da API passam (55 de 55). Agora a verificação completa, com lint, tipos e os testes de ponta a ponta:

Antes de incluir café da manhã e da tarde, vejo se o catálogo tem lugares para esses horários:

35 de 35 passando. Rodo a verificação completa antes de publicar:

---

## 16:27

**Usuário:**

Fica claro pro usuário o horário que vc ta escolhendo por padrão?

**Claude:**

_(sem texto)_

---

## 16:31

**Usuário:**

sim, faz assim e já commita e dá push

**Claude:**

Agora o commit e o push. O pre-commit roda a verificação completa de novo:

O push foi. Espero o Workers Builds publicar e confiro em produção com o mesmo pedido que falhava:

---


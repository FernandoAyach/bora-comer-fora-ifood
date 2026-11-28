# sessao-1-planejamento-roadmap

_Registro manual, na íntegra: esta conversa aconteceu no chat do projeto, fora do Claude Code local, então o hook não a capturou. Horários em UTC-4._

## 13:54 — Fernando

Você é um planejador de projetos experiente e seu papel é me ajudar a definir um roadmap para que eu consiga entregar com sucesso o produto exigido pelo desafio do ifood.

Eu tenho o seguinte esboço até agora:

1. 26/11 (hoje)
   1. Estudar sobre o iFood Comer Fora: o que é, motivações para a funcionalidade, como funciona (inclui usar e ir num restaurante)
   2. Definir desafio e escopo
   3. Fazer um brainstorming de ideias + aplicar técnicas de descoberta de produto + priorizar a que mais agrega valor
   4. Coletar dados de alguma maneira de usuários do ifood (anonimizado) -> entender como as pessoas percebem o Comer Fora. Pode ser via forms, ou na internet mesmo
2. 27/11
   1. Construção do protótipo + Fazer testes com um usuário +
3. 28/11
   1. Melhorar protótipo e formalizar solução + teste com usuário de novo
4. 29/11
   1. Ajustar novamente se necessário e preparar apresentação e materiais para a entrevista
5. 30/11
   1. Prévia com orientador
   2. Envio do material para o iFood

## 13:54 — Claude (coordenador)

Li o case. O esboço é bom em descoberta, mas está calibrado para um entregável que não é o que o iFood pede. Três pontos:

**1. "Protótipo" ≠ o que será avaliado.** [certeza, pág. 7–8 do PDF] Eles pedem uma solução *funcionando em um link*, com "interface, lógica e dados guardados", que "roda do começo ao fim sem depender de você", e você precisa conseguir *mudá-la ao vivo* na entrevista. No seu plano, a construção cabe em 1,5 dia e divide espaço com testes. Eu inverteria: construção é o centro, descoberta é enxuta.

**2. Prazo.** [certeza] O briefing diz "3 dias para construir". Seu plano vai até 30/11, que são 5. Quando o prazo começou a contar? Se for 3 dias desde o recebimento, a entrega pode ser 29/11, e o plano quebra.

**3. Slide de processo exige registro desde já.** [certeza] Ele cobra prompts (como evoluíram), APIs escolhidas e por quê, e riscos. Se você não salvar prompts e decisões a partir de hoje, vai reconstruir isso de memória no dia 29.

**Roadmap que eu proporia:**
- **26 (hoje, tarde):** usar o Comer Fora no app, ~2h de pesquisa pública (reviews da loja, Reclame Aqui, Reddit/Twitter). Fechar *um* problema, *um* público e *uma* métrica. Abrir um log de prompts/decisões.
- **27:** fatia vertical funcionando e publicada (deploy no fim do dia, mesmo feia). Um teste rápido à noite.
- **28:** ajustes do teste, IA bem integrada, tratamento de riscos (dados fictícios, falhas do modelo). Congelar escopo.
- **29:** polimento, slide de processo, roteiro da demo de 8 min, ensaiar uma mudança ao vivo.
- **30:** prévia com orientador e envio.

Sobre o forms: [acho que sim] é caro para hoje e esbarra na regra "nada de dados pessoais". Dados públicos já bastam para o diagnóstico.

Duas perguntas que mudam o plano:
- O briefing destaca que 75% dos restaurantes só fazem delivery e só 20% divulgam o Comer Fora no salão. Você já decidiu se resolve para o *cliente* ou para o *restaurante*? Seu esboço assume o cliente sem justificar.
- Que stack você domina o bastante para alterar código ao vivo, diante dos gestores?

## 14:01 — Fernando

1. Eu entendi que o que eu consigo mudar na hora não literalmente a solução feita. É a ideia da solução e as decisões que eu tomei.
2. Entrega é dia 30/11.
3. Concordo, vamos construir uma espécie de diário de bordo. Pode ser um hook no meu claude code para que eu sempre documente as nossas conversas num arquivos de logs
   1. Minha pergunta é como eu posso entregar resultado se os dados são fictícios
4. Ainda preciso decidir qual persona. Imagino que possa usar o claude para fazer a alteração mesmo, então stack não vou me preocupar por agora. No dia 27 eu decido

## 14:01 — Claude (coordenador)

**1. Mudar na hora.** Discordo da sua leitura, e o argumento está no texto. [certeza, pág. 8] O critério diz "Você explica suas escolhas **e** consegue mudá-**la** na hora". O "la" retoma "sua solução". Explicar as decisões já é a primeira metade da frase, então a segunda acrescenta outra coisa. [acho que sim] O mais provável é que peçam algo como "e se fosse para o restaurante?" e esperem um ajuste pequeno no produto. Não precisa ser código escrito à mão: pedir ao Claude na frente deles vale. Mas isso só funciona se o código for simples e você souber onde fica cada coisa. Esse é o custo de deixar a stack para depois.

**2. Prazo 30/11:** ok, o roadmap fica como propus.

**3. Resultado com dados fictícios.** O iFood não pede impacto comprovado. Pede que você deixe claro "quem usa e qual número mostra que funcionou" [certeza, pág. 7]. Você pode mostrar isso em três camadas:
- **Métrica definida e instrumentada:** o app registra o evento de verdade, por exemplo "reserva concluída" ou "restaurante ativou divulgação", e mostra isso num painel.
- **Evidência real e pequena:** seus testes com usuários são dados reais de comportamento, sem dado pessoal. Por exemplo: "4 de 5 concluíram a reserva em menos de 1 minuto".
- **Projeção explícita:** uma conta simples com os números do briefing (65 mi de usuários, meta de 5 mi), com as premissas declaradas. [especulando] Para gestor, premissa honesta vale mais que número inventado.

**4. Persona no dia 27:** discordo. É a decisão que trava todo o resto, porque construir no dia 27 sem ela significa perder a manhã. Eu fecharia hoje à noite, depois de usar o app.

Quer que eu monte o hook do diário de bordo? Ele precisa rodar no seu computador, então eu te peço acesso à pasta onde o Claude Code roda.

Antes de seguir: com suas palavras, qual número provaria que sua solução funcionou?

## 14:03 — Fernando

Então o teste do dia 27 vai ser com usuário real?

## 14:03 — Claude (coordenador)

Sim. A pessoa é real, os dados dentro do app são fictícios. Vale amigo, colega ou familiar que use o iFood, e para um teste desses 2 ou 3 pessoas bastam.

**Como fazer sem ferir a regra** [certeza, pág. 7: "nada de dados pessoais de ninguém"]:
- A pessoa usa o app com restaurantes e reservas de exemplo e não digita o próprio nome, telefone ou e-mail.
- Você anota só o comportamento: se concluiu a tarefa, em quanto tempo, onde travou e o que disse. Identifique cada pessoa como "U1" ou "U2", nunca pelo nome.

**Formato** [acho que sim, prática comum de teste de usabilidade]: dê uma tarefa ("reserve uma mesa para sábado"), fique em silêncio e peça que a pessoa pense em voz alta. Uns 15 minutos por pessoa.

Se o seu público for o *restaurante*, o ideal é falar com alguém que trabalha em um, mesmo um garçom ou o gerente de um lugar onde você come. Isso é mais difícil de conseguir, e é mais um motivo para decidir a persona hoje: você precisa marcar com essas pessoas antes do dia 27.

Quem você já tem em mente para testar?

## 14:04 — Fernando

Eu tenho contato com que usa restaurante no ifood. Agora eu tenho uma dúvida que é a seguinte: minha solução necessariamente é um sistema novo? Se for algo que seja uma mudança no aplicativo do ifood, como posso mapear isso?

## 14:05 — Claude (coordenador)

Não precisa ser um sistema novo. [certeza, pág. 5] O desafio é "soluções que alavanquem o Comer Fora", e uma mudança no app conta. A restrição é outra: precisa funcionar num link, com interface, lógica e dados guardados [pág. 7]. Uma tela estática no Figma não basta.

**Como fazer uma mudança no app virar um entregável funcional:**
1. **Mapeie a jornada usando as etapas do próprio briefing:** Descoberta → Reserva → Chegada → Consumo → Retorno. Marque em qual etapa está a dor e o que muda nela. Isso vira um slide "hoje vs. proposta".
2. **Construa só o trecho afetado**, como uma "fatia" navegável do app: 2 a 4 telas, com dados de exemplo salvos de verdade e a IA fazendo o seu papel. O resto do app fica de fora ou aparece como imagem estática.
3. **Mostre o antes e o depois na demo:** print do fluxo atual e, em seguida, o seu funcionando.

**Um cuidado:** [acho que sim] não copie a identidade visual do iFood com fidelidade num link público. Use visual próprio ou neutro e deixe escrito "conceito para o case". Assim ninguém confunde com o app oficial.

**Contraexemplo para testar sua ideia:** se a mudança for pequena demais, como "um botão novo", sobra pouca "interface + lógica + dados + IA trabalhando juntos", que é um dos critérios de avaliação. Mudança no app funciona bem quando por trás dela há uma lógica de verdade, por exemplo uma recomendação ou a geração de algo.

Quando você diz "quem usa restaurante no iFood", é dono de restaurante parceiro ou cliente que reserva mesa? A resposta decide a sua persona.

## 14:06 — Fernando

Antes de continuarmos: meu projeto que vou trabalhar ta em ./Developers/ifood, como interligamos aqui com lá? Crio um repo git?

## 14:07 — Claude (coordenador)

Há dois caminhos, e eu recomendo usar os dois:

1. **Acesso à pasta no seu Mac (já dá para fazer hoje).** Eu abro uma frente de trabalho apontando para `~/Developers/ifood` e você aprova um pedido de acesso no app. É por aí que dá para montar o hook do diário de bordo, que precisa ficar no seu Claude Code local.
2. **Repositório no GitHub (recomendo criar).** [acho que sim] Ele resolve três coisas que você vai precisar:
   - histórico do que mudou, que vira material para o slide de processo;
   - deploy fácil num link público, já que Vercel e Netlify leem direto do GitHub;
   - trabalho no código mesmo com o Mac fechado.

Crie o repo, de preferência privado até a entrega, e me mande o link. Eu adiciono o repositório ao projeto.

Quer que eu já comece o hook do diário pela pasta local? Me confirme também que o caminho é `~/Developers/ifood`, dentro da sua pasta de usuário.

## 14:08 — Fernando

é esse caminho mesmo, cria um repo git nele, com a branch master renomeada para main. No momento vamos deixar local mesmo, sem o github

## 14:10 — Claude (coordenador)

Criei o repositório git local na branch main. A pasta que existe no seu Mac é `~/Developer/ifood`, sem o "s", então usei essa. O commit inicial tem o `prompt.md` com o seu roadmap. Se quiser, o próximo passo é montar o hook do diário de bordo.

## 14:12 — Fernando

isso monta um hook e ja vai registrando essa conversa aqui la. Sempre adiciona no log a cada turno de conversa. Vamos usar um formato de log em que temos uma pasta para o dia, exemplo: "26-11", e ai dentro dela tem "sessao-1-tema-da-secao". Dentro de cada sessão tem os registros da conversa. Tudo isso em markdown.

## 14:12 — Claude (coordenador)

O hook vai sair no formato que você pediu. Um limite, porém: [certeza] ele só registra as sessões do Claude Code no seu Mac. Este chat roda fora dele, então o hook não vê esta conversa. Por isso vou deixar a conversa de hoje registrada à mão como `26-11/sessao-1-planejamento-roadmap`.

## 14:14 — Fernando

ok, vou migrar para lá então. Ai me manda um contexto para eu colocar na conversa do claude code quando eu abrir ele

## 14:14 — Claude (coordenador)

Antes de abrir o Claude Code, falta um passo seu. O hook do diário já está pronto e commitado, mas só passa a valer quando você criar `~/Developer/ifood/.claude/settings.json` com este conteúdo:

```json
{
  "hooks": {
    "Stop": [
      { "hooks": [ { "type": "command", "command": "python3 \"$CLAUDE_PROJECT_DIR/scripts/diario_hook.py\"" } ] }
    ]
  }
}
```

Depois disso, abra uma sessão nova nessa pasta e cole o contexto abaixo:

```text
Contexto: estou fazendo o case "AI Builder – iFood Comer Fora" (PDF do briefing: peça que eu cole se precisar). Entrega em 30/11/2026.

O que será avaliado: uma solução FUNCIONANDO num link (interface, lógica, dados guardados, IA integrada), que alguém usa do começo ao fim sem depender de mim. Também um slide de processo com prompts, APIs/ferramentas (e por quê) e riscos. Critérios: diagnóstico do problema, solução funcionando, profundidade técnica, visão de negócio, domínio da solução. Só dados fictícios ou públicos; nada de dados internos do iFood nem dados pessoais.

Roadmap:
- 26/11: usar o Comer Fora, pesquisa pública, fechar 1 problema + 1 persona + 1 métrica.
- 27/11: fatia vertical funcionando e publicada; teste com usuário.
- 28/11: ajustes, IA e tratamento de riscos; congelar escopo.
- 29/11: polimento, slide de processo, roteiro da demo de 8 min, ensaio.
- 30/11: prévia com orientador e envio.

Decisões até agora:
- A solução pode ser uma mudança no app: mapear a jornada (Descoberta→Reserva→Chegada→Consumo→Retorno) e construir só a fatia afetada, com visual próprio ("conceito para o case").
- Prova de resultado: métrica instrumentada no app, testes com 2 a 3 usuários reais (sem dados pessoais, identificados como U1/U2) e projeção com premissas declaradas.
- Em aberto: persona (cliente que reserva ou restaurante parceiro). O briefing destaca que 75% dos restaurantes só fazem delivery e só 20% divulgam o Comer Fora no salão.

Repo: git local na branch main, sem GitHub. Diário de bordo em diario/DD-MM/sessao-N-tema/, gravado pelo hook. O registro da sessão 1 (planejamento) já está lá.

Como quero trabalhar: questione minhas ideias, use contraexemplos, marque a confiança das afirmações e responda em português.
```

Comece pela decisão de persona. É ela que trava o dia 27.

## 14:15 — Fernando

vou continuar la, mas a sessão que vc registrou nao tem os prompts na integra, atualize isso

## 14:15 — Claude (coordenador)

A sessão 1 do diário vai ser reescrita com toda a conversa de hoje, palavra por palavra e com os horários, no lugar do resumo.

## 14:17 — Claude (coordenador)

A sessão 1 do diário agora traz a conversa de hoje inteira, com os horários, e já está commitada. Para o hook começar a registrar, falta só você criar o `.claude/settings.json`.

## 14:21 — Fernando

vou continuar aqui na verdade ai você vai atualizando o log na pasta, ok?

## 14:21 — Claude (coordenador)

Combinado. A cada troca daqui, eu registro a conversa na íntegra no diário da pasta e faço o commit. Isso só funciona enquanto o seu Mac estiver ligado, com o app do Claude aberto. Se ele estiver desligado, eu guardo as mensagens e gravo tudo quando ele voltar.

## 14:27 — Fernando

vou fazer uma pesquisas e estudar um pouco sobre o Comer Fora e ai volto depois pra você compilar tudo num relatório de pesquisa, ok?

## 14:27 — Claude (coordenador)

Ok. Para o relatório sair útil, anote enquanto pesquisa:
- **Fonte de cada achado** (link ou "usei o app"), para separar fato de impressão.
- **Dores por etapa:** Descoberta, Reserva, Chegada, Consumo, Retorno.
- **Lado de cada dor:** cliente ou restaurante. É isso que vai decidir a persona.
- **Frases literais** de usuários (reviews, posts). Elas valem ouro no slide.

Sugiro limitar a umas 2h, para sobrar tempo de fechar problema, persona e métrica hoje à noite. Quando voltar, pode colar tudo como estiver, mesmo bagunçado.

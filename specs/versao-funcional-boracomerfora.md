# Spec: Versão funcional do BoraComerFora

## Prompt original

```
@docs/descoberta/visao-produto-boracomerfora.md Vamos fazer uma versão funcional deste produto. Utilize as jornadas, as proto-personas e a visão para embasar a implementação. Seu trabalho é chegar num plano de implementação, divido em issues verticais, ou seja, que resultem em um incremento completo do sistema, testável por mim.

O sistema deve ser feito em React. Utilize os princípios de clean code e DRY. Quero fazer o deploy na Cloudflare em um link de desenvolvimento.

A interface não pode ser que nem a do iFood, vamos criar uma paleta nova e um design mais original.
```

## Contexto da decisão

Grilling de 28/11/2026. Base: [visão de produto v4](../docs/descoberta/visao-produto-boracomerfora.md), as 4 jornadas em [jornadas/](../docs/descoberta/jornadas/), as [proto-personas](../docs/descoberta/proto-personas/proto-personas.md), a [decisão da solução](../docs/decisoes/decisao-solucao-boracomerfora.md) e a [spec do protótipo](prototipo-boracomerfora.md) v3.

| # | Pergunta | Resposta |
|---|---|---|
| P1 | Como o sistema interpreta a vontade (o "Entendi assim")? | **O LLM faz tudo**: interpreta, ranqueia e escreve as explicações |
| P2 | De onde vem o catálogo que o LLM recebe? | Curadoria em arquivo versionado: cerca de 25 restaurantes de Campo Grande com dados simulados. Só valem IDs que existem no catálogo |
| P3 | O que acontece quando o amigo abre o link do convite? | Link real, salvo no servidor (KV), **sem votação**. Quem abre, sem login, vê o plano e as opções. A decisão acontece na conversa do grupo |
| P4 | Como o convite chega ao WhatsApp? | Compartilhamento nativo (Web Share API). No desktop, wa.me e "copiar link". Prévia do link (Open Graph) com título e foto |
| P5 | As três métricas da visão são medidas? | Sim, com contadores próprios e anônimos e uma página /metricas |
| P6 | O que "Seguir para o Comer Fora" faz? | Tela com a oferta, as regras e um passo a passo do resgate, e um botão que abre o iFood. O clique conta como métrica. **Revista na v7:** só uma tela que explica como usar o Comer Fora, com o aviso claro de dados fictícios. Sem o botão que abre o iFood; abrir a tela conta como métrica |
| P7 | Como saber onde a pessoa está? | GPS do navegador. Se a pessoa negar ou estiver fora de Campo Grande, ela escolhe um bairro numa lista. O LLM também entende "perto da faculdade". **Revista na v5:** sem seletor de bairro. Sem GPS, o feed só mostra o bairro de cada lugar, sem distância |
| P8 | E o mapa? | Sem mapa embutido. Um botão "Como chegar" abre a rota a pé no app de mapas. **Revista na v6:** sai o "Como chegar", porque o Comer Fora já tem o mapa no iFood |
| P9 | Oportunidades das jornadas (parte 1) | **Economia em reais** e **funcionamento e datas**. Entram. Custo total da saída e corrigir o "Entendi assim" ficam de fora |
| P10 | Oportunidades das jornadas (parte 2) | **Guardar curtidas sem login** entra. "Já conheço", tags práticas e tempo a pé no topo ficam de fora. **Revista na v7:** "Lembrar sem login" sai do MVP |
| P11 | Como funciona a voz? | Reconhecimento de fala do navegador (Web Speech API) em pt-BR. Sem suporte, o botão some |
| P12 | Direção visual | **Noite na cidade**: grafite #141318, limão #C6F432 para a ação, lilás #B49CFF de apoio, off-white #F4F1EA para o texto, tipografia Bricolage Grotesque. **Revista na v4:** a direção foi rejeitada e, no lugar, escolhida, entre 5 variantes de um protótipo, a identidade **Baralho**: fundo branco, texto #0B0B0C, ação em âmbar #FFB200, tipografia Space Grotesk, e os momentos como cartas com foto que se arrastam |
| P13 | Stack e hospedagem | Vite + React + TypeScript, servidos como assets de um Cloudflare Worker, que também expõe a API e a prévia do link |
| P14 | Qual modelo? | "Deixe configurável, usando o api client do openrouter" |
| P15 | Como proteger o link público? | Rate limit por IP no Worker e teto de gasto na chave do OpenRouter. Sem login |
| P16 | E se o LLM falhar? | Validação por schema. Descarta IDs fora do catálogo; os lugares fechados vão para o fim do feed, com quando abrem. Se não sobrar nada, ou a chamada falhar, a tela pede para tentar de novo e preserva o pedido |
| P17 | Quantas experiências por pedido? | Até 8, com "mostrar mais 8" no fim do feed |
| P18 | Fotos | Mais fotos com licença livre, uma por restaurante, servidas localmente, sem pessoas identificáveis e com créditos |
| P19 | Nomes reais num link público? | Restaurantes **reais com aviso** de dados simulados em todas as telas e na prévia do link |
| P20 | Deploy | Criar GitHub com CI (muda a decisão de 26/11 de não usar GitHub) |
| P21 | Onde ficam as issues? | Na spec e no GitHub. As issues são criadas com `gh` depois da aprovação |
| P22 | Como o CI publica? | GitHub Actions, repositório privado. Preview por PR e deploy no link fixo de desenvolvimento quando o código entra na main. **Revista na v2:** o repositório foi ligado ao Workers Builds pelo painel da Cloudflare e escolheu que ele publique. O Actions só testa |
| Seam | Onde os testes tocam o sistema | A API HTTP do Worker como seam principal, mais um E2E fino por issue com o caminho feliz. O OpenRouter é trocado por um fake com respostas gravadas |

**Padrões do Claude, aceitos junto com o entendimento compartilhado:**
- Modelo padrão Claude Haiku 5.5 no OpenRouter.
- O convite expira em 30 dias.
- O código fica em `src/`.
- Um carregamento por busca, sem streaming.
- Selo por indicação e votação fora (visão v4).
- Os 4 atalhos de momento do protótipo continuam.

## Problema

O BoraComerFora existe hoje como protótipo HTML local, com interpretação por palavras-chave, convite e WhatsApp simulados e nenhuma medição. Assim não dá para testar a proposta de verdade. Ninguém de fora consegue abrir o link, frases fora do vocabulário viram "sem preferência" e nenhuma das três métricas da visão pode ser observada:
- taxa de compartilhamento;
- conversão do link compartilhado;
- aberturas da explicação do Comer Fora.

As jornadas pedem coisas que o protótipo não faz:
- a Universitária quer saber em reais quanto economiza;
- o Home Office e o Casal querem só o que está aberto no horário certo ("agora", "sábado");
- todos querem que o convite chegue de fato ao grupo;
- todos querem que as curtidas não se percam.

## Solução

Uma aplicação web mobile-first, sem login, publicada num link de desenvolvimento da Cloudflare, com identidade própria "Baralho". O fluxo segue a visão e as jornadas:

1. **Contar a vontade:** texto livre, voz ou um dos 4 atalhos de momento (Com os amigos, Encontro a dois, Matar uma vontade, Sair da rotina).
2. **"Entendi assim":** o LLM devolve as dimensões que entendeu:
   - comida;
   - experiência;
   - orçamento;
   - companhia;
   - quando (data e horário);
   - onde.

   O que não foi dito aparece como "sem preferência".
3. **Feed vertical em tela cheia:** o "Entendi assim" fica num botão no topo do feed, e o feed traz até 8 experiências abertas no horário pedido, na ordem do ranking do LLM. Cada uma traz:
   - título de experiência, narrativa e "Por que combina";
   - nível de compatibilidade;
   - preço por pessoa e distância;
   - o benefício do Comer Fora e se ele vale naquele horário;
   - a **economia em reais** para a pessoa e para o grupo.

   No fim do feed, "mostrar mais 8".
4. **Compartilhar e convidar (revista na v13):** a pessoa abre o desconto de um lugar, toca em "Compartilhar com alguém" e define o plano (quando, horário, quantas pessoas). O convite leva esse lugar só. O link real vai pela folha de compartilhar do sistema. O amigo abre o link sem login, vê o plano e o lugar e pode seguir para o Comer Fora.
5. **Seguir para o Comer Fora:** uma tela que explica como usar o Comer Fora, com a oferta, as regras, o passo a passo do resgate e o aviso de que os dados são fictícios.
6. **Medir:** eventos anônimos alimentam uma página /metricas com as três métricas da visão.

## Histórias de usuário

**Entrada e pedido**
1. Como Universitária do Delivery, eu quero abrir o link sem instalar nada e sem criar conta, para que eu teste na hora em que o grupo pergunta "onde a gente vai?".
2. Como qualquer pessoa, eu quero descrever em palavras o que estou a fim de viver, para que eu não precise saber de antemão o nome de um restaurante.
3. Como Home Office que Precisa Arejar, eu quero falar a minha vontade no microfone, para que eu resolva o almoço com uma frase enquanto calço o tênis.
4. Como pessoa sem uma ideia formada, eu quero tocar num atalho de momento, para que eu comece sem escrever nada.
5. Como pessoa que testa de um navegador sem reconhecimento de voz, eu quero que o botão de falar simplesmente não apareça, para que eu não toque em algo que não funciona.

**Interpretação**
6. Como qualquer pessoa, eu quero ver o "Entendi assim" com as dimensões que o sistema extraiu, para que eu perceba quando ele entendeu errado.
7. Como qualquer pessoa, eu quero ver o que ficou "sem preferência", para que eu saiba o que posso detalhar num novo pedido.
8. Como Casal da Ocasião Especial, eu quero dizer "sábado à noite" e receber lugares abertos nesse dia e horário, para que eu planeje com antecedência e não receba opções para hoje.
9. Como Home Office, eu quero dizer "agora" ou não dizer nada e ver primeiro o que está aberto neste momento e saber quando abrem os outros, para que eu não ande até um lugar fechado.
10. Como Universitária, eu quero dizer "uns 40 reais cada" e ver esse orçamento entendido por pessoa, para que nada estoure o meu limite.
11. Como Universitária, eu quero dizer "perto da faculdade" e ter as distâncias calculadas a partir de lá, para que o lugar seja viável para a galera.

**Localização**
12. Como qualquer pessoa, eu quero que o sistema use a minha localização, se eu permitir, para que a distância seja real.
13. Como pessoa que negou o GPS ou está fora de Campo Grande, eu quero ver o bairro de cada lugar, para que eu ainda saiba onde ele fica.

**Feed**
14. Como qualquer pessoa, eu quero rolar as experiências uma por tela, em tela cheia, para que descobrir seja leve como no Instagram e no TikTok.
15. Como qualquer pessoa, eu quero que cada experiência tenha um título e uma narrativa, para que eu imagine o programa, e não só o restaurante.
16. Como Universitária, eu quero ver por que cada lugar combina com o que pedi, para que a recomendação não pareça propaganda.
17. Como Caçador de 2 por 1, eu quero que o ranking siga a compatibilidade com a minha vontade, e não o tamanho do desconto, para que não fique igual ao clube.
18. Como qualquer pessoa, eu quero ver o nível de compatibilidade de cada opção, para que eu diferencie a melhor das alternativas.
19. Como Universitária, eu quero ver em reais quanto eu economizo e quanto a mesa economiza, para que eu decida se compensa sair em vez de pedir.
20. Como Home Office, eu quero ver se o benefício vale no horário que pedi, para que eu não descubra a regra só no caixa.
21. Como qualquer pessoa, eu quero ver o preço por pessoa e a distância em cada tela, para que eu saiba se o lugar cabe no meu bolso e no meu tempo.
22. Como pessoa que não se convenceu com as 8 primeiras, eu quero tocar em "mostrar mais 8" no fim do feed, para que eu explore sem refazer o pedido.
24. Como qualquer pessoa, eu quero que, se o sistema falhar, o meu pedido continue escrito e haja um botão de tentar de novo, para que eu não tenha que digitar tudo outra vez.
25. Como qualquer pessoa, eu quero saber em todas as telas que os dados são simulados, para que eu não chegue a um restaurante esperando uma oferta que não existe.

**Convite**
26. Como quem organiza o rolê, eu quero compartilhar o lugar que me animou direto do desconto, para que eu chame o grupo sem ter que montar uma lista antes.
27. Como quem organiza, eu quero definir quando, que horas e quantas pessoas, com valores sugeridos a partir do meu pedido, para que o convite já traga o plano.
28. Como quem organiza, eu quero mandar o convite pela folha de compartilhar do celular, para que ele chegue ao WhatsApp, ao Instagram ou ao Slack, onde o grupo já conversa.
29. Como quem organiza no computador, eu quero abrir o WhatsApp com o texto pronto ou copiar o link, para que eu compartilhe mesmo sem a folha nativa.
30. Como amigo convidado, eu quero ver uma prévia bonita do link no WhatsApp, com título, foto e o aviso de dados simulados, para que eu entenda o convite em segundos.
31. Como amigo convidado, eu quero abrir o link sem login e ver o plano e as opções, para que participar não dê trabalho.
32. Como amigo convidado, eu quero ver uma mensagem clara quando o convite expirou ou não existe, para que eu não fique numa tela quebrada.
33. Como casal, eu quero que o mesmo convite sirva para duas pessoas, para que a gente decida a dois pelo link.

**Seguir para o Comer Fora**
34. Como Escaldada do Caixa, eu quero ver a oferta, as regras e um passo a passo curto do resgate antes de sair de casa, para que eu tenha certeza de que o desconto vai funcionar.
36. Como amigo convidado, eu quero seguir para o Comer Fora direto da página do convite, para que o grupo use o benefício depois de decidir na conversa.

**Medição (dono do produto)**
39. Como dono do produto, eu quero ver a taxa de compartilhamento (sessões que compartilharam um convite ÷ sessões que receberam um feed), para que eu valide a hipótese de que as pessoas mandam o link.
40. Como dono do produto, eu quero ver a conversão do link compartilhado (aberturas de convite por convidados que chegaram ao Comer Fora ÷ aberturas por convidados), para que eu saiba se o link traz gente ao fluxo.
41. Como dono do produto, eu quero ver quantas vezes a explicação do Comer Fora foi aberta, para que eu meça o interesse em seguir para o fluxo real.
42. Como dono do produto, eu quero que as aberturas do convite pelo próprio criador não contem como conversão, para que a métrica não se infle sozinha.

**Operação (desenvolvedor)**
43. Como desenvolvedor, eu quero avaliar cada issue na conversa e no link de desenvolvimento, sem PR, para que o ciclo seja curto.
44. Como desenvolvedor, eu quero que entrar na main publique no link fixo de desenvolvimento, para que haja sempre uma versão estável para mostrar.
45. Como desenvolvedor, eu quero trocar o modelo do LLM por configuração, sem mexer no código, para que eu compare modelos depois.
46. Como desenvolvedor, eu quero que quem abusar do link receba uma mensagem amigável de "muitas buscas, espera um minuto", para que o meu crédito no OpenRouter não acabe numa tarde.
47. Como desenvolvedor, eu quero que a chave do OpenRouter nunca chegue ao navegador, para que ninguém a copie.
48. Como desenvolvedor, eu quero que a interface tenha identidade própria, sem o vermelho do iFood, para que eu avalie o BoraComerFora como produto e não como uma tela do app.

## Decisões de implementação

### Arquitetura

- **Um projeto, um Worker.** A SPA em React + TypeScript (Vite) é servida como assets estáticos de um Cloudflare Worker. O mesmo Worker expõe a API e reescreve o HTML da página de convite para a prévia Open Graph. Plugin oficial da Cloudflare para Vite, deploy com wrangler.
- **Recursos da Cloudflare:**

  | Recurso | Uso |
  |---|---|
  | KV | Convites, com expiração de 30 dias |
  | D1 | Eventos de métrica. Contagem exige agregação atômica, que o KV não garante |
  | Rate Limiting binding | Busca por IP |
  | Secret | Chave do OpenRouter |

- **Contratos da API:**

  | Rota | O que faz |
  |---|---|
  | Recomendar | Recebe o pedido, a localização, a lista de IDs já vistos e o tamanho do grupo. Devolve o "Entendi assim" e até 8 experiências |
  | Criar convite | Recebe os IDs das opções e o plano. Devolve o ID curto |
  | Ler convite | Pelo ID |
  | Registrar evento | Um dos eventos da seção Métricas |
  | Ler métricas | Devolve as três métricas |

  Os tipos de pedido e resposta ficam num só módulo compartilhado entre o Worker e a interface (DRY).

### LLM (P1, P14, P16, P17)

- **Cliente:** SDK oficial do OpenRouter em TypeScript. O modelo vem de uma variável de ambiente, com Claude Haiku 5.5 como padrão; o ID exato no OpenRouter é confirmado na issue 2. A base URL também é configurável, para que os testes apontem para um fake.
- **O que o LLM recebe:**
  - o pedido;
  - a data e a hora atuais no fuso de Campo Grande (America/Campo_Grande);
  - a localização de origem;
  - a lista de bairros de referência;
  - o catálogo com a distância de cada restaurante até a origem;
  - os IDs já vistos.

  O catálogo vai num bloco estável do prompt, para aproveitar o cache do provedor.
- **O que o LLM devolve** (saída estruturada em JSON):
  - o "Entendi assim": comida, experiência, orçamento por pessoa, companhia, tamanho do grupo, quando (data e hora resolvidas, como "sábado 20h") e onde. "Perto da faculdade" vira um dos bairros de referência;
  - para cada uma das até 8 experiências, em ordem: o ID, o título de experiência, a narrativa, o "Por que combina" e o nível de compatibilidade ("Combina muito", "Combina bem", "Alternativa").
- **Fronteira de confiança:** o LLM escolhe e escreve, **o código calcula**. Preço, distância, oferta, validade da oferta no horário e economia em reais vêm sempre do catálogo e de funções determinísticas, nunca do texto do LLM. Assim ele não inventa números.
- **Validação (P16):** a resposta passa por um schema.
  - São descartados os IDs fora do catálogo, os repetidos e os já vistos. Os restaurantes fechados no "quando" interpretado vão para o fim do feed, com quando abrem ("Fechado nesse horário · abre quarta às 18:00").
  - Se a chamada falhar, estourar o tempo limite ou não sobrar nenhuma experiência, a API devolve um erro tipado. A tela mostra "não consegui entender agora", com o pedido preservado e um botão de tentar de novo.
  - Não há um segundo motor de ranking.
- **Mostrar mais 8 (P17):** a mesma rota, com a lista de IDs já vistos. A interface mantém o pedido e o "Entendi assim" e só acrescenta telas ao feed. Quando o catálogo aberto se esgota, a última tela diz que não há mais opções e sugere outro pedido.

### Catálogo (P2, P18, P19)

- **O arquivo:** um JSON versionado com cerca de 25 restaurantes reais de Campo Grande, ampliando os 11 do protótipo. Eles cobrem os pedidos das 4 jornadas: bares baratos para a galera, japonês, almoço executivo perto de casa, lugar romântico que aceita criança, hamburgueria nova.
- **Campos de cada restaurante:**
  - ID estável, nome, bairro, endereço e coordenadas;
  - tipos de comida, ambientes, companhias e refeições;
  - preço médio por pessoa;
  - horário de funcionamento por dia da semana;
  - oferta do Comer Fora: tipo (2 por 1 ou % no salão), valor, dias e horários em que vale, e regras em texto;
  - foto e crédito.
- **Dados simulados:** oferta, preço, horário e narrativas são simulados. Uma faixa fixa em todas as telas avisa: "Dados simulados: ofertas e preços não são reais". O mesmo aviso vai na descrição da prévia Open Graph (P19).
- **Fotos:** uma por restaurante (lugares parecidos podem repetir a mesma foto), com licença livre (Wikimedia Commons ou Unsplash), só comida e ambiente, sem pessoas identificáveis. Convertidas para WebP, servidas pelo Worker, com um arquivo de créditos ao lado. As 9 fotos do protótipo são reaproveitadas.
- **Bairros de referência:** uma lista de bairros e pontos de Campo Grande com coordenadas, como Centro, UFMS, Afonso Pena, Chácara Cachoeira e Rui Barbosa. Ela é a única fonte para o "onde" do LLM e para o bairro mais próximo da origem (DRY).

### Regras de negócio determinísticas

- **Distância:** haversine entre a origem e o restaurante, exibida em metros ou km.
- **Aberto em:** uma função que responde se o restaurante está aberto numa data e hora, levando em conta horários que passam da meia-noite. Na ausência de "quando", vale agora.
- **Oferta vale em:** a mesma ideia, aplicada aos dias e horários da oferta. Se o lugar está aberto mas a oferta não vale naquele horário, a tela mostra "benefício não vale neste horário" e não mostra a economia.
- **Economia em reais (P9):**
  - **2 por 1:** o preço por pessoa vezes o número de pares do grupo (arredondado para baixo), dividido pelo grupo para o valor por pessoa;
  - **% no salão:** o preço por pessoa vezes o percentual, por pessoa e para a mesa.

  O tamanho do grupo vem do "Entendi assim". Se ele não foi informado, o padrão do protótipo vale: 2 para "a dois", 4 sem companhia definida, 1 para "sozinho".
- **Plano do convite:** é pré-preenchido pelo "quando" e pela companhia interpretados, como no protótipo. Almoço vira 12h e jantar vira 19h30 quando não há horário.

### Interface e identidade (P12)

- **Paleta "Baralho":** fundo branco #FFFFFF, superfície #F4F4F5, texto #0B0B0C, texto suave #52525B e ação em âmbar #FFB200, sempre com texto escuro por cima. Texto branco só sobre foto com degradê. A tipografia é Space Grotesk.
- **Entrada:** o título e o campo "Sua vontade" ficam no topo. Embaixo, os 4 momentos são um baralho de cartas com foto (Motion). Tocar na carta escolhe o momento e preenche o campo. Arrastar para o lado, ou usar as setas do teclado, mostra outra carta. Na primeira carta, uma mexidinha lateral sinaliza que dá para arrastar, e ela não aparece com `prefers-reduced-motion`.
- **Tokens:** as cores, os espaçamentos e os raios vivem como variáveis CSS num único lugar, e os componentes só usam os tokens. Sem biblioteca de componentes. O contraste mínimo é AA.
- **O que fica de fora:** o vermelho do iFood. A marca iFood só aparece onde o produto leva ao iFood.
- **Formato:** mobile-first. A entrada tem o campo com lápis e "Toque aqui e escreva…", o exemplo fora do campo e os 4 momentos numa grade 2×2, sem arrastar (v13, depois do teste com usuário). No computador (a partir de 900 px), layout de revista: título grande e os 4 momentos lado a lado; o feed mostra a foto à esquerda e o texto à direita, com a posição (01 / 05).
- **Feed:** rolagem vertical com encaixe (CSS scroll-snap) e foto em tela cheia com degradê. As informações ficam embaixo à esquerda. O cupom "Desconto Comer Fora · no restaurante" traz dentro dele o botão "Usar no restaurante →" (v13): no teste com usuário, "Garantir no iFood" soou como pedir delivery.
- **Telas, por rota:**
  - Entrada;
  - Feed;
  - Convite aberto, por ID (`/c/:id`);
  - Métricas (`/metricas`).

  O link do convite e /metricas têm rota própria. O "Entendi assim" e o Comer Fora abrem em gaveta (`<dialog>`, fecha com Esc ou tocando fora), por cima do feed.
- **"Entendi assim":** um botão flutuante no canto superior direito do feed, com quantas dimensões foram entendidas, abre a gaveta com as dimensões e o "sem preferência".
- **Voz (P11):** Web Speech API em pt-BR. Quando a fala termina, o texto vai para o campo e a busca roda sozinha. Sem suporte, o botão não aparece.
- **Localização (P7, revista na v5):** o GPS é pedido ao tocar em buscar, e não ao abrir a página. Se a pessoa negar, se der erro ou se a posição estiver a mais de 30 km do centro de Campo Grande, a busca segue sem origem: o feed mostra o bairro de cada lugar e nenhuma distância. Se o pedido citar um lugar ("perto da faculdade"), o "onde" do LLM vale mais que o GPS e as distâncias são medidas de lá.
- **Compartilhar (P4):** a folha nativa de compartilhar quando existir. Caso contrário, um botão wa.me com o texto pronto e um botão "copiar link".
- **Prévia Open Graph:** ao servir a página de um convite, o Worker injeta título, descrição (plano e aviso de dados simulados) e a foto da primeira opção no HTML, sem renderizar o React no servidor.
- **Capa do convite:** um mosaico com as fotos das opções, um painel branco com o plano e os lugares, e o botão "Ver a opção" (ou "Ver as N opções"), que rola até a primeira.
- **Seguir para o Comer Fora (P6, revista na v7 e na v13):** o botão "Usar no restaurante →" abre uma gaveta com o restaurante, o botão "Compartilhar com alguém" (no feed), a oferta, as regras, a validade no horário e um passo a passo do resgate em 3 itens, tirado do blog de parceiros do iFood. No topo, um aviso diz que a oferta, as regras e os preços são fictícios. Não há botão que abra o iFood.

### Convite (P3)

- **Regras (revista na v13):** no app, o convite leva um lugar só, o que a pessoa compartilhou da gaveta do Comer Fora; não há mais curtir nem lista de separados. A API ainda aceita de 1 a 3 opções. O plano tem data, horário e número de pessoas. O ID é curto e aleatório.
- **Armazenamento:** o convite é salvo no KV com expiração de 30 dias e guarda os IDs dos restaurantes e os textos que o LLM gerou para eles. Assim o convidado vê exatamente o que o criador viu, sem chamar o LLM de novo.
- **Convite expirado ou inexistente:** a tela diz isso e oferece "contar a minha vontade".
- **Sem votação:** a decisão acontece na conversa do grupo (visão v3 e jornada da Universitária).

### Métricas (P5)

- **Eventos anônimos:**

  | Evento | Quando acontece |
  |---|---|
  | `feed_exibido` | A pessoa recebe um feed |
  | `convite_compartilhado` | Ela compartilha um convite |
  | `convite_aberto` | Alguém abre um convite |
  | `comer_fora_clicado` | Alguém abre a explicação do Comer Fora |

  Cada evento leva o ID anônimo de sessão, gerado no navegador por aba (sessionStorage) e sem cookie, e o ID do convite quando houver. Não há IP, texto do pedido nem dado pessoal.
- **Separar o criador do convidado:** o navegador lembra os IDs dos convites que ele mesmo criou. A abertura feita pelo criador vai marcada e não entra na conversão.
- **Fórmulas:**
  - **Taxa de compartilhamento:** sessões com `convite_compartilhado` ÷ sessões com `feed_exibido`;
  - **Conversão do link compartilhado:** sessões de convidados com `convite_aberto` seguido de `comer_fora_clicado` ÷ sessões de convidados com `convite_aberto`;
  - **Aberturas do Comer Fora:** total, separando as que vieram do feed das que vieram do convite.
- **A página /metricas:** mostra os três números e os totais por trás deles. É pública como o resto, porque só tem contagens.
- **Limite:** os testes do autor no link de desenvolvimento entram na contagem. Isso é aceito nesta versão.

### Segurança e custo (P15)

- **Rate limit:** só na rota de recomendar, com 10 buscas por minuto por IP. Ao estourar, a API responde 429 e a tela diz "muitas buscas seguidas, tenta de novo em um minuto".
- **Chave do OpenRouter:** é um secret do Worker e nunca sai do servidor. O teto de gasto é definido na própria chave do OpenRouter.
- **Validação de entrada:** o tamanho do pedido é limitado (280 caracteres, com aviso quando faltam 40), os IDs dos convites são conferidos contra o catálogo e o plano é validado na fronteira da API.

### Repositório e CI (P20, P21, P22)

- **GitHub:** repositório privado no GitHub, com o histórico atual (documentos e diário juntos).
- **Sem PR por issue** (v3): cada issue é commitada direto na main e avaliada na conversa e no link de desenvolvimento.
- **Testes:** rodam localmente antes de cada commit e, de novo, no GitHub Actions a cada push na main (lint, typecheck, API e E2E). O Actions não bloqueia o deploy: um teste quebrado aparece como falha no commit, já publicado.
- **Deploy no Workers Builds** (P22 revista): o repositório está ligado ao Worker `bora-comer-fora-ifood` pelo painel da Cloudflare, com diretório raiz `src`.
  - **Na main:** publica no link fixo de desenvolvimento (`bora-comer-fora-ifood.<conta>.workers.dev`).
- **Segredos:** nenhum no GitHub. A chave do OpenRouter fica como secret do Worker, configurada uma vez pelo painel ou com wrangler.
- **Passos manuais do autor:** ajustar o diretório raiz no Workers Builds, criar a chave do OpenRouter com teto e autorizar o `gh`. Eles entram como checklist na issue 1.
- **Issues:** cada issue abaixo vira uma issue no GitHub, criada com `gh` depois da aprovação desta spec, e é entregue por commit direto na main.

### Plano de implementação: issues verticais

Cada issue termina com uma versão publicada para testar no link de desenvolvimento. Cada uma tem seus testes de API e um E2E do caminho feliz.

#### Issue 1. Esqueleto no ar
- **Objetivo:** o link de desenvolvimento abre a tela de entrada com a identidade "Noite na cidade", e o push na main publica sozinho.
- **Inclui:**
  - o repositório privado no GitHub;
  - o projeto Vite + React + TS servido pelo Worker;
  - os tokens de design;
  - a tela de entrada (campo, os 4 atalhos e o botão "Bora!", ainda sem buscar);
  - a faixa de dados simulados;
  - uma rota de saúde na API;
  - o workflow do Actions com lint, typecheck e testes, e o Workers Builds com deploy na main;
  - a infraestrutura de testes (pool de Workers no Vitest e Playwright);
  - o checklist dos passos manuais.
- **Aceite:**
  - o push na main publica sozinho, e `bora-comer-fora-ifood.<conta>.workers.dev` abre a entrada no celular;
  - não há vermelho do iFood.

#### Issue 2. Do pedido ao feed
- **Objetivo:** escrever uma vontade (ou tocar num atalho) e receber o "Entendi assim" e um feed de até 8 experiências geradas pelo LLM.
- **Inclui:**
  - o catálogo com cerca de 25 restaurantes e fotos;
  - os bairros de referência;
  - a rota de recomendar com o cliente do OpenRouter configurável;
  - o schema e a validação (descarta IDs inválidos e repetidos);
  - o erro tipado com "tentar de novo" e o pedido preservado;
  - o rate limit;
  - a tela "Entendi assim";
  - o feed vertical com encaixe: foto, título, narrativa, "Por que combina", compatibilidade, preço por pessoa e oferta (ainda sem economia nem validade no horário).
- **Origem fixa:** o Centro de Campo Grande, até a issue 3.
- **Aceite:**
  - o pedido da Universitária ("lugar barato pra comer com a galera, uns 40 reais cada") traz bares e lanchonetes até R$ 40 nas primeiras telas;
  - "Matar uma vontade" traz hamburgueria;
  - um ID inventado pelo fake não aparece;
  - com o fake falhando, aparece "tentar de novo" com o texto preservado;
  - a 11ª busca no mesmo minuto mostra a mensagem de limite.

#### Issue 3. Onde estou
- **Objetivo:** distâncias reais a partir da pessoa.
- **Inclui:**
  - o GPS no momento da busca;
  - sem GPS (negação, erro ou posição fora de Campo Grande), o feed mostra só o bairro de cada lugar;
  - o "onde" interpretado ("perto da faculdade" vira UFMS) com prioridade sobre o GPS;
  - a distância por haversine em cada tela.
- **Aceite:**
  - testando de fora de Campo Grande, o feed aparece com o bairro de cada lugar e sem distância;
  - "perto da faculdade" mostra no "Entendi assim" o onde = UFMS e distâncias medidas de lá.

#### Issue 4. Quando e quanto
- **Objetivo:** recomendar só o que está aberto no momento pedido e mostrar a economia em reais.
- **Inclui:**
  - o horário de funcionamento e a validade da oferta no catálogo;
  - o "quando" resolvido pelo LLM ("agora", "hoje à noite", "sábado 20h");
  - os fechados no fim do feed, com quando abrem;
  - "benefício não vale neste horário";
  - a economia por pessoa e para o grupo, por tipo de oferta, com o tamanho do grupo interpretado.
- **Aceite:**
  - o pedido do Casal ("sábado, lugar bonito e tranquilo, que aceite criança") mostra no "Entendi assim" o sábado à noite e primeiro os lugares abertos no sábado;
  - um lugar fechado no horário aparece depois dos abertos, avisando quando abre;
  - num 2 por 1 com grupo de 4, a economia da mesa é igual a 2 vezes o preço por pessoa;
  - fora do horário da oferta, a economia não aparece.

#### Issue 5. Falar a vontade
- **Objetivo:** pedir por voz.
- **Inclui:** o botão de microfone com Web Speech API em pt-BR, o estado "ouvindo", a transcrição no campo, a busca automática ao terminar e o botão escondido sem suporte.
- **Aceite:**
  - no Chrome do celular ou no Safari do iPhone, falar o pedido do Home Office leva ao feed;
  - num navegador sem suporte, o botão não aparece.
- **Teste:** é manual, porque o E2E não simula microfone.

#### Issue 6. Mostrar mais 8
- **Objetivo:** explorar além das 8 primeiras sem refazer o pedido.
- **Inclui:** a última tela do feed com "mostrar mais 8", a chamada com os IDs já vistos, o descarte de repetidos e a tela "acabaram as opções" quando o catálogo aberto se esgota.
- **Aceite:**
  - tocar em "mostrar mais" acrescenta experiências novas, sem repetir nenhuma e sem voltar ao topo do feed;
  - num pedido restrito, aparece a tela de fim.

#### Issue 7. Compartilhar e convidar (revista na v13)
- **Objetivo:** montar um convite real e mandá-lo para alguém que o abre sem login.
- **Inclui:**
  - o botão "Compartilhar com alguém" na gaveta do Comer Fora, que abre o plano com aquele lugar (v13);
  - a tela do plano, pré-preenchida;
  - a rota de criar e ler convite no KV, com 30 dias;
  - a folha de compartilhar, com wa.me e "copiar link" como alternativa;
  - a página do convite com a capa (plano e mosaico) e as opções em feed;
  - a prévia Open Graph com o aviso;
  - a tela de convite expirado ou inexistente.
- **Aceite:**
  - o autor compartilha um lugar e manda o link para o próprio WhatsApp;
  - a prévia mostra o título, a foto e o aviso;
  - o link abre em outro aparelho, sem login, com as mesmas opções e textos;
  - um ID inexistente mostra a tela de convite não encontrado.

#### Issue 8. Seguir para o Comer Fora (revista na v7)
- **Objetivo:** explicar como usar o Comer Fora, deixando claro que os dados são fictícios.
- **Inclui:**
  - o botão "Comer Fora" em cada tela do feed e em cada opção do convite;
  - a tela com o aviso de dados fictícios, o restaurante, a oferta, as regras, a validade no horário e o passo a passo do resgate em 3 itens.
- **Aceite:**
  - do feed e do convite, a tela mostra o restaurante certo;
  - o aviso de dados fictícios aparece no topo da tela;
  - a marca iFood só aparece aqui e nas menções ao benefício.

#### Issue 9. Lembrar sem login (fora do MVP na v7)
Saiu do MVP. Fica registrada em "Fora de escopo".

#### Issue 10. Métricas
- **Objetivo:** observar as três métricas da visão.
- **Inclui:**
  - o ID anônimo de sessão;
  - a rota de eventos gravando no D1;
  - os quatro eventos disparados nos pontos certos;
  - a marcação de abertura pelo criador;
  - a rota e a página /metricas com as três métricas e os totais.
- **Aceite:**
  - depois de uma busca, compartilhar, abrir o convite em outro aparelho e tocar em "Comer Fora", /metricas mostra a taxa de compartilhamento em 100%, a conversão em 100% e 1 abertura vinda do convite;
  - abrir o próprio convite no mesmo navegador não muda a conversão.

**Ordem e dependências:**
- 1 → 2 → (3, 4, 5, 6, em qualquer ordem) → 7 → 8 → 10. A 9 saiu do MVP.
- A issue 10 depende da 7 e da 8, porque mede o compartilhamento e o clique.

## Decisões de teste

- **O que é um bom teste aqui:** observa só o comportamento externo, ou seja, a resposta HTTP da API ou o que aparece na tela. Nunca funções internas, estado do React ou a forma do prompt.
- **Fake do OpenRouter:** o LLM é não determinístico, então os testes apontam a base URL do OpenRouter para um fake.
  - **Respostas normais:** o fake devolve respostas gravadas, uma por cenário, a partir dos pedidos das 4 jornadas (Universitária, Caçador, Casal e Home Office).
  - **Respostas defeituosas:** também tem cenários com ID inventado, restaurante fechado, JSON inválido, erro 500 e timeout.
  - **Sem rede:** nenhum teste chama o OpenRouter de verdade.
- **Seam principal: a API HTTP do Worker.** Usa o Vitest com o pool de Workers da Cloudflare, que roda o Worker com KV, D1 e rate limit locais. Cobre:
  - **recomendar:** schema; descarte de IDs inválidos, repetidos, já vistos e fechados; erro tipado; 429 do rate limit; limite de tamanho do pedido;
  - **valores calculados:** economia em reais nos dois tipos de oferta e nos tamanhos de grupo de borda (1, 2, 3 e 4 pessoas); "benefício não vale neste horário"; abertura em horários que passam da meia-noite; distância;
  - **convite:** criação, leitura, expiração, ID inexistente, opções fora do catálogo e nenhuma ou mais de 3 opções;
  - **prévia Open Graph:** as metatags no HTML da página de convite;
  - **métricas:** as fórmulas com eventos de criador e de convidado.
- **E2E fino (Playwright):** um teste por issue, com o caminho feliz. Roda contra o Worker local com o fake e em largura de celular. A voz (issue 5) e o GPS real ficam no roteiro manual. O GPS é simulado no Playwright pela permissão de geolocalização.
- **Smoke manual com o LLM real:** a cada entrega que mexe na recomendação, no link de desenvolvimento, rodam-se os pedidos das 4 jornadas e confere o "Entendi assim" e o feed. Esse é o único lugar onde a qualidade do LLM é avaliada.
- **CI:** o lint, o typecheck, a API e o E2E rodam localmente antes de cada commit e no Actions a cada push na main. Não há PR nem bloqueio de deploy (v3).
- **Precedentes:** quando a spec foi escrita, não havia testes automatizados no repositório. O roteiro manual da spec do protótipo serve de base para os cenários de E2E.

## Fora de escopo

- **Votação no link:** é da segunda etapa (visão v3 e jornadas).
- **Selo por indicação, check-in e cartela:** não fazem parte da visão v4.
- **Estimativa do custo total da saída** (10%, estacionamento, orçamento "com tudo") e **correção do "Entendi assim" com um toque**: o P9 deixou as duas de fora.
- **Outras oportunidades das jornadas:** "já conheço", tags práticas, "com criança" como restrição e tempo a pé no topo, que o P10 deixou de fora. O LLM ainda pode usar "com criança" na interpretação e no ranking, mas não há tag nem filtro dedicado.
- **Mapas:** mapa embutido, mapa ilustrativo e rota a pé (o Comer Fora já tem o mapa no iFood).
- **Voz no servidor:** transcrição por Whisper.
- **Dados e integrações reais:** integração com o iFood (restaurantes, ofertas, deep link para o Comer Fora), Google Places e reserva de mesa.
- **Contas:** login, conta e sincronização entre aparelhos.
- **Lembrar sem login** (issue 9, fora do MVP na v7): curtidas e último pedido salvos no navegador, "continuar de onde parei" e "limpar meus dados".
- **Comunicação proativa:** lembretes, notificações e avisos de benefício novo.
- **Separar as métricas por ambiente:** os testes do autor e o uso real contam juntos.
- **Domínio próprio:** o link fica no `workers.dev`.
- **Polimento para a banca.**

## Notas adicionais

- **Restaurantes reais com dados simulados (P19):** o aviso aparece nas telas e na prévia do link, mas uma captura de tela pode circular sem ele. Antes de divulgar o link fora do círculo de teste, vale rever esta decisão.
- **Mudança de decisão anterior:** em 26/11 a decisão foi manter o repositório sem GitHub. O P20 muda isso: o repositório vai para o GitHub, privado, com o diário e o PDF do case.
- **"O LLM faz tudo" com limite:** pela P1, o LLM interpreta, ranqueia e escreve. Esta spec acrescenta que os números (preço, distância, oferta, economia) e o filtro de aberto ou fechado são do código. Isso atende o P16, que põe os restaurantes fechados no fim e avisa quando abrem, e evita números inventados na tela.
- **Qualidade do ranking:** não há teste automatizado da qualidade do LLM. O smoke manual com as 4 jornadas é o controle. Se o ranking decepcionar, trocar o modelo pela configuração (P14) é o primeiro passo.
- **Público:** o recorte de 18 a 24 anos segue em aberto na visão, como registrado nas specs anteriores. O catálogo cobre também o Casal e o Home Office, que estão fora dessa faixa, porque as jornadas os incluem.
- **Custo:** cada busca é uma chamada ao LLM com o catálogo no prompt, com cache. O teto no OpenRouter é a proteção final.

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Spec gerada a partir do grilling (P1 a P22 e o seam), com o plano em 10 issues verticais |
| 2 | 28/11/2026 | Fernando + Claude | P22 revista: o deploy passa do GitHub Actions para o Workers Builds, ligado pelo Fernando no painel da Cloudflare. O Actions só testa, e o check `verificar` vira obrigatório para o merge |
| 3 | 28/11/2026 | Fernando + Claude | Sem PR por issue: cada issue vai direto para a main e o Fernando avalia na conversa. Saem o preview por PR e a proteção da main |
| 4 | 28/11/2026 | Fernando + Claude | P12 revista: sai "Noite na cidade" e entra a identidade "Baralho", escolhida entre 5 variantes de protótipo (branch `prototipo/identidade-visual`) |
| 5 | 28/11/2026 | Fernando + Claude | P7 revista: sai o seletor de bairro. Sem GPS, o feed mostra o bairro de cada lugar, sem distância |
| 6 | 28/11/2026 | Fernando + Claude | P8 revista: sai o "Como chegar", redundante com o mapa do Comer Fora no iFood |
| 7 | 28/11/2026 | Fernando + Claude | P6 revista: a issue 8 vira só uma tela que explica o Comer Fora, com aviso de dados fictícios e sem botão para o iFood. P10 revista: a issue 9 (lembrar sem login) sai do MVP. A métrica de cliques passa a contar aberturas dessa tela |
| 8 | 28/11/2026 | Fernando + Claude | O convite libera com 1 curtida (antes, 2). Métricas: a tabela de eventos do D1 é criada pelo próprio Worker na primeira gravação, porque o Workers Builds não roda migrations |
| 9 | 28/11/2026 | Fernando + Claude | Alinhada ao que foi entregue: "Entendi assim" em gaveta, e não como primeira tela; layout de revista no computador (900 px); Comer Fora em gaveta, sem rota própria; curtir na linha de ações; capa do convite com mosaico; fotos podem se repetir entre lugares; issue 3 sem "como chegar" |
| 10 | 30/11/2026 | Fernando + Claude | Sem rótulos de confiança e sem menções ao autor no texto |
| 11 | 30/11/2026 | Fernando + Claude | Sem metadados no topo (data, status, base); o histórico de versão cobre isso |
| 12 | 30/11/2026 | Fernando + Claude | Fechados não são mais descartados: vão para o fim do feed, com quando abrem (P16). No segundo teste com usuário, sobá, massas e vinhos numa segunda vieram vazios. O catálogo passa a 29 restaurantes, com 2 de vinho, 2 de massas e 1 sobaria |
| 13 | 30/11/2026 | Fernando + Claude | Ajustes do segundo teste com usuário: o convite leva um lugar só, compartilhado da gaveta do Comer Fora, sem curtir nem lista de separados (issue 7); o botão "Usar no restaurante →" fica dentro do cupom; a entrada mostra os momentos em grade, sem baralho |

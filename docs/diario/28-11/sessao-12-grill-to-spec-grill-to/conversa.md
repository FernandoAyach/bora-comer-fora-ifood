# sessao-12-grill-to-spec-grill-to

## 16:38

**Usuário:**

<command-message>grill-to-spec</command-message>
<command-name>/grill-to-spec</command-name>
<command-args>@docs/descoberta/visao-produto-boracomerfora.md Vamos fazer uma versão funcional deste produto. Utilize as jornadas, as proto-personas e a visão para embasar a implementação. Seu trabalho é chegar num plano de implementação, divido em issues verticais, ou seja, que resultem em um incremento completo do sistema, testável por mim.

O sistema deve ser feito em React. Utilize os princípios de clean code e DRY. Quero fazer o deploy na Cloudflare em um link de desenvolvimento.

A interface não pode ser que nem a do iFood, vamos criar uma paleta nova e um design mais original.</command-args>

**Claude:**

Vou primeiro ler a documentação do repositório para não perguntar o que ela já responde.

Li a visão, as 4 jornadas, as proto-personas, a decisão, a spec do protótipo e o próprio protótipo. Agora começo as perguntas, uma por vez.

Fronteira vazia. Este é o **Contexto** até aqui:

| # | Pergunta | Resposta |
|---|---|---|
| P1 | Como interpretar a vontade | **O LLM faz tudo**: interpreta, ranqueia e explica |
| P2 | Catálogo | Curadoria em JSON no repo, com cerca de 25 restaurantes de Campo Grande. Só valem IDs que existem no catálogo |
| P3 | Link do convite | Link real salvo em KV, sem votação. Abre sem login e mostra o plano e as opções |
| P4 | Compartilhar | Web Share API, com wa.me e "copiar link" como alternativa. Prévia Open Graph |
| P5 | Métricas | Contadores próprios e anônimos, com uma página /metricas mostrando os 3 números da visão |
| P6 | Seguir para o Comer Fora | Tela com a oferta, as regras e o passo a passo do resgate, e um botão que abre o iFood (o clique é contado) |
| P7 | Localização | GPS. Se não der, a pessoa escolhe um bairro de Campo Grande |
| P8 | Mapa | Botão "Como chegar" que abre a rota a pé no app de mapas |
| P9 | Jornadas (1) | Economia em reais. Funcionamento e datas ("agora", "sábado"), com a validade da oferta no horário |
| P10 | Jornadas (2) | Curtidas e último pedido salvos no navegador, sem login |
| P11 | Voz | Web Speech API em pt-BR. Sem suporte, o botão some |
| P12 | Paleta | "Noite na cidade": grafite #141318, limão #C6F432, lilás #B49CFF, off-white #F4F1EA, fonte Bricolage Grotesque |
| P13 | Stack | Vite + React + TS servidos por um Cloudflare Worker, que também faz a API |
| P14 | Modelo | **Configurável**, via cliente da API do OpenRouter |
| P15 | Proteção | Rate limit por IP no Worker e teto de gasto na chave do OpenRouter |
| P16 | Falha do LLM | Validação por schema. Descarta IDs inválidos e lugares fechados. Se não sobrar nada, aparece "tentar de novo" com o pedido preservado |
| P17 | Tamanho do feed | Até 8 por vez, com "mostrar mais 8" no fim |
| P18 | Fotos | Mais fotos com licença livre, uma por restaurante, em WebP, com créditos |
| P19 | Nomes | Restaurantes reais, com aviso fixo de "dados simulados" nas telas e na prévia do link |
| P20 | Deploy | GitHub com CI |
| P21 | Issues | Detalhadas na spec e criadas no GitHub com `gh` depois da aprovação |
| P22 | CI | GitHub Actions em repo privado: preview por PR e deploy no link fixo quando entra na main |

**Padrões que vou adotar sem perguntar** (pode vetar qualquer um):
- Modelo padrão: `anthropic/claude-haiku-5.5` no OpenRouter.
- O convite expira em 30 dias.
- O código fica em `src/`.
- Um carregamento por busca, sem streaming.
- O selo por indicação e a votação ficam fora, como na visão v4.
- Mantenho os 4 atalhos de momento do protótipo.

Fase 2. Antes de escrever, preciso confirmar onde ficam os pontos de teste. Ainda não há nenhum teste no repositório.

Seams confirmados. Agora escrevo a spec.

---

## 16:53

**Usuário:**

pode implementar a issue 1, o gh pode usar. Já criei o repo remoto e linkei aqui. Vou criar a chave no open router e o token da cloudflare. Crie um .env.example com as variaveis que precisa

**Claude:**

Remote em sincronia. Vou criar a branch e montar o projeto. Primeiro confiro as versões atuais dos pacotes.

Estou lendo a API do plugin de testes da Cloudflare, que mudou de nome. Agora pego os textos dos atalhos no protótipo para reaproveitar.

Agora escrevo o projeto em `src/`.

Instalo as dependências.

Typecheck, lint e testes de API passando. Agora o E2E.

Vou tirar uma captura da tela para conferir o visual.

A tela ficou como planejado. Agora escrevo o workflow do CI.

Antes de abrir o PR, crio as 10 issues no GitHub a partir da spec (decisão P21).

As issues ficaram com os mesmos números da spec. Agora faço o commit, o push e abro o PR.

O job de verificação passou no CI. O de publicação falhou por um erro meu: ao declarar `permissions` no job, tirei dele a leitura do repositório privado. Corrijo agora.

Esse ainda é o run antigo, pelos horários. Vou pegar o run novo.

Implementei a issue 1, e ela está no PR #11: https://github.com/FernandoAyach/bora-comer-fora-ifood/pull/11

No CI, o job `verificar` passa: lint, typecheck, os testes da API e o E2E no celular. O job `publicar` ainda falha porque os secrets da Cloudflare não existem no repositório. A falha no primeiro run foi outra: um erro meu de permissão no workflow, já corrigido.

**O que entrou:**
- O projeto em `src/`: React + TypeScript servido por um Worker da Cloudflare, com a rota `/api/saude`.
- A tela de entrada na paleta "Noite na cidade", com o campo da vontade, o botão "Bora!" (ainda sem buscar) e os 4 momentos. Também tem a faixa "Dados simulados" no topo. Conferi numa captura em tamanho de celular.
- O CI: em todo PR, roda os testes e publica um preview, com o link comentado no próprio PR. Quando entra na main, publica no link fixo de desenvolvimento.
- O `src/.env.example`, com as variáveis:
  - `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID`, para o deploy;
  - `OPENROUTER_API_KEY` e `OPENROUTER_MODEL`, que só serão usadas a partir da issue 2.
- Criei as 10 issues no GitHub (#1 a #10), com os mesmos números da spec, e incluí a spec neste PR.

**O que falta você fazer** (também está como checklist na issue #1):
1. Criar o token da Cloudflare pelo modelo "Edit Cloudflare Workers" e ativar o subdomínio `workers.dev` da conta.
2. Cadastrar `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID` nos secrets de Actions do repositório.
3. Fazer um primeiro deploy pela sua máquina, porque o preview de PR só funciona depois que o Worker existe. Em `src/`, rode `cp .env.example .env`, preencha os valores e rode `npm run deploy`.
4. Rodar de novo o job `publicar` do PR. O link do preview aparece num comentário.

**Rodar na sua máquina:** em `src/`, `npm ci && npm run dev`.

A pasta `diario/` que apareceu na raiz não foi para o commit. Ela parece vir do hook do diário, que ainda grava no caminho antigo, de antes da reorganização para `docs/`.

---

## 17:07

**Usuário:**

eu linkei via cloudflare o repo, isso ja cria a conexão?

**Claude:**

Agora atualizo o `.env.example` e a spec (a P22 mudou).

Atualizo o checklist da issue #1, faço o commit e o push.

---

## 17:11

**Usuário:**

não precisa abrir um PR quando foi subir as issues, vou controlar por aqui se ta bom ou não.

**Claude:**

Combinado: sem PR por issue. Eu faço o commit direto na `main`, e você avalia aqui na conversa. Vou levar a issue 1 para a `main` e fechar o PR #11.

O build da Cloudflare passou na `main`. Vou buscar o link publicado.

---

## 17:13

**Usuário:**

usa o husky como pre commit para barrar o commit se não der certo linting nem testes

**Claude:**

Agora instalo o hook e confiro se ele barra um commit com erro de lint.

O hook barrou o commit com erro de lint. Apareceu um `package-lock.json` solto na raiz do repositório; vou ver o que é antes de mexer.

Esse arquivo vazio foi criado agora pelo meu comando. Apago e faço o commit, que já passa pelo hook.

O pre-commit com husky está configurado, testado e já na `main`. Agora um commit só passa se lint, typecheck, testes de API e E2E passarem.

- **Como funciona:** o hook roda o script `npm run check`, em `src/`, que executa os quatro em sequência e para no primeiro erro. O mesmo script serve para rodar tudo à mão.
- **Teste:** tentei commitar um arquivo com erro de lint, e o hook barrou com `husky - pre-commit script failed`. Depois commitei a própria configuração do husky, que passou pelo hook com todos os testes verdes.
- **Instalação:** o hook se instala sozinho no `npm ci` ou `npm install` em `src/`. Como o `package.json` fica em `src/` e o `.git` na raiz, o husky aponta para `src/.husky`.
- **Tempo:** cada commit leva uns 20 segundos a mais, a maior parte no E2E.

Também incluí o typecheck, que você não pediu, porque é rápido e pega erro que o lint não pega. Se preferir só lint e testes, eu tiro.

---


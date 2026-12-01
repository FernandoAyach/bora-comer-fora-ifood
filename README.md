<p align="center"><img src="src/public/marca/logo.webp" alt="BoraComerFora" width="320"></p>

Este repositório reúne a solução do [Case AI Builder do iFood Comer Fora](Case_AI_Builder_-_iFood_Comer_Fora_%285%29.pdf) e todo o caminho até ela: pesquisa, survey, decisões, specs, prompts, código e o diário de bordo com as conversas com a IA.

O desafio pede uma solução que alavanque o Comer Fora (meta fictícia do briefing: ir de 2,5 para 5 milhões de usuários ativos até 2028) e um slide de processo com **prompts, APIs e riscos**. Este README é o mapa para os dois.

---

## 1. A solução

**Link:** `https://bora-comer-fora-ifood.ferayach.workers.dev/` · Métricas ao vivo: `https://bora-comer-fora-ifood.ferayach.workers.dev/metricas`

<p align="center">
  <img src="docs/imagens/app-inicio.jpeg" alt="Tela inicial: a pessoa escreve ou fala a vontade, ou escolhe um momento" width="260">
  &nbsp;&nbsp;
  <img src="docs/imagens/app-feed.jpeg" alt="Feed: experiência com o porquê de combinar e a economia em reais do Comer Fora" width="260">
</p>

> **BoraComerFora: você diz o que está a fim de viver. A gente encontra onde.**

Uma página aberta, sem login, para jovens que querem sair mas não sabem para onde ir, e que nem sabem que o Comer Fora existe.

1. A pessoa escreve ou fala o que quer viver ("sair com a galera, gastar até R$ 50, lugar descontraído").
2. O LLM interpreta o pedido e mostra o que entendeu ("Resumo do pedido": comida, orçamento, companhia, quando e onde).
3. Aparece um feed de até 8 experiências em restaurantes reais de Campo Grande, cada uma com o motivo de combinar e a **economia em reais** do benefício do Comer Fora. Dá para pedir mais 8.
4. A pessoa escolhe de 1 a 3 lugares, monta o convite e manda no WhatsApp.
5. O amigo abre o link sem instalar nada, vê o plano e a explicação de como usar o Comer Fora.

**Diferencial:** o foco é a experiência de sair para comer, não o desconto. O app do iFood e os clubes de desconto partem da oferta; o BoraComerFora parte do que a pessoa quer viver, ranqueia pela vontade dela, nunca pelo tamanho do desconto, e mostra o benefício do Comer Fora como bônus da escolha.

**O que é simulado:** as ofertas, os preços e os horários. Os restaurantes são reais, e um aviso aparece em todas as telas e na prévia do link. Não há integração com o iFood, então o produto explica o Comer Fora em vez de levar ao app.

**Para quem e como medir:** [visão de produto](docs/descoberta/visao-produto-boracomerfora.md), [visão de negócio](docs/pesquisa/visao-de-negocio/visao-de-negocio.md), [decisão do teste](docs/decisoes/decisao-teste-boracomerfora.md) e [resultado do teste](docs/pesquisa/resultado-do-teste.md).

**Resultado do teste (30/11, 45 sessões):** 89% acharam um lugar que combinava e 24% abriram o Comer Fora, ambos na meta. Decisão: escalar a experiência. O convite foi medido, mas ficou fora da análise porque as ofertas são fictícias.

| Métrica | O que mede | Meta | Piso |
|---|---|---|---|
| M1. Compartilhamento | Sessões que compartilharam ÷ sessões que viram o feed | ≥ 15% | < 4% |
| M2. Conversão do link | Amigos que abriram a explicação do Comer Fora ÷ amigos que abriram o convite | ≥ 15% | < 5% |
| M3. Aberturas do Comer Fora | Aberturas da explicação, do feed e do convite | ≥ 20% das sessões com feed | < 5% |
| K. Amigos por convite | Amigos que abrem cada convite | ≥ 2 | < 1 |

**Tese:** o BoraComerFora responde por cerca de 10% do crescimento do Comer Fora entre os jovens, e a alavanca maior é o iFood divulgar o link. Os resultados do teste e a projeção estão na [visão de negócio](docs/pesquisa/visao-de-negocio/visao-de-negocio.md).

---

## 2. Pesquisa e causa raiz

### O que foi pesquisado

| Pesquisa | O que trouxe | Onde |
|---|---|---|
| Fontes públicas | Post do iFood para parceiros (26/11), estudo do iFood sobre prazer x conveniência, artigo da SciELO sobre uso de apps de delivery, Reclame Aqui e o concorrente local CG em Dobro | [fontes/](docs/pesquisa/fontes/) |
| Uso do app | O Comer Fora fica escondido em "Ver mais" | [relatório](docs/pesquisa/relatorio-pesquisa.md#21-o-produto) |
| Conversas em Campo Grande | 3 pessoas (o autor, uma dona de restaurante e um configurador de iFood) não conheciam o Comer Fora | [relatório](docs/pesquisa/relatorio-pesquisa.md#22-o-que-as-fontes-mostram) |
| **Survey quantitativo** | 143 respostas (133 usuários do iFood), com critérios de refutação definidos antes | [decisão](docs/decisoes/decisao-survey.md) · [análise](docs/pesquisa/survey/analise-survey.md) · [perguntas](docs/pesquisa/survey/survey-descoberta.md) |
| Proto-personas e jornadas | 9 proto-personas e 4 jornadas, base para a visão e para a versão funcional | [proto-personas](docs/descoberta/proto-personas/proto-personas.md) · [jornadas/](docs/descoberta/jornadas/) |

**Resultado do survey:**

| Hipótese | Resultado | Situação |
|---|---|---|
| H1. Usuários do iFood não conhecem o Comer Fora | **14%** conhecem (IC 95% de 9% a 21%) | Confirmada |
| H2. Conhecer os benefícios gera interesse | Mediana 7 de 10 | Se sustenta, interesse moderado |
| H3. A barreira é a oferta, não a confiança | Oferta 90% x Confiança 15% | Confirmada |

Na pergunta aberta, 21 pessoas lembraram do CG em Dobro e 1 do iFood. A amostra é de conveniência (69% de Campo Grande, 64% com 18 a 24 anos), então os números valem "entre os respondentes".

### Causa raiz

**O problema principal é a Descoberta: quase ninguém sabe que o Comer Fora existe, e o iFood é lembrado só como delivery.** O restaurante também não mostra o produto no salão (20% divulgam, segundo o briefing). As outras causas (oferta fraca, clubes pagos, falhas no caixa) existem, mas vêm depois. A análise completa está no [relatório de pesquisa](docs/pesquisa/relatorio-pesquisa.md#3-hipóteses-de-causa-raiz).

### Da causa raiz à solução

1. **Kit do salão + QR de mesa** (26 e 27/11). Foi **descartado** em 28/11, quando um post do iFood mostrou que todo restaurante já recebe um kit com display e QR. [Decisão](docs/decisoes/decisao-solucao.md)
2. **BoraComerFora** (28/11). Leva a descoberta para fora do app, para onde os jovens decidem o rolê: o grupo de amigos. [Decisão](docs/decisoes/decisao-solucao-boracomerfora.md) · [Visão de produto](docs/descoberta/visao-produto-boracomerfora.md)
3. **Protótipo em HTML** para entender a ideia ([spec](specs/prototipo-boracomerfora.md) · [protótipo](docs/prototipo/index.html)) e depois a **versão funcional** em 10 issues verticais ([spec](specs/versao-funcional-boracomerfora.md)).

---

## 3. Processo

O case foi feito em 5 dias (26 a 30/11/2026) em sessões com o Claude Code. Todas as conversas estão, na íntegra, no [diário de bordo](docs/diario/). Cada decisão tem um documento em [docs/decisoes/](docs/decisoes/), e cada documento termina com uma tabela de histórico de versão.

| Dia | O que aconteceu |
|---|---|
| 26/11 | Planejamento, pesquisa das fontes e primeira hipótese de causa raiz (Descoberta) |
| 27/11 | Survey: desenho, critérios de refutação, aplicação e análise |
| 28/11 | Troca da solução, proto-personas, jornadas, visão, protótipo, specs, implementação das issues, plano de teste |
| 30/11 | Teste da solução, slides e documentação |

### Prompts: como foram construídos e evoluíram

- **Prompts estruturados e versionados** em [docs/prompts/](docs/prompts/), com papel, contexto em tags e template de saída: [proto-personas](docs/prompts/criar-proto-personas.md), [jornada de usuário](docs/prompts/mapear-jornada-de-usuario.md) e [protótipo](docs/prompts/criar-prototipo-boracomerfora.md). O histórico de cada um mostra o que mudou e por quê (por exemplo, a foto da persona passou de realista para ilustração).
- **Grilling antes de construir.** Em vez de mandar a IA programar direto, a skill [grill-to-spec](.claude/skills/grill-to-spec/SKILL.md) interroga o autor uma pergunta por vez até haver entendimento compartilhado e só então gera a spec. Cada spec guarda o **prompt original** e as perguntas e respostas (P1 a P22 na [versão funcional](specs/versao-funcional-boracomerfora.md#contexto-da-decisão)), inclusive as que foram revistas depois.
- **A IA como coordenadora crítica, não como executora.** As decisões separam o que o autor disse do que a IA sugeriu ("sugestão do coordenador").
- **O prompt do produto** segue o mesmo padrão: [recomendar-experiencias.md](docs/prompts/recomendar-experiencias.md), com instruções e conteúdo separados por tags, o JSON de saída explícito com um exemplo e o pedido da pessoa isolado em `<pedido>`, com uma seção contra prompt injection. O [recomendar.ts](src/worker/recomendar.ts) importa o arquivo no build e preenche o catálogo, num bloco estável para aproveitar o cache. A saída é validada por schema. O LLM escolhe e escreve; preço, distância, horário e economia são calculados pelo código.
- **Diário automático:** o hook [diario_hook.py](scripts/diario_hook.py) grava cada conversa ao fim da sessão.

### APIs e ferramentas

Resumo abaixo. O porquê de cada escolha está em [decisao-ferramentas.md](docs/decisoes/decisao-ferramentas.md).

| Camada | Escolha |
|---|---|
| Construção | Claude Code (principal), ChatGPT e Gemini (segunda opinião; Gemini também para as imagens das personas), Google Forms + Apps Script (survey) |
| Interface | React + TypeScript (Vite), Web Speech API (voz), Web Share API (convite), geolocalização do navegador |
| Servidor | Cloudflare Workers (interface, API e prévia do link), KV (convites), D1 (métricas), Rate Limiting |
| IA no produto | OpenRouter com Claude Haiku 5.5, modelo configurável por variável de ambiente |
| Qualidade | Vitest (API), Playwright (E2E), ESLint, GitHub Actions; deploy pelo Workers Builds |

### Riscos e mitigações

Os 15 riscos, cada um com a sua mitigação, estão em [riscos-boracomerfora.md](docs/riscos/riscos-boracomerfora.md). Os principais:

| Risco | Mitigação |
|---|---|
| **Ninguém compartilhar o link** | Medido no teste (M1 de 8,9%), mas fora da análise: com ofertas fictícias, ninguém tinha motivo real para chamar um amigo. Volta a ser testado com ofertas reais |
| **O app do iFood já filtra por ocasião** | O diferencial é falar o que quer; "achou um lugar que combinava" entra no critério do teste |
| **O LLM inventar números ou lugares** | O LLM só escolhe IDs do catálogo; preço, distância, horário e economia vêm do código |
| **Ofertas inventadas em restaurantes reais** | Aviso de dados simulados em todas as telas e na prévia do link, sem botão para o iFood |
| **Abuso de custo num link público** | Rate limit por IP nas buscas, nos convites e nos eventos, e teto de gasto na chave do OpenRouter |

---

## 4. Organização do repositório

```
.
├── Case_AI_Builder_-_iFood_Comer_Fora_(5).pdf   briefing do case
├── docs/
│   ├── pesquisa/       fontes, relatório de causa raiz, survey, visão de negócio e resultado do teste
│   ├── decisoes/       uma decisão por arquivo: survey, solução, teste e ferramentas
│   ├── riscos/         riscos do produto, cada um com a sua mitigação
│   ├── descoberta/     proto-personas, jornadas e visão de produto
│   ├── prompts/        prompts versionados usados na construção
│   ├── prototipo/      protótipo navegável em HTML
│   ├── imagens/        capturas do app usadas neste README
│   └── diario/         conversas na íntegra, por dia e por sessão
├── specs/              specs geradas pelo grilling (protótipo e versão funcional)
├── src/                código do BoraComerFora
│   ├── app/            interface React
│   ├── worker/         API, LLM, convites, métricas e catálogo
│   ├── shared/         contratos e regras usados pelos dois lados
│   ├── test/           testes da API, com o OpenRouter falso
│   └── e2e/            testes de ponta a ponta (Playwright)
├── scripts/            hook que grava o diário
└── .claude/skills/     skill grill-to-spec
```

**Ordem de leitura sugerida:** [relatório de pesquisa](docs/pesquisa/relatorio-pesquisa.md) → [decisão do survey](docs/decisoes/decisao-survey.md) → [decisão da solução](docs/decisoes/decisao-solucao-boracomerfora.md) → [visão de produto](docs/descoberta/visao-produto-boracomerfora.md) → [spec da versão funcional](specs/versao-funcional-boracomerfora.md) → [decisão do teste](docs/decisoes/decisao-teste-boracomerfora.md) → [resultado do teste](docs/pesquisa/resultado-do-teste.md).

### Rodar localmente

```bash
cd src
npm ci
cp .env.example .env   # preencha OPENROUTER_API_KEY
npm run dev            # interface e Worker locais
npm run check          # lint, typecheck, testes da API e E2E
```

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 30/11/2026 | Fernando + Claude | README inicial: solução, pesquisa e causa raiz, processo (prompts, APIs e riscos) e organização do repositório |
| 2 | 30/11/2026 | Fernando + Claude | Logo no topo e capturas do app na seção da solução |
| 3 | 30/11/2026 | Fernando + Claude | Sem rótulos de confiança e sem menções ao autor no texto |
| 4 | 30/11/2026 | Fernando + Claude | Links atualizados para o documento do teste reescrito |
| 5 | 30/11/2026 | Fernando + Claude | Links para a visão de negócio (pasta e arquivo renomeados) |
| 6 | 30/11/2026 | Fernando + Claude | Riscos resumidos, com link para o documento de riscos |
| 7 | 30/11/2026 | Fernando + Claude | Prompt do produto movido para docs/prompts |
| 8 | 30/11/2026 | Fernando + Claude | Resultado do teste aberto e link para o documento |
| 9 | 30/11/2026 | Fernando + Claude | Riscos atualizados com o resultado do teste e o limite de escrita por IP |

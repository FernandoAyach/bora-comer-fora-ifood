# Decisão: ferramentas e APIs do case

- **Data:** 30/11/2026
- **Status:** **registrada** depois da construção, a partir das respostas do Fernando em 30/11 e das decisões já tomadas na [spec da versão funcional](../../specs/versao-funcional-boracomerfora.md).
- **Por que existe:** o slide de processo do case pede "quais APIs e ferramentas escolheu, e por quê".

## Ferramentas de construção

| Ferramenta | Para quê | Por quê (Fernando) |
|---|---|---|
| **Claude Code** | Ferramenta principal: pesquisa, survey, decisões, specs, código, testes e diário | Trabalha direto no repositório, onde documentos e código ficam juntos e versionados no git. Tem skills e hooks: a skill [grill-to-spec](../../.claude/skills/grill-to-spec/SKILL.md) faz o interrogatório que gera as specs e o hook [diario_hook.py](../../scripts/diario_hook.py) grava o diário de bordo. Já era a ferramenta do dia a dia do Fernando, e o modelo dá o melhor resultado em código e em escrita longa |
| **ChatGPT** | Segunda opinião. A ideia original do BoraComerFora ("seu próximo rolê") veio de uma proposta dele, colada no chat em 28/11 ([origem](decisao-solucao-boracomerfora.md#origem)) | Comparar ideias com outro modelo e não depender do viés de uma IA só |
| **Google Gemini** | Segunda opinião sobre os fatores de delivery x comer fora ([fonte](../pesquisa/fontes/gemini-fatores-delivery-vs-comer-fora.md), tratada como hipótese) e geração das ilustrações das [proto-personas](../descoberta/proto-personas/proto-personas.md) | Segunda opinião e geração de imagem, que o Claude não faz |
| **Google Forms + Apps Script** | Survey de descoberta e Forms de feedback do teste ([script do survey](../pesquisa/survey/criar-formulario.gs), [script do feedback](../pesquisa/teste/criar-formulario-feedback.gs)) | Anônimo, gratuito e fácil de divulgar no WhatsApp e no Facebook. O formulário é gerado por script, então dá para versionar |
| **GitHub + GitHub Actions** | Repositório privado e CI: lint, typecheck, testes de API e E2E a cada push ([ci.yml](../../.github/workflows/ci.yml)) | Decisão P20 e P22 da spec: o deploy precisava de um repositório ligado à Cloudflare |
| **Vitest + Playwright** | Testes da API do Worker e um E2E fino por issue, com o OpenRouter trocado por um fake | Seam de teste definido na spec: a API HTTP é a fronteira principal |

## APIs e serviços do produto

| Serviço | Para quê | Por quê (Fernando) |
|---|---|---|
| **Cloudflare Workers** (com KV, D1 e Rate Limiting) | Um Worker serve a interface React, a API, a prévia do link (Open Graph), os convites (KV) e os eventos de métrica (D1). Deploy pelo Workers Builds, ligado ao GitHub | Plano gratuito, tudo num link só. O rate limit é nativo: protege o custo do LLM num link público e sem login (10 buscas por minuto por IP) |
| **OpenRouter** (SDK oficial) | Cliente do LLM | O modelo é configurável por variável de ambiente, sem mudar o código (P14). A base URL também, o que permite o fake nos testes. O teto de gasto fica na própria chave |
| **Claude Haiku 5.5** | Interpreta a vontade ("Entendi assim"), ranqueia os lugares e escreve os textos | Rápido e barato para interpretar um pedido curto e ranquear 24 restaurantes, com o catálogo em cache no prompt |
| **Web Speech API** | Falar a vontade, em pt-BR | Nativa do navegador, sem custo. Sem suporte, o botão some (P11) |
| **Web Share API + wa.me** | Mandar o convite no WhatsApp | Folha nativa de compartilhar no celular; no desktop, wa.me e "copiar link" (P4) |
| **Geolocalização do navegador** | Distância até cada lugar | Nativa. Sem GPS, o feed mostra só o bairro (P7) |

## Alternativas descartadas

Ficam registradas nas decisões de cada etapa: o mapa embutido e o "Como chegar" saíram (P8), o login e a votação ficaram fora (P3), e "Lembrar sem login" saiu do MVP (P10).

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 30/11/2026 | Fernando + Claude | Ferramentas de construção e APIs do produto, com o porquê de cada uma |

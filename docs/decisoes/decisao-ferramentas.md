# Decisão: ferramentas e APIs do case

**Data:** 30/11/2026 · **Autor:** Fernando Ayach

## Contexto

O case dá 3 dias, pede uma solução funcionando num link aberto, com IA no produto ou na construção, e um slide que explique quais APIs e ferramentas foram escolhidas, e por quê. Não há orçamento.

## Decisão

| Camada | Escolha |
|---|---|
| Construção | **Claude Code** como ferramenta principal; **ChatGPT** e **Gemini** como segunda opinião (o Gemini também gerou as imagens das proto-personas); **Google Forms + Apps Script** para o survey |
| Produto | **React + TypeScript** num **Cloudflare Worker** (com KV para convites, D1 para métricas e Rate Limiting); **OpenRouter** com **Claude Haiku 5.5**; APIs do navegador para voz, compartilhamento e localização |
| Qualidade | **Vitest**, **Playwright** e **GitHub Actions**; deploy pelo Workers Builds |

## Por quê

- **Claude Code:** escolha direta, sem comparar com outras ferramentas. Já era a ferramenta do dia a dia, com assinatura paga, e é muito boa para codificação. Trabalha direto no repositório, com documentos e código versionados juntos, e tem skills e hooks (a skill que gera as specs e o hook que grava o diário).
- **ChatGPT e Gemini:** evitar o viés de uma IA só; o Gemini gera imagem.
- **Cloudflare:** escolha direta, por experiência anterior. Um só serviço dá hospedagem gratuita, rate limit, banco de dados, acompanhamento de métricas e CI/CD ligado ao GitHub. Assim, o protótipo só precisou de cuidado com o frontend.
- **OpenRouter:** escolha direta, para deixar flexível a troca do modelo: muda por configuração, sem mudar o código, e permite um fake nos testes.
- **Claude Haiku 5.5:** rápido e barato para interpretar um pedido curto e ranquear 24 restaurantes.
- **APIs do navegador:** nativas e sem custo; sem suporte, o recurso some.

## Alternativas consideradas e trade-offs

Não houve comparação formal de ferramentas: as escolhas vieram da experiência anterior e do prazo de 3 dias. Os trade-offs assumidos:

| Escolha | Trade-off |
|---|---|
| Claude Code como ferramenta principal | Depende de uma assinatura paga e de um único fornecedor na construção; o ChatGPT e o Gemini servem de contraponto |
| Cloudflare para tudo | Fica preso à plataforma (Workers, KV, D1) e aos limites do plano gratuito; em troca, nada de servidor para operar |
| OpenRouter | Um intermediário a mais entre o app e o modelo, com taxa própria; em troca, trocar de modelo é mudar uma variável |
| Claude Haiku 5.5 | Raciocínio menor que o de modelos maiores; compensado pela validação por schema e pelos números calculados no código |
| Mapa embutido, login e votação fora | Menos recursos, para caber em 3 dias |

A chave do LLM tem teto de gasto no OpenRouter, e o rate limit protege o custo num link sem login.

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 30/11/2026 | Fernando + Claude | Ferramentas de construção e APIs do produto, com o porquê de cada uma |
| 2 | 30/11/2026 | Fernando + Claude | Sem rótulos de confiança e sem menções ao autor no texto |
| 3 | 30/11/2026 | Fernando + Claude | Sem metadados no topo (data, status, base); o histórico de versão cobre isso |
| 4 | 30/11/2026 | Fernando + Claude | Reescrita no formato de decisão: nome, data e autor; contexto; decisão; por quê; alternativas e trade-offs. Máximo de 1 página |
| 5 | 30/11/2026 | Fernando + Claude | Revisão em entrevista: escolhas diretas, sem comparação formal (Claude Code pela assinatura e qualidade em código; Cloudflare por experiência e por reunir hospedagem, rate limit, banco, métricas e CI/CD; OpenRouter pela troca de modelo); alternativas viram trade-offs assumidos |

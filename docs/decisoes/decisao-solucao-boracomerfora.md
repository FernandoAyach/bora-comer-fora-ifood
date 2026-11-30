# Decisão: construir o BoraComerFora

**Data:** 28/11/2026 · **Autor:** Fernando Ayach

## Contexto

O Kit + QR foi [descartado](decisao-solucao.md): o iFood já entrega o kit a todo restaurante. O problema continuava sendo a Descoberta (14% conhecem o Comer Fora), e o survey mostrou que, na pergunta aberta, 21 pessoas lembraram do CG em Dobro e só 1 do iFood. O Comer Fora fica escondido em "Ver mais" no app.

## Decisão

Construir o **BoraComerFora**, uma página aberta e compartilhável, fora do app, que:

1. parte da vontade da pessoa (ocasião, orçamento, companhia), por texto ou voz;
2. recomenda **experiências** em restaurantes próximos, com o porquê de cada uma combinar e a economia em reais do Comer Fora;
3. vira um convite que os amigos abrem no WhatsApp, sem instalar nada.

**Revisto depois:** o selo por indicação, previsto na primeira versão, saiu na [visão de produto](../descoberta/visao-produto-boracomerfora.md) v4. A saída para o app do iFood virou uma tela que explica como usar o Comer Fora, porque as ofertas são simuladas.

## Por quê

- **Não depende de a pessoa conhecer o Comer Fora.** A aposta é na vontade de sair para comer; o desconto do Comer Fora apoia essa experiência. É assim que a pessoa conhece o benefício e começa a usá-lo.
- **O compartilhamento é natural:** sair para comer costuma envolver amigos, ainda mais com ofertas de 2 por 1. Isso leva a descoberta para onde o jovem decide o rolê: o grupo de amigos. O Comer Fora vira algo que as pessoas recomendam umas às outras, "em vez de uma funcionalidade que precisam lembrar de procurar".
- **Foca na experiência, não no desconto.** O app do iFood e os clubes partem da oferta; aqui o ranking segue a vontade da pessoa.
- **Funciona sem integração e sem pedir nada ao restaurante**, com um catálogo curado e ofertas simuladas.

A ideia da página compartilhável veio de uma proposta do ChatGPT; o convite com os amigos é do autor.

## Alternativas consideradas e trade-offs

| Alternativa | A favor | Contra |
|---|---|---|
| **BoraComerFora** (escolhida) | Alcança quem não abre o Comer Fora; o convite multiplica a divulgação; fácil de testar com um link | O app já filtra por ocasião: o diferencial principal é falar o que quer, em linguagem natural, o que dá uma experiência mais personalizada. O convite é complemento, que ajuda mais pessoas a conhecer o Comer Fora. Compartilhar é hipótese; curadoria manual não escala sem o iFood |
| Kit + QR | Simples | O iFood já entrega o kit |
| Selo por indicação na cartela | Incentivo ao dono e a quem indica | Sem integração, o check-in e a cartela ficariam simulados demais. Saiu na v4 para o MVP focar na experiência; fica como pendência da aplicação |
| Destaque do Comer Fora no app | Maior alcance | É decisão do iFood; fica como recomendação |

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Decisão registrada: BoraComerFora (página compartilhável por intenção + selo por indicação), porquê, origem, dados simulados, riscos e pontos abertos, alternativa descartada e recomendações ao iFood |
| 2 | 28/11/2026 | Fernando + Claude | Regra da primeira visita aprovada pelo Fernando |
| 3 | 28/11/2026 | Fernando + Claude | Nota de revisões posteriores: selo por indicação fora (visão v4) e Comer Fora sem saída para o iFood (spec v7) |
| 4 | 30/11/2026 | Fernando + Claude | Sem rótulos de confiança e sem menções ao autor no texto |
| 5 | 30/11/2026 | Fernando + Claude | Sem metadados no topo (data, status, base); o histórico de versão cobre isso |
| 6 | 30/11/2026 | Fernando + Claude | Reescrita no formato de decisão: nome, data e autor; contexto; decisão; por quê; alternativas e trade-offs. Máximo de 1 página |
| 7 | 30/11/2026 | Fernando + Claude | Revisão em entrevista: a aposta é na experiência, não em conhecer o Comer Fora; o compartilhamento vem do contexto social; o selo saiu por ficar simulado demais e fica como pendência; diferencial frente ao filtro por ocasião do app |

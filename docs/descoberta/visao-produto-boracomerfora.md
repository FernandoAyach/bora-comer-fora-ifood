# BoraComerFora: visão de produto e contexto do protótipo

## 1. Visão de produto

> **BoraComerFora: você diz o que está a fim de viver. A gente encontra onde.**

> **Para** jovens de 18 a 24 anos que usam o iFood e gostam de sair com amigos,
> **cujo problema é** querer sair, mas não saber para onde ir, e nem saber que o Comer Fora existe,
> **o BoraComerFora é um** descobridor de experiências gastronômicas por intenção, sem login e compartilhável,
> **que** entende, por texto ou por voz, o que a pessoa está a fim de viver e recomenda lugares que combinam com esse momento, explicando o porquê e mostrando o benefício do Comer Fora.
> **Diferentemente do** app do iFood, onde o Comer Fora fica escondido em "Ver mais" e a busca é por categoria e filtro, e do CG em Dobro, que é pago,
> **o nosso produto** parte da vontade da pessoa, não do restaurante nem do desconto, e transforma a descoberta num programa decidido com os amigos pelo link.

**Posicionamento:** o produto não compete com o delivery. Ele ajuda o iFood a participar de mais momentos de consumo. Hoje, quem pensa em pedir comida lembra do iFood. O BoraComerFora quer que quem pensa em sair para comer também lembre do iFood. É uma expansão de comportamento, e não só a descoberta de uma funcionalidade.

**Exemplos de intenção:**
- "Quero comer uma massa e tomar um vinho com minha namorada."
- "Quero sair com meus amigos, gastar até R$ 50 por pessoa e ficar num lugar descontraído."
- "Quero almoçar perto de casa, tenho só uma hora e quero comer algo diferente."
- "Quero um lugar aberto, com música ao vivo, para aproveitar a noite."
- "Estou com vontade de comer hambúrguer, mas queria conhecer um lugar novo."

### Pilares de diferenciação

| Pilar | O que significa |
|---|---|
| **Descoberta por intenção** | A pessoa não precisa conhecer restaurantes nem navegar por categorias. Ela descreve o que deseja. |
| **Contextualização** | As recomendações consideram horário, localização, orçamento, funcionamento e ofertas. |
| **Experiência, não só preço** | Recomenda ambientes, ocasiões e momentos, não só estabelecimentos com desconto. |
| **Decisão social** | A escolha pode ser compartilhada e construída com amigos, família ou parceiro. |

## 2. Métricas

- **Taxa de compartilhamento:** quem recebe recomendações e manda o link para alguém.
- **Conversão do link compartilhado:** de quem recebe o link, quantos chegam ao fluxo do Comer Fora.
- **Aberturas da explicação do Comer Fora:** quantas vezes alguém abre a tela que explica como usar o benefício, vinda do feed ou do convite. Sem integração, não há botão que leve ao iFood.

## 3. Riscos e hipóteses a validar

- **O compartilhamento é uma hipótese.** Ninguém testou se as pessoas mandam esse link no grupo. Se os amigos votam também não foi testado, e isso fica para a segunda etapa.
- **O app já filtra por ocasião** ("romântico", "ao ar livre", "pra brindar"). Na v2, o diferencial é a intenção em linguagem natural somada à explicação da compatibilidade e ao compartilhamento. Um filtro de ocasião sozinho não diferencia.
- **Acesso aos dados do iFood.** Restaurantes, funcionamento e ofertas não têm API pública garantida. Isso pode limitar o MVP.
- **Qualidade da interpretação.** O LLM pode entender errado a intenção. A explicação de compatibilidade ajuda a pessoa a perceber o erro e corrigir.
- **A curadoria é manual.** Funciona na demo, mas para escalar depende do iFood.
- **O resgate no caixa é uma premissa externa.** O Reclame Aqui mostra cupons que não validam, e isso depende do iFood.
- **Incrementalidade é difícil de provar.** Medir se a saída substituiu um delivery ou não teria acontecido exige um desenho de experimento.

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Visão de produto provisória (Lean Inception) e contexto do protótipo: evidências, público, fluxo, regras, escopo, métricas sugeridas e riscos |
| 2 | 28/11/2026 | Fernando + Claude | Novo posicionamento: da descoberta de descontos para a descoberta de experiências por intenção (texto/voz), com recomendações explicadas, convite e votação em grupo, arquitetura híbrida (LLM + motor de recomendação), MVP sem login, quatro pilares e três hipóteses de negócio. O selo por indicação fica em aberto |
| 3 | 28/11/2026 | Fernando + Claude | Recomendações em feed vertical em tela cheia (estilo TikTok) com curtir para montar o convite; identidade visual própria, separada da do iFood; votação confirmada fora do MVP, porque há personas que saem em casal ou sozinhas; o protótipo adianta a votação |
| 4 | 28/11/2026 | Fernando | Simplificação do documento para ser apenas a visão do produto e as métricas |
| 5 | 28/11/2026 | Fernando + Claude | A terceira métrica passa de cliques em "ir para o iFood" para aberturas da explicação do Comer Fora (spec da versão funcional, v7) |

# Decisão: construir o BoraComerFora

- **Data:** 28/11/2026
- **Status:** **solução escolhida**. Há regras e riscos em aberto (abaixo).
- **Substitui:** [decisao-solucao.md](decisao-solucao.md) (Kit + QR, descartado em 28/11).
- **Revisões posteriores:** a [visão de produto v4](../descoberta/visao-produto-boracomerfora.md) tirou o selo por indicação (e com ele o check-in e a regra da primeira visita), e a [spec da versão funcional](../../specs/versao-funcional-boracomerfora.md) v7 trocou o "leva ao fluxo do iFood" por uma tela que explica como usar o Comer Fora. O resto vale.
- **Base:** [decisao-survey.md](decisao-survey.md) (H1: só 14% dos usuários do iFood conhecem o Comer Fora) e o post do iFood de 26/11 ([fonte](../pesquisa/fontes/ifood-blog-comer-fora-2026-11-26.md)).

## Solução

**BoraComerFora** é uma página compartilhável, fora do app, que:

1. Parte da intenção da pessoa: orçamento ("quero gastar até R$ 40"), ocasião ("jantar romântico"), companhia ("sair com meus amigos"), novidade ou promoção do dia.
2. Mostra restaurantes próximos com fotos, preços e benefícios, e a **economia em reais**.
3. Leva ao fluxo do iFood para aproveitar a oferta.

**Indicação com selo:** quem escolhe um restaurante manda para um amigo e ganha um selo na cartela daquele restaurante quando o amigo faz check-in. Para o Fernando, o amigo vai junto: "Sobre o amigo, a ideia é ir junto."

## Por quê

- **Ataca a H1 (descoberta) fora do app.** O Comer Fora vira algo que as pessoas recomendam umas às outras, "em vez de uma funcionalidade que precisam lembrar de procurar".
- **Incentivo ao dono e canibalização** (observação do coordenador): o selo sai da cartela do próprio restaurante e só existe quando chega um cliente novo. Isso dá ao dono um incentivo concreto (R1 da decisão anterior) e evita gastar oferta com quem já é cliente (R8).

## Origem

- A página compartilhável por intenção é uma proposta do GPT, colada pelo Fernando às 13:41 ("Produto 1 — BoraComerFora: seu próximo rolê", inspirada no Brasília em Dobro).
- Os selos por indicação são ideia do Fernando, às 13:43: "eu posso, assim que escolher um restaurante, mandar para um amigo e, para cada amigo que fizer checkin, eu ganho selo, algo assim".

## Dados

São simulados, com base no briefing: "Sem dados fornecidos. Use dados públicos ou de exemplo criados por você. Os números deste briefing são fictícios." Sem integração, o check-in do amigo também é simulado na demo.

## Riscos e pontos abertos

- **Diferencial:** o app já filtra por ocasião ("romântico", "ao ar livre", "pra brindar", segundo o post de 26/11). O diferencial é o **compartilhamento fora do app**, não a busca por intenção.
- **Curadoria:** para a demo, uma lista manual de restaurantes resolve. Para escalar, depende do iFood.
- **Fraude** (sugestão do coordenador): limitar os selos por indicação por mês, por exemplo 3. O check-in exige presença física, e a palavra do dia ajuda.
- **Regra aprovada** (sugerida pelo coordenador, aprovada pelo Fernando com "ok" às 13:46): só conta o amigo que faz a **primeira visita** àquele restaurante. Sem isso, dois amigos se revezam e ganham selos para sempre.

## Alternativa descartada

- **Kit + QR:** o iFood já entrega o kit com display e QR a todo restaurante. Detalhes em [decisao-solucao.md](decisao-solucao.md).

## Recomendações ao iFood (fora do MVP)

- **Destaque do Comer Fora no app:** "Parte da solução seria deixar o Comer Fora com mais destaque no app." É decisão do iFood.
- **Diagnóstico de adesão dos restaurantes:** entender por que os restaurantes não aderem ao programa. Serve de base para soluções futuras.

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Decisão registrada: BoraComerFora (página compartilhável por intenção + selo por indicação), porquê, origem, dados simulados, riscos e pontos abertos, alternativa descartada e recomendações ao iFood |
| 2 | 28/11/2026 | Fernando + Claude | Regra da primeira visita aprovada pelo Fernando |
| 3 | 28/11/2026 | Fernando + Claude | Nota de revisões posteriores: selo por indicação fora (visão v4) e Comer Fora sem saída para o iFood (spec v7) |

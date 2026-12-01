# Resultado do teste aberto

Teste do link publicado em **30/11/2026, das 19:06 às 21:00** (Campo Grande). Os eventos vêm do D1 de produção (das 23:06 de 30/11 às 01:00 de 01/12 em UTC), e as respostas, do Forms. O critério de decisão foi definido antes, na [visão de negócio](visao-de-negocio/visao-de-negocio.md#2-o-experimento-gqm).

## Resumo

- **45 sessões com feed:** passa do mínimo de 30, então o teste vale.
- **A experiência funciona.** 89% acharam um lugar que combinava, e 24% abriram a explicação do Comer Fora. As duas métricas bateram a meta.
- **O convite fica fora da análise deste MVP.** Os restaurantes e as ofertas são fictícios, então quase ninguém tinha motivo real para chamar um amigo. A métrica continua sendo medida e fica para um teste com ofertas reais.
- **Decisão: escalar a experiência.** O próximo passo é dar mais informação sobre o lugar: cardápio, preços, fotos e horário.

## Métricas usadas na decisão

| Métrica | Resultado | Meta | Piso | Leitura |
|---|---|---|---|---|
| Achou um lugar que combinava (Forms) | **89%** (8 de 9; 1 "mais ou menos") | ≥ 60% | < 30% | Na meta |
| M3. Abriu a explicação do Comer Fora | **24%** (11 de 45 sessões) | ≥ 20% | < 5% | Na meta |

**Ressalva do M3:** para compartilhar, a pessoa precisa abrir o "Usar no restaurante". Sem as 4 sessões que compartilharam, o M3 cai para 16% (7 de 45). Mesmo assim, fica bem acima do piso.

## Convite: medido, fora da análise

| Métrica | Resultado | Meta | Piso |
|---|---|---|---|
| M1. Compartilhou o convite | 8,9% (4 de 45) | ≥ 15% | < 4% |
| M2. Amigo abriu o Comer Fora pelo link | 0% (0 de 1) | ≥ 15% | < 5% |
| K. Amigos por convite | 0,25 (1 de 4) | ≥ 2 | < 1 |

**Por que fica de fora:**
- O convite é para um lugar fictício e uma oferta fictícia.
- Os motivos para não mandar confirmam isso: "só testei se funcionava", "sem grana" e "não me interessei pelas ofertas".
- Só 1 amigo abriu um convite, e uma pessoa sozinha não sustenta nenhuma taxa.

## Feedbacks (Forms, 9 respostas)

- **Quem respondeu:** 8 de 9 têm de 18 a 24 anos e 8 de 9 moram em Campo Grande.
- **Usaria de novo:** média de **8,4** de 0 a 10. Foram 5 notas 9 ou 10, 3 notas 7 ou 8 e uma nota 5.

**O que faltou:**

1. **Mais sobre o lugar antes de decidir.** A pessoa quer cardápio, preços, fotos e horário. Só a descrição do card não convence, ainda mais um grupo. *"Me imagino muito pesquisando, olhando o menu, e apresentando as opções e preços."*
2. **Card e tela carregados demais.** Pediram uma tela mais limpa depois da busca, para quem tem pouca experiência.
3. **Desconto pouco claro.** Faltou clareza sobre o desconto do iFood, o que confirma o risco R14: o rótulo do cupom não diz "iFood".
4. **Poucos restaurantes.**
5. Um erro de formatação, ainda sem detalhe.

## Uso ao longo do teste

24 das 45 sessões vieram nos primeiros 30 minutos, logo depois da divulgação. Depois disso, entraram cerca de 3 sessões a cada 15 minutos. 13 sessões fizeram mais de uma busca.

## Próximos passos

1. Levar cardápio, faixa de preço, fotos e horário para o card e para o convite.
2. Deixar o card mais limpo: o porquê de combinar em uma linha e os detalhes sob demanda.
3. Escrever "Desconto Comer Fora do iFood" no cupom.
4. Testar o convite de novo com ofertas reais. O M1, o M2 e o K já estão instrumentados.

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 30/11/2026 | Fernando + Claude | Resultado do teste aberto: experiência na meta, convite medido mas fora da análise por ser fictício |

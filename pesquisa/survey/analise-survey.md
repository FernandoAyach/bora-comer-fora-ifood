# Análise do survey: descoberta do Comer Fora

- **Data:** 27/11/2026, respostas de 10:17 a 15:37.
- **Base:** 143 respostas. As 3 primeiras (10:17 a 10:34) são anteriores à rodada principal e podem ser testes de validação. Tirá-las não muda nenhuma conclusão (os números com 140 estão no fim).
- **Usuários do iFood:** 133. Exclui os 10 que marcaram "Não uso o iFood" e inclui os 6 que "têm o app, mas não pedem".
- Critérios definidos antes em [decisao-survey.md](decisao-survey.md). Plano em [survey-descoberta.md](survey-descoberta.md).
- Intervalos de confiança de 95% (IC) pelo método de Wilson. Valem como se fosse amostra aleatória, o que **não é** (ver Limitações).

## Resumo

| Hipótese | Critério para cair | Resultado | Veredito |
|---|---|---|---|
| H1. Usuários do iFood não conhecem o Comer Fora | 50% ou mais conhecem | **14,3%** conhecem (19/133; IC 9,3% a 21,2%) | **Se sustenta**, com folga |
| H2. Conhecer os benefícios gera interesse | Mediana da intenção ≤ 5 | Mediana **7** em todos (n = 133; IC por bootstrap: 6 a 7), mas **6** entre quem não conhecia (n = 114). Top-2-box: 27% | **Se sustenta por pouco.** Interesse moderado, não forte |
| H3. A principal barreira é a Oferta, não a Confiança | Confiança > Oferta | Oferta **90,2%** vs Confiança **15,0%** (n = 133) | **Se sustenta** pelos dois critérios |

## H1. Conhecimento

| Medida | Resultado | n |
|---|---|---|
| Já ouviu falar (P6 = Sim) | 19 = 14,3% (IC 9,3% a 21,2%) | 133 |
| Versão estrita (sem inconsistentes e sem "não lembro") | 10 = 7,5% (IC 4,1% a 13,3%) | 133 |
| Já usou | 3 | 133 |
| Lembrança espontânea do iFood (P5, texto livre) | 1 pessoa | 143 |
| Lembrança espontânea do **CG em Dobro** (P5) | **21 pessoas** | 143 |

- **Checagem de consistência:** 8 das 19 pessoas que disseram "Sim" na P6 responderam "Não sabia" depois de ler a descrição (P8). Quase metade do "conheço" é frágil.
- **Canal (P7, entre os 19 que conhecem; marcação múltipla):** app do iFood 9, redes sociais 8, amigo 3, não lembro 3, notícia 1, **no restaurante 1**.
- **Leitura:** mesmo o limite superior do IC (21%) fica muito longe dos 50%. O concorrente é lembrado espontaneamente por 15% dos respondentes, e o iFood por menos de 1%. A descoberta é possível nesse mercado, e o Comer Fora não está aproveitando.

## H2. Intenção depois de conhecer

| Medida | Resultado | n |
|---|---|---|
| Mediana (0 a 10) | 7 | 133 |
| Média | 6,6 | 133 |
| Nota 9 ou 10 (top-2-box) | 37 = 27,8% (IC 20,9% a 36,0%) | 133 |
| Nota 5 ou menos | 50 = 37,6% (IC 29,8% a 46,1%) | 133 |
| Mediana entre quem conhecia | 7 | 19 |

**H2 só entre quem não conhecia** (o grupo que a H2 de fato testa: a pessoa conheceu o Comer Fora pelo texto do survey):

| Medida | Resultado | n |
|---|---|---|
| Mediana | **6** (passa do corte de 5 por 1 ponto) | 114 |
| Média | 6,5 | 114 |
| Nota 9 ou 10 (top-2-box) | 31 = 27,2% (IC 19,9% a 36,0%) | 114 |
| Nota 5 ou menos | 44 = 38,6% (IC 30,2% a 47,8%) | 114 |

- A nota 5 é a segunda mais comum (24 pessoas), o que costuma indicar indiferença.
- QR de mesa (P12): **77,6%** escaneariam (111/143; IC 70,1% a 83,7%). Só 3 disseram "não".
- **Cuidado:** intenção declarada superestima o uso real. Trate 7 e 78% como **teto**, não como previsão.

## H3. Barreiras (P11)

A P11 foi respondida por todos os 133 usuários. A pergunta é obrigatória e tem a opção "Nada me impediria" (7 pessoas), então quem não tem barreira tem como dizer isso e não existe resposta em branco.

**Pelo grupo (% que marcou pelo menos uma opção):**

| Grupo | Resultado |
|---|---|
| Oferta | 120 = 90,2% (IC 84,0% a 94,2%) |
| Confiança | 20 = 15,0% (IC 10,0% a 22,1%) |
| Concorrência | 4 = 3,0% (IC 1,2% a 7,5%) |

**Pela opção mais marcada de cada grupo** (corrige o viés de 4 opções contra 2):

| Grupo | Opção mais marcada | Resultado |
|---|---|---|
| Oferta | O desconto é pequeno demais para compensar | 75 = 56,4% |
| Confiança | Medo de o desconto não funcionar na hora de pagar | 18 = 13,5% |

As outras opções de Oferta: restaurantes não participam 50, dias e horários limitados 39, pratos não interessam 35. As de Confiança: prefiro não depender de app 4.

- **Leitura:** a diferença é grande demais para ser efeito do número de opções. A barreira número 1 é o **tamanho do desconto**, e quem a marcou, na maioria, **nunca viu** o desconto real.
- O que mais faria usar (P10, n = 143): tamanho do desconto 103, restaurantes que eu gosto 95, sem mensalidade 44, cashback 13.

## Segmentos (usuários do iFood)

| Segmento | n | Conhece | Mediana | Oferta | Confiança |
|---|---|---|---|---|---|
| Campo Grande | 97 | 13,4% (IC 8,0% a 21,6%) | 7 | 87,6% | 16,5% |
| Outras cidades | 36 | 16,7% (IC 7,9% a 31,9%) | 6 | 97,2% | 11,1% |
| Come fora toda semana | 55 | 12,7% (IC 6,3% a 24,0%) | 8 | | |

Campo Grande e as outras cidades não diferem de forma relevante. O grupo de fora é pequeno (n = 36). Quem come fora toda semana conhece tão pouco quanto os outros e tem a maior intenção.

## Sem as 3 respostas iniciais (n = 140; 130 usuários)

Conhece 13,8% (IC 8,9% a 20,8%), mediana 7, Oferta 90,8% vs Confiança 15,4%. Nada muda.

## Limitações

- **Amostra de conveniência:** 69% de Campo Grande e **64% com 18 a 24 anos**. É o retrato da rede do Fernando, e não "dos usuários do iFood".
- **Intenção hipotética:** a P9 e a P12 medem o que as pessoas dizem que fariam depois de ler um texto favorável.
- **Tamanho dos grupos da P11:** Oferta tem 4 opções e Confiança tem 2, o que favorece a Oferta na comparação por grupo. Por isso a H3 também foi comparada pela opção mais marcada de cada grupo (56% contra 14%), e o resultado se mantém.

## Perguntas em aberto (para interpretar com o Fernando)

1. A barreira mais citada é "o desconto é pequeno demais", vinda de quem nunca viu o desconto. Isso é um problema real de valor ou uma **expectativa** que a divulgação pode corrigir mostrando o desconto concreto? A resposta muda o que o kit precisa dizer.
   - **Leitura do Fernando (27/11):** é uma barreira **hipotética**. A pergunta era o que "impediria", não uma avaliação do desconto real. Fica como hipótese a validar.
2. **(Em aberto)** H1 e H2 dizem que **descoberta é um problema**. A H3 diz que, depois de descobrir, o que pesa é **a oferta**. A solução (kit + QR) cuida da primeira parte. O que nela responde à segunda, ou seja, convencer o restaurante a oferecer um desconto que pareça valer a pena?

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 27/11/2026 | Fernando + Claude | Análise das 143 respostas: H1, H2 (com top-2-box e o recorte de quem não conhecia), H3 pelos dois critérios, segmentos e limitações |
| 2 | 27/11/2026 | Fernando + Claude | Leitura do Fernando sobre "desconto pequeno" (barreira hipotética). Inclui o histórico de versão |
| 3 | 27/11/2026 | Fernando + Claude | Corrigida a limitação da P11: a pergunta tem "Nada me impediria", então não força barreira. Fica a ressalva sobre o tamanho dos grupos |

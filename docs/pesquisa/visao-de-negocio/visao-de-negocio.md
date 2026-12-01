# BoraComerFora: visão de negócio

## Resumo

- **Problema:** só 14% dos usuários do iFood conhecem o Comer Fora (survey, 133 respostas).
- **Aposta:** levar o Comer Fora para onde o jovem decide o rolê, o grupo de amigos, com um link que recomenda **experiências** a partir da vontade da pessoa.
- **Diferencial:** o foco é a experiência de sair para comer, não o desconto. O app parte do que a pessoa quer viver (um jantar a dois, a cerveja com a galera depois da aula) e o benefício do Comer Fora aparece como um bônus da escolha, não como o motivo dela.
- **Resultado do teste (30/11, 45 sessões):** a experiência bateu a meta, com 89% achando um lugar que combinava e 24% abrindo o Comer Fora. O convite foi medido, mas ficou fora da análise porque as ofertas são fictícias. [Resultado completo](../resultado-do-teste.md)
- **Impacto esperado:** cerca de **4% do crescimento** que o briefing pede até 2028 (+2,5 mi de usuários ativos), só entre jovens de 18 a 24 anos. Pode chegar a **10%** se o iFood divulgar o link, sob as premissas da seção 5.

## 1. Como o teste foi feito

- **Produto:** o BoraComerFora publicado num link aberto, sem login, com 24 restaurantes reais de Campo Grande e ofertas simuladas.
- **Público:** jovens de 18 a 24 anos de Campo Grande, recrutados nos mesmos canais do survey: grupos de WhatsApp e stories do Instagram.
- **Medição:** o próprio app registra eventos anônimos por sessão (feed exibido, convite compartilhado, convite aberto, explicação do Comer Fora aberta) e calcula as métricas em `/metricas`. Nenhum dado pessoal e nenhum texto do pedido são salvos.
- **Mensagem de divulgação:** destaca a experiência, pede para mandar a quem a pessoa levaria e avisa que as ofertas são fictícias:

  > Tô testando um app que fiz: você fala o que tá a fim de comer e ele acha o lugar em Campo Grande 🍕🍻
  > Escreve ou fala tipo "cerveja com a galera até R$ 50" e ele monta as opções. Se curtir alguma, manda pra quem você levaria.
  > ⚠️ É um protótipo: os restaurantes são reais, mas as ofertas e os preços são fictícios.
  > 👉 https://bora-comer-fora-ifood.ferayach.workers.dev/
  > Depois, se puder, responde 4 perguntinhas (1 min): link do Forms

- **Janela do teste:** 30/11/2026, das 19:06 às 21:00 em Campo Grande (das 23:06 de 30/11 às 01:00 de 01/12 em UTC, no D1). Quase duas horas, porque a entrega é no mesmo dia. Os resultados vêm só dessa janela, consultada direto no D1, sem os testes anteriores do autor e sem a demonstração ao vivo.
- **Apoio qualitativo:** um Forms anônimo de feedback e 2 ou 3 sessões moderadas, para checar se o app entende a vontade da pessoa.
- **Limite:** não há integração com o iFood. O teste mede até a pessoa abrir a explicação de como usar o Comer Fora, não o uso do cupom.

## 2. O experimento (GQM)

**Objetivo (Goal):** analisar o BoraComerFora **para** validar se a descoberta por intenção, compartilhada entre amigos, leva novos usuários ao Comer Fora, **do ponto de vista** do iFood, **no contexto** de jovens de 18 a 24 anos de Campo Grande.

| Pergunta (Question) | Métrica (Metric) | Por que essa métrica | Meta | Piso |
|---|---|---|---|---|
| **Q1.** A recomendação entrega a experiência que a pessoa queria? | **E. Achou um lugar:** respostas "sim" a "Conseguiu achar um lugar que combinasse com o que você queria?" no Forms | É o diferencial do produto: a experiência personalizada a partir do que a pessoa disse | ≥ 60% | < 30% |
| | **M3. Aberturas do Comer Fora:** sessões que abriram a explicação do Comer Fora ÷ sessões que viram o feed | Abrir a explicação a partir de um card ("Garantir esse desconto") é o sinal de "achei um lugar e quero ir" | ≥ 20% | < 5% |
| **Q2.** As pessoas mandam o link para os amigos? | **M1. Compartilhamento:** sessões que compartilharam ÷ sessões que viram o feed | Mede o alcance: o convite é o que leva o Comer Fora a quem não o procuraria | ≥ 15% | < 4% |
| **Q3.** O link traz amigos até o Comer Fora? | **M2. Conversão do link:** convidados que abriram a explicação do Comer Fora ÷ convidados que abriram o convite | Mede o efeito da indicação, separado de quem já estava no app. Aberturas do próprio criador ficam de fora | ≥ 15% | < 5% |
| | **K. Amigos por convite:** convidados que abriram ÷ sessões que compartilharam | Diz o alcance de cada convite e alimenta a projeção | ≥ 2 | < 1 |

As metas do convite vêm de benchmarks públicos de programas de indicação e de cliques em links de WhatsApp (Extole, Kissmetrics, GrowSurf, Chatarmin e Meta), cujo topo fica perto de 20%. O corte do Forms não tem benchmark e é uma escolha do autor.

**Critério de decisão**, definido antes do teste:

| Resultado | Critério | Decisão |
|---|---|---|
| Escalar | Experiência **e** convite na meta: M3 ≥ 20%, "achou um lugar" ≥ 60%, M1 ≥ 15% **e** M2 ≥ 15% | Levar para outra cidade |
| Iterar | Qualquer métrica entre o piso e a meta | Ajustar a tela, a recomendação ou a mensagem e testar de novo |
| Matar | Qualquer métrica abaixo do piso: M3 < 5%, "achou um lugar" < 30%, M1 < 4% **ou** M2 < 5% | A experiência ou o compartilhamento não funcionam |
| Inconclusivo | Menos de 30 sessões com feed | Ampliar a divulgação antes de decidir |

## 3. Resultados

Teste aberto em 30/11/2026, das 19:06 às 21:00, com 45 sessões com feed. O detalhe e os feedbacks estão no [resultado do teste](../resultado-do-teste.md).

| Métrica | Resultado | Meta | Leitura |
|---|---|---|---|
| E. Achou um lugar | **89%** (8 de 9, Forms) | ≥ 60% | Na meta |
| M3. Abriu o Comer Fora | **24%** (11 de 45 sessões) | ≥ 20% | Na meta |
| M1, M2 e K (convite) | 8,9%, 0% (1 convidado) e 0,25 | — | Medidos, fora da análise |

**Decisão: escalar a experiência.** O convite fica fora da análise deste MVP: a oferta é fictícia, então quase ninguém tinha motivo real para chamar alguém. Ele volta a ser testado com ofertas reais.

**Qualitativo (Forms, 9 respostas):** nota média 8,4 para usar de novo. Faltou mais informação sobre o lugar (cardápio, preços, fotos), um card mais limpo e mais clareza de que o desconto é do iFood.

## 4. Valor gerado

### Para quem usa o app: o cliente (principal)

- **Escolhe uma experiência, não um cupom.** Diz o que quer viver, por texto ou voz, e recebe programas ("pastel e caldo de cana depois da aula") com o motivo de cada um combinar. O ranking segue a vontade da pessoa, nunca o tamanho do desconto. É o que separa o BoraComerFora do app do iFood e dos clubes de desconto, que partem da oferta.
- **Decide o rolê sem precisar conhecer restaurantes.**
- **Vê quanto economiza em reais**, para a mesa toda, e não um percentual solto.
- **Decide com os amigos no grupo**, por um link que abre sem instalar nada nem fazer login.
- **Descobre um benefício gratuito.** No survey, 21 pessoas lembraram do CG em Dobro, que é pago, e só 1 do iFood.

### Para o restaurante

- **Cliente novo chegando em grupo**, por indicação de um amigo, e não só quem já frequenta.
- **Visibilidade sem esforço de divulgação.** Hoje só 20% dos restaurantes divulgam o Comer Fora no salão (briefing).

### Para o iFood

- **Expande o comportamento:** o iFood passa a ser lembrado também na hora de sair para comer, e não só na hora de pedir.
- **Aquisição pela indicação:** cada convite leva o Comer Fora a pessoas que não o procurariam no app, onde ele fica escondido em "Ver mais".
- **Custo baixo e controlado:** um modelo de IA barato, com limite de buscas por pessoa e teto de gasto.

## 5. Projeção de usuários

**Como foi calculada:** jovens de 18 a 24 anos (IBGE, Censo 2022) × quem usa o iFood × quem não conhece o Comer Fora (86%, survey). Desse público, uma parte recebe o link "de primeira mão" (sementes), e cada convite traz novos amigos (M1 × K). Quem chega à explicação vira usuário ativo em 30% dos casos. Os cenários usam o piso, um valor intermediário e a meta de cada métrica.

| Por ano, jovens de 18 a 24 anos | Conservador | Base | Otimista |
|---|---|---|---|
| Sementes | 5% | 10% | 20% |
| M1, K, M2 | 4%, 1, 5% | 10%, 2, 15% | 15%, 3, 17% |
| **Campo Grande:** novos usuários ativos | 47 | **333** | 1.642 |
| **Brasil (teórico):** novos usuários ativos | 7 mil | **52 mil** | 289 mil |
| **Brasil até 2028 (2 anos) ÷ meta de +2,5 mi** | 0,6% | **4%** | 23% |

**Tese (aprovada na [decisão do teste](../../decisoes/decisao-teste-boracomerfora.md#decisão)):** o BoraComerFora pode responder por cerca de **10% do crescimento** pedido pelo briefing. A conta: se 20% dos jovens que usam o iFood e não conhecem o Comer Fora receberem o link por ano (1,46 mi), com M1 e M2 perto de 17% e K = 2, cerca de 420 mil pessoas abrem a explicação por ano; com 30% de ativação, são 126 mil usuários ativos por ano, ou 252 mil até 2028. Os 20% de sementes e os 30% de ativação são **premissas**, não dados; as taxas de 17% ficam dentro do topo dos benchmarks. A alavanca que mais move o resultado é a divulgação do link, não as taxas: o convite amplifica a divulgação, mas não se espalha sozinho (fator viral abaixo de 1 em todos os cenários).

### Limitações assumidas

- **Números brutos, não incrementais:** a projeção conta como ganho todo mundo que chega à explicação do Comer Fora. Parte dessas pessoas sairia para comer de qualquer jeito, ou trocaria um delivery pela saída, então o ganho real para o iFood é menor. Medir a incrementalidade exige um grupo de controle, depois da integração.
- **Amostra pequena e interna:** os números atuais vêm de testes internos. As taxas reais do teste aberto entram na projeção com 50% de desconto, porque a rede de divulgação é engajada. O valor de 50% é uma estimativa, sem fonte.
- **Sem integração com o iFood:** o teste mede a intenção (abrir a explicação do Comer Fora), não o uso do cupom.
- **Ativação de 30% é premissa:** medir de verdade exige acompanhar a segunda visita com check-in em até 30 dias, o que depende de dados do iFood.
- **Brasil é teto, não previsão:** aplica as taxas de Campo Grande ao país, e o Comer Fora ainda não está em todas as cidades.
- **Ofertas simuladas:** a conversão real depende do desconto real. No survey, "desconto pequeno demais" foi a barreira mais citada (56%).
- **Autoclique:** quem cria o convite e o abre em outro aparelho conta como amigo.

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Revisão dos riscos para o produto publicado, plano de teste (moderado, não moderado e restaurante), medição na Cloudflare com janela de tempo e critérios de sucesso propostos |
| 2 | 28/11/2026 | Fernando + Claude | Definição de conversão (amigo que chegou pelo link e seguiu para o Comer Fora), como o ID do convite cumpre o papel de ref e a lacuna da saída para o iFood |
| 3 | 28/11/2026 | Fernando + Claude | Viés de autoclique e falta de integração com o iFood registrados como limitações assumidas |
| 4 | 28/11/2026 | Fernando + Claude | Frente aberta vira a principal (moderada encolhe, restaurante opcional); sem botão para o iFood; metas embasadas em benchmarks públicos; métrica K; projeção para Campo Grande com dados do IBGE e desconto pela amostra engajada |
| 5 | 28/11/2026 | Fernando + Claude | Extrapolação da projeção para o Brasil (18 a 24 anos e, à parte, 25 a 44), com dados do IBGE e penetração do iFood menor fora dos grandes centros |
| 6 | 28/11/2026 | Fernando + Claude | Produto como "jet-ski": foco só em 18 a 24 anos; faixa de 25 a 44 removida; o Brasil fica como potencial teórico ao lado de Campo Grande, que é o número medido |
| 7 | 28/11/2026 | Fernando + Claude | Cálculo reverso da meta do briefing (10%, 25% e 50% dos +2,5 mi); matriz escalar, iterar ou matar; leitura de que conversão baixa aponta para a oferta; quinta pergunta opcional no Forms |
| 8 | 28/11/2026 | Fernando + Claude | Plano aprovado; tese adotada; link para a decisão do teste |
| 9 | 28/11/2026 | Fernando + Claude | Métrica de retenção (segunda visita com check-in em 30 dias) como próximo passo |
| 10 | 28/11/2026 | Fernando + Claude | Só três métricas no teste; o K sai das metas e fica como parâmetro da projeção |
| 11 | 28/11/2026 | Fernando + Claude | K volta a ser métrica do teste, com meta ≥ 2 e piso < 1 |
| 12 | 28/11/2026 | Fernando + Claude | Link para o script do Forms de feedback |
| 13 | 30/11/2026 | Fernando + Claude | Sem rótulos de confiança e sem menções ao autor no texto |
| 14 | 30/11/2026 | Fernando + Claude | Reescrito como documento de negócio: como o teste foi feito, experimento em GQM, resultados preliminares dos testes internos, valor para cliente, restaurante e iFood, e projeção de usuários ativos com limitações assumidas. Detalhes operacionais (recrutamento, roteiro, consulta SQL, benchmarks e cálculo reverso) removidos; ficam nas versões anteriores no git |
| 15 | 30/11/2026 | Fernando + Claude | Título "visão de negócio"; diferencial da experiência, não do desconto; a conta e as premissas da tese explícitas. Pasta e arquivo renomeados para visao-de-negocio |
| 16 | 30/11/2026 | Fernando + Claude | Sem metadados no topo (data, status, base); o histórico de versão cobre isso |
| 17 | 30/11/2026 | Fernando + Claude | Canais de divulgação corrigidos: grupos de WhatsApp e stories do Instagram |
| 18 | 30/11/2026 | Fernando + Claude | Revisão em entrevista: a experiência vira a primeira pergunta do GQM ("achou um lugar" e M3) e entra no critério de decisão junto com o convite; teste aberto em 30/11 |
| 19 | 30/11/2026 | Fernando + Claude | Janela do teste: 30/11, das 17:00 às 20:00 em Campo Grande |
| 20 | 30/11/2026 | Fernando + Claude | O teste começa às 17:30, e não às 17:00, para entrar com as correções do recomendador e do card no celular |
| 21 | 30/11/2026 | Fernando + Claude | O teste começou às 19:06 e vai até as 21:00, depois das correções do segundo teste com usuário |
| 22 | 30/11/2026 | Fernando + Claude | Resultados do teste aberto: experiência na meta, decisão de escalar; convite medido, mas fora da análise por ser fictício |

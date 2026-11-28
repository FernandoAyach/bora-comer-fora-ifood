# Comer Fora: pesquisa, causa raiz e soluções

> **Rótulos:** **[certeza]** está numa fonte que lemos · **[acho que sim]** há indício, mas fonte fraca ou não verificada · **[especulando]** hipótese nossa.

---

## 1. Introdução

- **Case:** iFood Comer Fora, cupom de desconto para comer no restaurante (não é delivery).
- **Meta do briefing:** ir de 2,5 para 5 milhões de usuários ativos até 2028, numa base de 65 milhões [certeza, briefing].
- **Pergunta deste relatório:** o que trava a adoção e o que construir.
- **Resposta curta:** o principal problema é a **Descoberta**. Quase ninguém sabe que o Comer Fora existe. A solução priorizada é um **kit de divulgação no salão gerado por IA + QR de mesa**.

---

## 2. Contexto

### 2.1 O produto

- O cliente pega um cupom grátis no app e mostra o código no restaurante [certeza, site oficial].
- A aba fica escondida em "Ver mais" no app [certeza, teste do Fernando].
- O produto é novo: lançado em abril de 2026, está em expansão para mais de 50 cidades e já está disponível em Campo Grande [certeza, [Canaltech](https://canaltech.com.br/apps/alem-do-delivery-ifood-vai-oferecer-desconto-para-visitar-restaurantes/), [Diário do Rio](https://diariodorio.com/rio-de-janeiro/2026/11/12/ifood-lanca-no-rio-aplicativo-de-descontos-para-quem-prefere-comer-fora.html) e cupom salvo em CG].

### 2.2 O que as fontes mostram

| Fonte | Achado principal |
|---|---|
| **Briefing** | Só **20%** dos restaurantes ativos divulgam o Comer Fora no salão, e 75% dos parceiros operam só com delivery [certeza, números fictícios] |
| **Reclame Aqui** | Falhas no caixa (cupom não valida, atendente não sabe o fluxo), cashback que não aparece e suporte sem canal para quem não tem pedido [certeza de que existem; frequência desconhecida] |
| **CG em Dobro** (concorrente local) | Passe de R$ 99,90 por um ano, 2 por 1 uma vez por restaurante, QR sem maquininha, curadoria de influenciadoras locais, mais de 100 restaurantes em CG [certeza, A Crítica e Correio do Estado] |
| **Depoimento do Fernando** | Não conhecia o Comer Fora e associa o iFood a delivery. É cliente do CG em Dobro: gostou dos lugares, mas não voltou, porque o modelo premia a novidade |
| **3 pessoas em CG** | O Fernando, uma dona de restaurante e um configurador de iFood não conheciam o Comer Fora [certeza do relato; n = 3] |

### 2.3 Survey (27/11, 143 respostas)

Survey anônimo no Google Forms, com critérios de refutação definidos antes. Números completos em [analise-survey.md](survey/analise-survey.md). A decisão está em [decisao-survey.md](../decisoes/decisao-survey.md).

| Hipótese | Resultado | Situação |
|---|---|---|
| **H1.** Usuários do iFood não conhecem o Comer Fora | **14%** conhecem (19/133; IC 95% de 9% a 21%). Corte: 50% | Confirmada |
| **H2.** Conhecer os benefícios gera interesse | Mediana **7** (6 entre quem não conhecia). Só 27% deram 9 ou 10. Corte: 5 | Se sustenta, interesse **moderado** |
| **H3.** A barreira principal é a oferta, não a confiança | Oferta **90%** vs Confiança **15%**. Opção mais marcada: "desconto pequeno demais" 56% | Confirmada |

- Na pergunta aberta, **21 pessoas lembraram do CG em Dobro e 1 do iFood**.
- **"Desconto pequeno" é uma barreira hipotética:** a pessoa diz o que a impediria, e quase ninguém viu o desconto real. É algo a validar, não um fato.
- **Limitação:** amostra de conveniência (69% de CG, 64% com 18 a 24 anos). Vale "entre os respondentes".

---

## 3. Hipóteses de causa raiz

| # | Causa | Evidência | Situação |
|---|---|---|---|
| 1 | **O cliente não sabe que o Comer Fora existe** e associa o iFood a delivery | Survey (14% conhecem), 3 depoimentos, aba escondida | **Principal.** Confirmada |
| 2 | **O restaurante não divulga no salão** | Briefing (20% divulgam). Só 1 das 19 pessoas que conheciam soube no restaurante | Confirmada. O **porquê** está em aberto: falta de material, esquecimento, não ver retorno ou medo de dar desconto a quem viria de qualquer jeito |
| 3 | **A oferta parece fraca** (desconto, restaurantes, pratos, dias) | Survey (90% marcam alguma) | Forte, mas **hipotética**: falta mostrar o desconto real |
| 4 | **Clubes pagos ocupam o espaço** (CG em Dobro) | Lembrado por 21 contra 1; depoimento do Fernando | Concorrente forte na lembrança, mas só 3% citam "já uso outro clube" como barreira |
| 5 | **Falhas na hora de pagar e no retorno** | Reclame Aqui; 15% citam confiança no survey | Existe, mas é secundária |

**Causa raiz escolhida (26/11):** a **Descoberta**, dos dois lados. O cliente não acha o produto, e o restaurante não o mostra no salão.

---

## 4. Soluções

### 4.1 Brainstorming

| # | Alternativa | A favor | Contra |
|---|---|---|---|
| D1 | **Kit de divulgação no salão:** a IA gera display com QR, frase do garçom e post | Ataca os 20% que divulgam; barato; testável com o contato do Fernando | Não adianta se o restaurante não **quer** divulgar |
| D2 | **QR de mesa sem app:** o cliente se cadastra e ganha cupom | Pega quem já está no salão; o CG em Dobro prova que o QR funciona | Sozinho, não traz gente nova |
| D3 | **"Onde comer agora"** por geolocalização | Ataca a invisibilidade na rua | Já existe no app |
| D4 | **Do delivery para o salão:** sugere ir ao salão de um restaurante de que a pessoa já pede | Usa o histórico de pedidos, que só o iFood tem | Já existe algo parecido no app |
| D5 | **Recomendador por conversa com IA** | Fácil de demonstrar | É o que todo mundo faz e vale menos |

### 4.2 Priorização: Kit do Salão com IA + QR de mesa (D1 + D2)

- **Por que D1 + D2:** atacam as duas metades da causa raiz. O kit faz o restaurante mostrar o produto, e o QR converte quem está no salão sem exigir o app.
- **Por que não D3, D4 e D5:** D3 e D4 já existem no app [certeza, relato do Fernando; não verificado], e D5 vale menos.

```mermaid
flowchart LR
    A["Dono informa cardápio,<br/>tom e horários vazios"] --> B["IA gera o kit:<br/>display com QR,<br/>frase do garçom, post"]
    B --> C["Cliente lê o QR<br/>e se cadastra"]
    C --> D["Cupom para a próxima<br/>visita, em horário vazio"]
    D --> E["Painel do dono:<br/>leituras, cadastros, resgates"]
```

- **Usuário principal:** o dono do restaurante. O cliente usa só a página do QR.
- **Cupom na próxima visita, em horário vazio:** o restaurante não dá desconto a quem já está ali e ainda enche horário ocioso.
- **Métricas:** % de restaurantes que divulgam (ponto de partida: 20%) e % de leituras do QR que viram cadastro. No survey, 78% disseram que escaneariam, o que é um teto.
- **Riscos:**
  1. O restaurante pode não divulgar por medo de dar desconto, e não por falta de material.
  2. Exigir o app no QR derruba a conversão. Na demonstração, use cadastro por telefone.
  3. O iFood pode já ter material de salão. O diferencial é a personalização por IA, o cupom em horário vazio e o painel.

### 4.3 Em aberto

- **Como a solução responde à barreira de oferta?** Kit + QR resolvem a descoberta, mas o survey diz que, depois de conhecer, o que pesa é a oferta. Ainda não há decisão.

### 4.4 Próximos testes

1. Mostrar o desconto real de um cupom a algumas pessoas e perguntar se compensa (valida o "desconto pequeno").
2. Usar o cupom salvo num restaurante de CG: há display? O garçom ofereceu?
3. Perguntar à dona de restaurante se divulgaria e se usaria o display com QR para a próxima visita.

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 26/11/2026 | Fernando + Claude | Relatório inicial: achados, barreiras, brainstorming de soluções e plano de coleta |
| 2 | 26/11/2026 | Fernando + Claude | Seção 7: o que o CG em Dobro muda |
| 3 | 26/11/2026 | Fernando + Claude | Decisão provisória (Descoberta), solução escolhida (kit + QR) e checagem de cobertura em CG (7.6 a 7.9) |
| 4 | 27/11/2026 | Fernando + Claude | Link para a decisão do survey na seção 4 |
| 5 | 27/11/2026 | Fernando + Claude | Seção "Decisão atual" atualizada com o survey, item 7 no resumo e seção 8 (resultado do survey). Leitura do Fernando: "desconto pequeno" é barreira hipotética. Inclui o histórico de versão |
| 6 | 27/11/2026 | Fernando + Claude | Reestruturação: Introdução, Contexto (pesquisas + survey), Hipóteses de causa raiz e Soluções (brainstorming e priorização). Texto enxuto; os detalhes do survey ficam na análise. As versões anteriores estão no git |

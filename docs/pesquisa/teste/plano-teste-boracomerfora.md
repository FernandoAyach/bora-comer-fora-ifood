# BoraComerFora: revisão de riscos e plano de teste com usuários

- **Data:** 28/11/2026
- **Status:** proposta. O Fernando ainda não aprovou o plano nem os critérios de sucesso.
- **Base:** [visão de produto v5](../../descoberta/visao-produto-boracomerfora.md), [decisão do BoraComerFora v3](../../decisoes/decisao-solucao-boracomerfora.md), [spec da versão funcional v9](../../../specs/versao-funcional-boracomerfora.md) e o código em `src/` (commit `5e639f3`).
- **O que está publicado:** o Worker `bora-comer-fora-ifood` no `workers.dev`. A pessoa escreve ou fala o que quer viver, o LLM interpreta ("Entendi assim") e monta um feed de até 8 experiências a partir de 24 restaurantes reais de Campo Grande com ofertas simuladas. A pessoa curte de 1 a 3 lugares, monta o convite e o compartilha. O amigo abre o link sem login e pode abrir a explicação do Comer Fora. Não há selo, check-in nem saída para o iFood.

Rótulos de confiança: [certeza] vem do código ou de documento do repositório, [acho que sim] é inferência forte e [especulando] é palpite.

## 1. Revisão dos riscos

Vários riscos foram levantados para versões que mudaram depois. A tabela diz o que vale para o produto publicado hoje.

| Risco | Situação hoje | Por quê |
|---|---|---|
| **R1. Adoção pelo restaurante** | **Muda de forma.** Não é risco do teste | O produto não pede nada ao restaurante: o catálogo é curado à mão [certeza, spec P2]. O risco passa a ser de escala: sem adesão ao Comer Fora e sem os dados do iFood, não há ofertas reais para mostrar. Vale ouvir o contato dono de restaurante sobre isso (seção 3.3) |
| **R2. O kit chegar ao salão** | **Não se aplica** | Era do Kit + QR, que foi descartado. O iFood já entrega o kit [certeza, post de 26/11] |
| **R6. Resgate falha no caixa** | **Premissa externa**, igual antes | O teste não chega ao caixa, porque não há saída para o iFood [certeza, spec v7]. Fica declarado na apresentação |
| **R8. Canibalização** | **Fora do produto atual** | Nasceu do selo por indicação, que saiu na visão v4 [certeza, decisão v3]. Volta se o selo voltar |
| **Fraude de selos** | **Não se aplica** | Sem selo e sem check-in, não há o que fraudar. O abuso que sobra é de custo do LLM, coberto pelo rate limit de 10 buscas por minuto por IP e pelo teto de gasto na chave do OpenRouter [certeza, spec P15] |
| **Compartilhamento é hipótese** | **É o risco principal do teste** | É exatamente o que a métrica 1 mede. Ninguém ainda mandou o link para um grupo de verdade |
| **Ofertas inventadas em restaurantes reais** | **Mitigado, mas ainda é risco** | Há aviso "Dados simulados: ofertas e preços não são reais" em todas as telas, na prévia do link e na gaveta do Comer Fora [certeza, código]. Porém, num grupo de WhatsApp, o convidado pode ler só a prévia e ir ao restaurante esperando o 2 por 1 [acho que sim]. Mitigação no teste: avisar no texto de recrutamento que é um protótipo com ofertas fictícias |
| **Qualidade da interpretação do LLM** (novo) | **Risco do teste** | Se o "Entendi assim" erra, o feed perde sentido. Medir na sessão moderada (seção 3.2) |
| **Medição contaminada** (novo) | **Risco do teste** | Os testes do próprio Fernando entram na contagem [certeza, spec]. O ID de sessão é por aba, então a mesma pessoa em duas abas conta duas vezes. Um criador que abre o próprio link em outro aparelho conta como convidado [certeza, código: o navegador lembra os convites criados só localmente]. Mitigação na seção 4 |

## 2. As três métricas

As três estão explícitas na visão v5 e implementadas em `/metricas` [certeza, `src/worker/metricas.ts`].

| # | Métrica | Fórmula (como o código calcula) | Quando o evento conta |
|---|---|---|---|
| M1 | **Taxa de compartilhamento** | sessões com `convite_compartilhado` ÷ sessões com `feed_exibido` | Quando a folha nativa de compartilhar termina sem cancelar, quando a pessoa copia o link ou quando toca no botão do WhatsApp. O toque no WhatsApp conta mesmo que a mensagem não seja enviada [certeza, `PlanoDoConvite.tsx`] |
| M2 | **Conversão do link compartilhado** | sessões de convidados que abriram o convite e depois abriram o Comer Fora daquele convite ÷ sessões de convidados que abriram o convite | Aberturas feitas pelo criador, no mesmo navegador, ficam de fora |
| M3 | **Aberturas da explicação do Comer Fora** | total, separado entre "do feed" e "do convite" | Abrir a gaveta do Comer Fora |

**Definição do Fernando (28/11, 19:43):** "seria que um amigo que eu compartilhei acessou o ifood, sabe? é diferente eu ter somente a métrica de abrir". Então:
- **M3 (abertura)** é qualquer pessoa que segue para o Comer Fora. Mede interesse.
- **M2 (conversão)** é só o **amigo que chegou pelo link compartilhado** seguindo para o Comer Fora. Mede o efeito da indicação.

**Como o código já atende isso** [certeza, `metricas.ts` e `eventos.ts`]:
- **Quem compartilhou já vai no link.** Cada convite tem um ID próprio, o link é `/c/<id>`, e o evento do amigo leva esse ID. Isso cumpre o papel do `?ref=`, sem mudar código.
- **O criador já sai da conversão.** O navegador dele lembra os convites que criou, e a abertura feita por ele é marcada e excluída da M2.
- **O que ainda não fica marcado** é se o criador abrir o próprio link em *outro* aparelho: nesse caso, conta como amigo.

**Limitações assumidas pelo Fernando (28/11, 19:44):** "Essa conversão já acontece por meio do link de convite. O viés é que pode ser eu mesmo quem clicou no convite, mas fica de viés assumido. O limite de não conectar com o ifood é assumido e é limitação do desafio"
- **Viés de autoclique:** quem compartilhou pode abrir o próprio convite e inflar a M2. O código já tira esse clique quando ele acontece no mesmo navegador que criou o convite, pelo localStorage [certeza]. Sobra o caso de outro aparelho ou de uma aba anônima, que fica como viés assumido.
- **Sem integração com o iFood:** é uma limitação do desafio. O evento medido é a abertura da explicação do Comer Fora (`comer_fora_clicado`), não o acesso ao app nem o resgate. O teste vê a intenção, não o uso [certeza].

## 3. Plano de teste

Duas frentes no mesmo dia, 29/11. A moderada explica o *porquê*, e a não moderada dá os números.

### 3.1 Público e recrutamento

| Frente | Quem | Quantos | Como recrutar |
|---|---|---|---|
| **A. Moderada** | Jovens de 18 a 24 anos que usam o iFood, que é o perfil dominante do survey (64%) e da proto-persona Universitária. Se der, 1 casal, para a jornada do Casal da ocasião especial | **5 pessoas** (U1 a U5), cerca de 20 min cada | Amigos e colegas, presencial ou por videochamada com a tela compartilhada |
| **B. Não moderada** | Quem estiver nos grupos onde o survey circulou | Meta de **30 sessões com feed** e **10 convidados** abrindo convites [especulando: o mínimo para a taxa não ser decidida por 2 ou 3 pessoas] | Mensagem nos mesmos grupos de WhatsApp e Facebook do survey, com o link, a frase "é um protótipo, as ofertas são fictícias" e o pedido "se curtir, manda para quem você sairia" |
| **C. Restaurante** | O contato dono de restaurante, parceiro do iFood | 1 conversa, cerca de 15 min | Direto com ele |

Nenhum dado pessoal: os participantes são U1, U2 etc. O pedido escrito no app não é salvo nos eventos [certeza, spec]. Nas anotações, registre só o comportamento e frases sem nome.

### 3.2 Roteiro da sessão moderada (frente A)

1. **Contexto (1 min):** "É um protótipo de um produto que ajuda a decidir onde sair para comer. As ofertas são fictícias. Pense em voz alta, não existe resposta errada."
2. **Tarefa 1, a própria vontade (5 min):** "Pense numa saída que você faria este fim de semana e peça ao app." Observe sem ajudar.
   - O "Entendi assim" acertou? Conte acerto, acerto parcial ou erro. É a medida da **qualidade da interpretação**.
   - A pessoa entendeu o feed e o motivo de cada recomendação?
3. **Tarefa 2, convidar (5 min):** "Monte um convite para quem você iria." Observe se ela curte, define o plano e compartilha sem ajuda.
   - Peça que mande de verdade para um amigo, se ela topar. Isso alimenta a M2 com um convidado real.
4. **Tarefa 3, Comer Fora (3 min):** "Como você usaria o desconto deste lugar?" Ela encontra e entende a explicação do Comer Fora?
5. **Perguntas finais (5 min):**
   - "Você mandaria esse link no seu grupo? Por quê?" É o teste direto da hipótese de compartilhamento.
   - "O que você usaria hoje no lugar disto?" Respostas esperadas: Instagram, Google Maps, CG em Dobro, o próprio iFood.
   - "Você sabia que o iFood tem o Comer Fora?" É a checagem da H1 nesta amostra.
   - "De 0 a 10, quanto você usaria de novo?"
   - "O que faltou?"

**Ficha por participante** (uma linha por pessoa numa planilha): interpretação (acerto, parcial, erro), concluiu as tarefas 2 e 3 sem ajuda (sim/não), mandaria no grupo (sim/não e o motivo), nota de 0 a 10, alternativa atual e uma frase literal marcante.

### 3.3 Conversa com o dono de restaurante (frente C)

Mostre um convite aberto e a gaveta do Comer Fora. Perguntas:
1. "Se um cliente chegasse aqui por um link desses, isso faria diferença para você?"
2. "Isso te faria aderir ao Comer Fora?" É o teste do R1 na forma nova.
3. "O que te preocupa em aparecer num link desses?" Busque preço errado, oferta que ele não dá e a expectativa do cliente no caixa (R6).

É n=1 e serve como sinal qualitativo, não como prova [certeza].

### 3.4 Feedback da frente B

No fim do convite e do feed não existe hoje um pedido de feedback [certeza, código]. Duas opções, da mais barata para a mais cara:
1. **Sem código:** junto com o link nos grupos, mandar um Google Forms anônimo de 4 perguntas: "Conseguiu achar um lugar?" (sim/não), "Mandou para alguém?" (sim/não), "Usaria de novo, de 0 a 10?" e "O que faltou?" (aberta). Dá para reaproveitar o padrão do `criar-formulario.gs` do survey.
2. **Com código:** um link "Dá um feedback?" no rodapé que abre o mesmo Forms. É uma issue pequena, mas exige mexer no app.

Recomendo a 1 para o 29/11 [acho que sim].

## 4. Como medir na Cloudflare

A instrumentação já existe: os eventos ficam no D1 `bora-comer-fora-eventos` e a página `/metricas` calcula as três métricas [certeza]. Falta só isolar a janela do teste, porque `/metricas` soma tudo desde o começo, inclusive os testes do Fernando.

**Recomendado (sem mudar o código):** anote a hora de início do teste e rode a consulta só nessa janela. O `criado_em` está em UTC, então 09:00 de Campo Grande (UTC-4) equivale a 13:00 UTC.

```bash
npx wrangler d1 execute bora-comer-fora-eventos --remote --command "SELECT evento, criador, COUNT(*) AS eventos, COUNT(DISTINCT sessao) AS sessoes FROM eventos WHERE criado_em >= '2026-11-29 13:00:00' GROUP BY evento, criador"
```

Com essas contagens:
- **M1** = sessões de `convite_compartilhado` ÷ sessões de `feed_exibido`;
- **M2** = conferir pela consulta da conversão em `metricas.ts`, acrescentando o mesmo filtro de data;
- **M3** = total de `comer_fora_clicado`, separado entre com e sem convite.

**Alternativa:** tirar um print de `/metricas` antes do teste e subtrair as contagens depois. Funciona para os totais, mas as taxas precisam ser recalculadas à mão.

**Regras para não contaminar:** o Fernando não usa o link de produção durante a janela, ou usa sempre o mesmo navegador. Nos testes moderados, cada pessoa usa o próprio celular.

## 5. Critérios de sucesso

Propostos aqui para serem fechados **antes** do teste, como foi feito no survey. São todos [especulando], porque não há benchmark público para um produto assim.

| Métrica | Sucesso | Hipótese cai se |
|---|---|---|
| M1. Compartilhamento | ≥ 30% das sessões com feed compartilham | < 15% |
| M2. Conversão do link | ≥ 30% dos convidados abrem o Comer Fora | < 10% |
| M3. Aberturas do Comer Fora | Pelo menos 1 abertura para cada 3 sessões com feed, somando feed e convite | Quase ninguém abre, mesmo entre os moderados |
| Interpretação (moderada) | Acerto ou acerto parcial em ≥ 4 de 5 | ≥ 2 erros |
| "Mandaria no grupo" (moderada) | ≥ 3 de 5 dizem sim com um motivo concreto | ≤ 1 de 5 |

**Como ler:** se M1 for alta e M2 baixa, as pessoas compartilham, mas o convite não leva o amigo a se interessar pelo Comer Fora. Se M1 for baixa e a moderada disser "mandaria", há um atrito no fluxo de convite, e não falta de vontade [acho que sim].

**Limite que vai para a banca:** a amostra é de conveniência e pequena, e os dados são simulados. O teste mostra sinais de comportamento, não impacto no negócio [certeza].

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Revisão dos riscos para o produto publicado, plano de teste (moderado, não moderado e restaurante), medição na Cloudflare com janela de tempo e critérios de sucesso propostos |
| 2 | 28/11/2026 | Fernando + Claude | Definição de conversão do Fernando (amigo que chegou pelo link e seguiu para o Comer Fora), como o ID do convite cumpre o papel de ref e a lacuna da saída para o iFood |
| 3 | 28/11/2026 | Fernando + Claude | Viés de autoclique e falta de integração com o iFood registrados como limitações assumidas pelo Fernando |

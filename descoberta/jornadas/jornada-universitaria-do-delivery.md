# Jornada da Universitária do Delivery

**Proto-persona:** [A Universitária do Delivery](../proto-personas/proto-personas.md), 21 anos, estagiária meio período, mora em Campo Grande e pede iFood toda semana.

**Recorte da jornada**
- **Objetivo:** sair com os amigos na sexta sem estourar o orçamento, e decidir o lugar sem a conversa morrer no grupo.
- **Como começa o dia:** faculdade de manhã, estágio à tarde, celular na mão nos intervalos (Instagram e WhatsApp).
- **O que acontece antes:** alguém solta no grupo "bora fazer algo hoje?" e ninguém sugere lugar. O caminho padrão seria pedir delivery em casa.
- **O que acontece depois:** come com a galera, posta nos stories e volta à rotina, com o orçamento da semana ainda de pé.

## Jornada da Universitária do Delivery

```mermaid
flowchart LR
    subgraph EXC[Excitement]
        E1[Bate a vontade,<br/>falta o lugar] --> E2[Descobre o<br/>BoraComerFora]
    end
    subgraph ENT[Entry]
        N1[Conta o que está<br/>a fim de viver]
    end
    subgraph ENG[Engagement]
        G1[Explora o feed<br/>de experiências] --> G2[Confere quanto<br/>vai economizar] --> G3[Curte opções e<br/>convida a galera]
    end
    subgraph EXI[Exit]
        X1[O grupo decide<br/>pelo link] --> X2[Usa o Comer Fora<br/>no restaurante]
    end
    subgraph EXT[Extension]
        T1[Posta, indica e volta<br/>no próximo rolê]
    end
    E2 --> N1 --> G1
    G2 -.->|não compensa| G1
    G3 --> X1
    X1 -.->|ninguém topa| G1
    X2 --> T1
    T1 -.->|próxima sexta| E1

    classDef feliz fill:#c8e6c9,stroke:#2e7d32,color:#1b5e20
    classDef indeciso fill:#fff59d,stroke:#f9a825,color:#5d4037
    classDef neutro fill:#e0e0e0,stroke:#757575,color:#212121
    classDef incomodado fill:#ffcdd2,stroke:#c62828,color:#b71c1c
    class E1 incomodado
    class E2 neutro
    class N1,G1,G3,T1 feliz
    class G2,X1,X2 indeciso
```

**Humor:** 🟢 feliz · 🟡 indecisa · ⚪ neutra · 🔴 incomodada

---

### 🔴 1. Bate a vontade, falta o lugar (Excitement)
- **Descrição**: Sexta à tarde, no estágio. Alguém manda no grupo "bora fazer algo hoje?". Todo mundo quer sair, ninguém sugere um lugar, e a conversa começa a esfriar. Ela já pensa em desistir e pedir um lanche no iFood, como sempre.
- **Dores**:
    - Ninguém do grupo sabe para onde ir, e a decisão fica para a última hora
    - Medo de gastar mais do que pode numa saída que talvez nem valha a pena
    - Buscar lugar no Instagram e no Google é cansativo e não mostra preço
    - Não sabe que o iFood, que ela já usa, dá desconto para comer no restaurante
- **Sentimentos**:
    - Frustrada com o grupo que não decide
    - Ansiosa com o orçamento do mês
    - Tentada a ficar em casa pelo caminho conhecido do delivery
- **Touch points**:
    - Grupo do WhatsApp
    - Instagram (stories e perfis de restaurantes)
    - App do iFood, só na parte de delivery
- **Oportunidades**:
    - Ser a resposta pronta para o "onde a gente vai?" no momento em que a pergunta aparece no grupo
    - Mostrar que existe benefício para comer fora no app que ela já confia

### ⚪ 2. Descobre o BoraComerFora (Excitement)
- **Descrição**: Ela chega ao BoraComerFora por um link que uma amiga mandou num rolê anterior ou por um post no Instagram. Abre sem instalar nada e sem fazer login.
- **Dores**:
    - Desconfia de mais um app ou site "de recomendação"
    - Não quer criar conta nem preencher cadastro só para testar
- **Sentimentos**:
    - Curiosa, mas com o pé atrás
    - Neutra: ainda não viu valor
- **Touch points**:
    - Link no WhatsApp
    - Post ou story no Instagram
    - Tela inicial do BoraComerFora
- **Oportunidades**:
    - Entrada sem login e sem instalação, abrindo direto no navegador
    - Tela inicial que convida a contar uma vontade, e não parece um buscador de restaurante
    - Deixar claro logo de cara que é do ecossistema do iFood, para emprestar a confiança que ela já tem

### 🟢 3. Conta o que está a fim de viver (Entry)
- **Descrição**: Ela toca no atalho "🍻 Com os amigos" e fala no microfone: "quero um lugar barato pra comer com a galera hoje, uns 40 reais cada, perto da faculdade". O produto mostra o que entendeu (comida, experiência, orçamento, companhia, horário e localização).
- **Dores**:
    - Não sabe direito o que quer, só sabe quanto pode gastar
    - Montar filtro por filtro daria preguiça
    - Receio de o sistema entender errado o pedido
- **Sentimentos**:
    - Aliviada por só precisar falar, como num áudio de WhatsApp
    - Surpresa quando o "Entendi assim" acerta o orçamento e a companhia
- **Touch points**:
    - Campo de texto e botão de voz
    - Atalhos de momento
    - Tela "Entendi assim" com as dimensões extraídas
- **Oportunidades**:
    - Tratar o orçamento por pessoa como dimensão principal para esse perfil
    - Permitir corrigir o "Entendi assim" com um toque, sem refazer o pedido
    - Sugerir exemplos de pedido para quem não sabe o que dizer

### 🟢 4. Explora o feed de experiências (Engagement)
- **Descrição**: Ela rola o feed em tela cheia, uma experiência por tela, como no TikTok. Cada tela mostra foto, a narrativa do lugar, as tags, o preço por pessoa, a distância e o porquê de combinar com o pedido.
- **Dores**:
    - Fotos bonitas que não batem com o lugar de verdade
    - Opções que não cabem no orçamento aparecendo no meio
    - Recomendação sem explicação parece propaganda
- **Sentimentos**:
    - Engajada: o formato é o mesmo que ela já usa todo dia
    - Animada ao ver lugares que não conhecia na própria cidade
- **Touch points**:
    - Feed vertical em tela cheia
    - Bloco "Por que combina"
    - Botão de ver no mapa
- **Oportunidades**:
    - Ordenar primeiro pela compatibilidade com a intenção e só depois usar a oferta para desempatar
    - Fotos reais e avaliações para diminuir a desconfiança
    - Esconder ou rebaixar o que estoura o orçamento informado

### 🟡 5. Confere quanto vai economizar (Engagement)
- **Descrição**: Antes de curtir, ela olha o benefício do Comer Fora de cada opção. Quer saber, em reais, se compensa sair em vez de pedir delivery.
- **Dores**:
    - Acha que o desconto vai ser pequeno demais para fazer diferença
    - Percentual não diz nada: ela pensa em "quanto sai no fim"
    - Dúvida se o desconto tem regra escondida (valor mínimo, dia da semana, horário)
- **Sentimentos**:
    - Desconfiada, fazendo conta de cabeça
    - Indecisa entre sair e ficar em casa
- **Touch points**:
    - Selo do benefício do Comer Fora em cada experiência
    - Detalhe das regras da oferta
- **Oportunidades**:
    - Mostrar a economia em reais por pessoa ("você economiza R$ 12")
    - Comparar com o delivery equivalente ("sai mais barato que pedir em casa")
    - Deixar as regras da oferta visíveis antes da decisão, sem letra miúda

### 🟢 6. Curte opções e convida a galera (Engagement)
- **Descrição**: Ela curte duas ou três opções e toca em "Convidar para o rolê". O link mostra o plano (dia, horário, orçamento, tamanho do grupo) e as opções escolhidas, e ela manda no grupo do WhatsApp.
- **Dores**:
    - Ter que explicar de novo cada opção no grupo
    - Medo de sugerir e ninguém gostar
- **Sentimentos**:
    - Confiante por chegar no grupo com um plano pronto
    - Orgulhosa de ser quem "resolveu" o rolê
- **Touch points**:
    - Botão curtir (❤️) na barra lateral
    - Botão "Convidar para o rolê"
    - Prévia do link no WhatsApp
- **Oportunidades**:
    - Prévia do link bonita no WhatsApp, com preço por pessoa e economia à vista
    - O link como loop de aquisição: cada convite leva novas pessoas ao produto

### 🟡 7. O grupo decide pelo link (Exit)
- **Descrição**: Os amigos abrem o link sem instalar nada e veem as opções. No MVP a escolha ainda acontece na conversa do grupo; na segunda etapa os amigos votam direto no link.
- **Dores**:
    - Gente que visualiza e não responde
    - Cada amigo com um orçamento diferente
    - A decisão se arrasta até a hora de sair
- **Sentimentos**:
    - Ansiosa esperando as respostas
    - Indecisa quando o grupo se divide entre duas opções
- **Touch points**:
    - Link do rolê aberto pelos amigos
    - Grupo do WhatsApp
    - Votação no link (segunda etapa)
- **Oportunidades**:
    - Votação no link, sem login, com resultado visível para todos
    - Prazo de decisão no convite ("decide até as 19h")
    - Se ninguém topar, voltar ao feed com o mesmo pedido, sem começar do zero

### 🟡 8. Usa o Comer Fora no restaurante (Exit)
- **Descrição**: Decidido o lugar, ela segue para o fluxo do Comer Fora no app do iFood, vai com a galera ao restaurante e usa o benefício na hora de pagar.
- **Dores**:
    - Não sabe como o resgate funciona no caixa
    - Medo do cupom não validar na frente dos amigos
    - Garçom ou caixa que não conhece o Comer Fora
- **Sentimentos**:
    - Insegura até o desconto aparecer na conta
    - Aliviada quando o valor final bate com o que viu no feed
- **Touch points**:
    - Fluxo do Comer Fora no app do iFood
    - Restaurante (garçom e caixa)
    - Conta final
- **Oportunidades**:
    - Passo a passo curto do resgate antes de sair de casa
    - Mostrar o valor economizado ao final, para fixar que valeu a pena
    - Depende do iFood: garantir que o resgate funcione no caixa (premissa externa)

### 🟢 9. Posta, indica e volta no próximo rolê (Extension)
- **Descrição**: Ela posta a foto do rolê nos stories e conta para os amigos quanto economizou. Na sexta seguinte, quando o grupo pergunta "onde a gente vai?", ela já lembra do BoraComerFora, e do iFood, para sair e não só para pedir.
- **Dores**:
    - Esquecer do produto até a próxima vez que bater a vontade
    - Ter que refazer o pedido do zero em todo rolê
- **Sentimentos**:
    - Satisfeita: a saída coube no bolso e foi divertida
    - Com vontade de repetir e de indicar
- **Touch points**:
    - Stories no Instagram
    - Grupo do WhatsApp
    - Link do rolê anterior
- **Oportunidades**:
    - Card de compartilhamento com a economia do rolê, pronto para os stories
    - Lembrar o último pedido e os lugares curtidos, ainda sem login
    - Medir a expansão de comportamento: quem chegou pelo convite e quem voltou num segundo rolê

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Primeira versão da jornada da Universitária do Delivery, com 9 etapas no framework 5E e humor por cores |

# Jornada do Home Office que Precisa Arejar

**Proto-persona:** [O Home Office que Precisa Arejar](../proto-personas/proto-personas.md), 35 anos, desenvolvedor de software em home office, vive em união estável e às vezes sai para almoçar só para mudar de ambiente.

**Recorte da jornada**
- **Objetivo:** almoçar fora perto de casa, num lugar diferente dos de sempre, sem estourar o intervalo e sem gastar muito mais que pedindo delivery.
- **Como começa o dia:** acorda, café, e às 9h já está na daily. A manhã passa entre código, reuniões e mensagens no Slack, sem sair do apartamento.
- **O que acontece antes:** perto do meio-dia ele está cansado da mesma tela e da mesma sala. A opção padrão é abrir o iFood e pedir o de sempre.
- **O que acontece depois:** volta para casa antes da reunião das 13h30 e encara a tarde com a cabeça mais leve.

## Jornada do Home Office que Precisa Arejar

```mermaid
flowchart LR
    subgraph EXC[Excitement]
        E1[Bate o cansaço<br/>da mesma sala] --> E2[Descobre o<br/>BoraComerFora]
    end
    subgraph ENT[Entry]
        N1[Diz o que quer<br/>em poucos segundos]
    end
    subgraph ENG[Engagement]
        G1[Rola o feed<br/>contra o relógio] --> G2[Escolhe e vê<br/>vantagem e caminho]
    end
    subgraph EXI[Exit]
        X1[Vai a pé e usa<br/>o Comer Fora] --> X2[Volta ao<br/>trabalho arejado]
    end
    subgraph EXT[Extension]
        T1[Lembra do produto<br/>no próximo dia travado]
    end
    E2 --> N1 --> G1
    G2 -.->|nada perto| E1
    G2 -.->|dia livre a dois| C1[Convida quem<br/>mora com ele]
    C1 -.-> X1
    G2 --> X1
    X2 --> T1
    T1 -.->|outro dia| E1

    classDef feliz fill:#c8e6c9,stroke:#2e7d32,color:#1b5e20
    classDef indeciso fill:#fff59d,stroke:#f9a825,color:#5d4037
    classDef neutro fill:#e0e0e0,stroke:#757575,color:#212121
    classDef incomodado fill:#ffcdd2,stroke:#c62828,color:#b71c1c
    class E1 incomodado
    class E2,T1,C1 neutro
    class N1,G2,X2 feliz
    class G1,X1 indeciso
```

**Humor:** 🟢 feliz · 🟡 indeciso · ⚪ neutro · 🔴 incomodado

O convite (linha tracejada) é um desvio, não o caminho principal: na maioria dos dias ele almoça sozinho.

---

### 🔴 1. Bate o cansaço da mesma sala (Excitement)
- **Descrição**: Fim da manhã, depois de três horas de tela e duas reuniões. Ele sente que precisa sair de casa, mas tem pouco mais de uma hora de intervalo. Os dois ou três lugares de sempre já cansaram, e pedir o mesmo delivery parece mais um dia igual.
- **Dores**:
    - Isolamento do home office: passa o dia inteiro sem sair do apartamento
    - Intervalo curto, que não deixa espaço para procurar lugar novo
    - Só conhece os mesmos lugares perto de casa
    - Acha que não existe desconto para almoço, então nem procura
- **Sentimentos**:
    - Entediado com a rotina
    - Cansado mentalmente, sem energia para pesquisar
    - Tentado a pedir delivery pelo caminho mais fácil
- **Touch points**:
    - Slack e agenda do trabalho
    - App do iFood, na parte de delivery
    - Google Maps, quando procura algo por perto
- **Oportunidades**:
    - Ser a saída rápida para o "preciso sair daqui" do meio-dia
    - Mostrar que existe vantagem para almoçar no salão, no ecossistema que ele já usa

### ⚪ 2. Descobre o BoraComerFora (Excitement)
- **Descrição**: Ele chega ao BoraComerFora por um link: um colega mandou no canal de "almoço" do Slack, ou quem mora com ele mandou no WhatsApp. Abre no navegador do celular, sem instalar nada e sem login.
- **Dores**:
    - Desconfia de mais uma ferramenta que vai tomar tempo
    - Não quer criar conta só para resolver um almoço
- **Sentimentos**:
    - Curioso, mas cético
    - Neutro: ainda não viu valor
- **Touch points**:
    - Link no Slack ou no WhatsApp
    - Tela inicial do BoraComerFora
- **Oportunidades**:
    - Entrada sem login e sem instalação, abrindo direto no navegador
    - Prévia do link que já diga para que serve ("ache um almoço diferente perto de você")
    - Deixar claro que é do ecossistema do iFood, para emprestar a confiança que ele já tem

### 🟢 3. Diz o que quer em poucos segundos (Entry)
- **Descrição**: Ele toca no atalho "🌳 Sair da rotina" e fala no microfone, já calçando o tênis: "almoço rápido perto de casa, algo diferente, até uns 45 reais, preciso voltar até 13h30". O "Entendi assim" mostra comida em aberto, experiência rápida e tranquila, orçamento, companhia (sozinho), horário (agora) e localização (perto de mim).
- **Dores**:
    - Não sabe o que quer comer, só sabe que quer sair
    - Montar filtros tomaria o tempo que ele não tem
    - Receio de receber opções longe ou fechadas
- **Sentimentos**:
    - Aliviado por resolver com uma frase
    - Satisfeito quando o produto entende que o tempo é a restrição principal
- **Touch points**:
    - Botão de voz e campo de texto
    - Atalhos de momento
    - Tela "Entendi assim"
- **Oportunidades**:
    - Tratar tempo disponível e distância como dimensões principais para esse perfil
    - Usar o horário atual e o funcionamento para mostrar só o que está aberto agora
    - Lembrar da localização de casa para o próximo uso, sem login

### 🟡 4. Rola o feed contra o relógio (Engagement)
- **Descrição**: Ele rola o feed em tela cheia, uma experiência por tela. Em cada uma olha primeiro a distância a pé e o tempo de espera, e só depois a foto e a narrativa.
- **Dores**:
    - Cada tela rolada é tempo a menos de almoço
    - Opções bonitas, mas longe demais para o intervalo
    - Sem tempo de espera, não sabe se vai dar para voltar a tempo
- **Sentimentos**:
    - Interessado em ver lugares que não conhecia no próprio bairro
    - Indeciso, com o relógio na cabeça
- **Touch points**:
    - Feed vertical em tela cheia
    - Bloco "Por que combina"
    - Tags de distância e preço por pessoa
- **Oportunidades**:
    - Destacar no topo de cada tela a distância a pé e o tempo estimado ("8 min a pé, prato sai em 15")
    - Para quem tem pressa, colocar as melhores opções nas três primeiras telas
    - Tags como "almoço rápido", "dá para ir sozinho" e "prato do dia"

### 🟢 5. Escolhe e vê vantagem e caminho (Engagement)
- **Descrição**: Ele para numa opção a 8 minutos a pé, com prato executivo e benefício do Comer Fora. Confere quanto economiza, abre no mapa e decide. Num dia em que quem mora com ele também está livre, ele curte a opção e manda o convite pelo WhatsApp.
- **Dores**:
    - Dúvida se o benefício vale no almoço de dia útil ou só em horários específicos
    - Não quer descobrir a regra do desconto só no caixa
- **Sentimentos**:
    - Decidido e satisfeito por ter resolvido rápido
    - Animado com a ideia de conhecer um lugar novo
- **Touch points**:
    - Selo do benefício do Comer Fora com as regras
    - Botão de ver no mapa
    - Botão curtir e "Convidar para o rolê" (no desvio a dois)
- **Oportunidades**:
    - Mostrar a economia em reais e compará-la com o delivery equivalente
    - Deixar visível se a oferta vale no almoço de dia útil
    - Botão "ir agora" que abre a rota a pé direto

### 🟡 6. Vai a pé e usa o Comer Fora (Exit)
- **Descrição**: Ele segue para o fluxo do Comer Fora no app do iFood, vai a pé ao restaurante, almoça e usa o benefício ao pagar, de olho no horário.
- **Dores**:
    - Fila ou demora no prato que aperta a volta
    - Não sabe como o resgate funciona no caixa
    - Medo de perder tempo se o atendente não conhecer o Comer Fora
- **Sentimentos**:
    - Inseguro com o resgate e com o relógio
    - Aliviado quando o desconto entra e a conta fecha rápido
- **Touch points**:
    - Fluxo do Comer Fora no app do iFood
    - Restaurante (atendente e caixa)
    - Conta final
- **Oportunidades**:
    - Passo a passo curto do resgate antes de sair de casa
    - Resgate que não acrescente tempo ao pagamento
    - Depende do iFood: garantir que o resgate funcione no caixa (premissa externa)

### 🟢 7. Volta ao trabalho arejado (Exit)
- **Descrição**: Ele volta para casa antes das 13h30, com a cabeça mais leve, e vê o valor economizado no app. O almoço coube no intervalo e custou perto do que custaria um delivery.
- **Dores**:
    - Esquecer de anotar o lugar se quiser voltar
- **Sentimentos**:
    - Renovado para a tarde
    - Satisfeito por ter saído da rotina sem atrasar nada
- **Touch points**:
    - Resumo do almoço com a economia
    - Agenda do trabalho
- **Oportunidades**:
    - Mostrar ao final quanto economizou e quanto tempo levou, para fixar que valeu a pena
    - Guardar o lugar como curtido sem pedir login

### ⚪ 8. Lembra do produto no próximo dia travado (Extension)
- **Descrição**: Na semana seguinte, no próximo dia de cansaço, ele lembra do BoraComerFora e quer outro lugar novo por perto. O hábito ainda está se formando: em dia de chuva ou de agenda apertada, o delivery ganha.
- **Dores**:
    - Esquecer do produto e voltar ao automático do delivery
    - Receber de novo as mesmas opções
    - Chuva e dias corridos que cortam o almoço fora
- **Sentimentos**:
    - Neutro: gostou, mas o hábito ainda não se formou
    - Curioso para conhecer mais lugares no bairro
- **Touch points**:
    - Link salvo ou atalho na tela inicial do celular
    - Canal de almoço no Slack
    - App do iFood
- **Oportunidades**:
    - Variar as recomendações para não repetir os lugares já visitados
    - Sugerir adicionar o atalho na tela inicial do celular
    - Indicar no Slack para colegas que também estão em home office no bairro
    - Medir quem volta num segundo almoço e se o almoço fora substituiu um delivery

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Primeira versão da jornada do Home Office que Precisa Arejar, com 8 etapas no framework 5E, humor por cores e o convite a dois como desvio |

# Jornada do Caçador de 2 por 1

**Proto-persona:** [O Caçador de 2 por 1](../proto-personas/proto-personas.md), 29 anos, analista de marketing, solteiro, tem o passe anual do CG em Dobro e usa para conhecer restaurantes novos.

**Recorte da jornada**
- **Objetivo:** conhecer um restaurante bom sem pagar o preço cheio e, de preferência, ter um motivo para voltar aos lugares de que gostou, sem pagar mais um clube.
- **Como começa o dia:** acorda, rola o Instagram ainda na cama, vê os stories das influenciadoras de gastronomia da cidade e vai para o escritório.
- **O que acontece antes:** vê um restaurante num story, confere no app do clube e descobre que já usou o benefício ali, ou que o lugar não participa.
- **O que acontece depois:** janta com um amigo ou num encontro, posta o prato e marca o restaurante, e já pensa no próximo lugar.

## Jornada do Caçador de 2 por 1

```mermaid
flowchart LR
    subgraph EXC[Excitement]
        E1[Quer voltar, mas<br/>pagaria cheio] --> E2[Descobre o<br/>BoraComerFora]
    end
    subgraph ENT[Entry]
        N1[Conta a vontade<br/>da semana]
    end
    subgraph ENG[Engagement]
        G1[Explora o feed<br/>de experiências] --> G2[Compara com<br/>o clube] --> G3[Curte e chama<br/>a companhia]
    end
    subgraph EXI[Exit]
        X1[Usa o Comer Fora<br/>no restaurante]
    end
    subgraph EXT[Extension]
        T1[Posta, indica e<br/>repensa o clube]
    end
    E2 --> N1 --> G1
    G2 -.->|o clube ganha| E1
    G3 --> X1 --> T1
    T1 -.->|próxima vontade| N1

    classDef feliz fill:#c8e6c9,stroke:#2e7d32,color:#1b5e20
    classDef indeciso fill:#fff59d,stroke:#f9a825,color:#5d4037
    classDef neutro fill:#e0e0e0,stroke:#757575,color:#212121
    classDef incomodado fill:#ffcdd2,stroke:#c62828,color:#b71c1c
    class E1 incomodado
    class E2 neutro
    class N1,G1,G3,T1 feliz
    class G2,X1 indeciso
```

**Humor:** 🟢 feliz · 🟡 indeciso · ⚪ neutro · 🔴 incomodado

---

### 🔴 1. Quer voltar, mas pagaria cheio (Excitement)
- **Descrição**: Quarta à noite, ele vê no Instagram um prato novo de um japonês onde foi pelo clube há três meses. Adorou o lugar, mas o 2 por 1 já foi usado e voltar significa pagar o preço cheio. Os restaurantes bons do clube perto dele também já foram visitados.
- **Dores**:
    - O benefício do clube vale uma vez por restaurante, então ele nunca volta aos lugares de que gostou
    - Escolhe onde comer pela lista do clube, e não pelo restaurante que quer
    - Já pagou o passe anual e não quer mais uma mensalidade
- **Sentimentos**:
    - Frustrado por gostar de um lugar e não voltar
    - Incomodado com a sensação de que "já gastou" o clube
- **Touch points**:
    - Stories das influenciadoras locais de gastronomia
    - App do CG em Dobro
    - Perfil do restaurante no Instagram
- **Oportunidades**:
    - Dar uma volta com desconto aos lugares de que ele gostou: o benefício do Comer Fora é outro, e não o que ele já usou no clube
    - Ser uma alternativa gratuita ao clube, dentro do iFood

### ⚪ 2. Descobre o BoraComerFora (Excitement)
- **Descrição**: Uma influenciadora que ele segue posta um jantar e comenta que achou o lugar pelo BoraComerFora, com o benefício do Comer Fora. Ele toca no link, desconfiado: "quanto custa? é mais um clube?". Abre sem instalar nada e sem login.
- **Dores**:
    - Desconfia de mais um clube ou de uma assinatura escondida
    - Não associa o iFood a comer no salão
- **Sentimentos**:
    - Curioso pela indicação de quem ele segue
    - Cético, procurando a pegadinha
- **Touch points**:
    - Story ou post de influenciadora no Instagram
    - Link na bio ou no story
    - Tela inicial do BoraComerFora
- **Oportunidades**:
    - Deixar claro logo na entrada que é gratuito e sem mensalidade
    - Parcerias com influenciadoras locais como canal de entrada
    - Mostrar que é do iFood e que o benefício é do Comer Fora

### 🟢 3. Conta a vontade da semana (Entry)
- **Descrição**: Ele escreve: "quero jantar num lugar bom esta semana com um amigo, japonês ou algo diferente, até R$ 80 por pessoa, perto do centro". O "Entendi assim" mostra a comida, a experiência, o orçamento, a companhia, o horário e a localização.
- **Dores**:
    - Está acostumado a partir da lista de quem tem desconto, e não da própria vontade
    - Quer ver lugares novos e os que já conhece, e o produto não sabe onde ele já foi
- **Sentimentos**:
    - Surpreso por começar pela vontade, e não pela lista de descontos
    - Animado com a ideia de achar algo que o clube não tem
- **Touch points**:
    - Campo de texto e botão de voz
    - Atalhos de momento
    - Tela "Entendi assim"
- **Oportunidades**:
    - Aceitar "quero voltar no lugar X" como pedido válido e mostrar se ainda há um benefício que ele não usou ali
    - Opção para marcar "já conheço", que ajuda a separar o novo do conhecido
    - Exemplos de pedido que mostrem o oposto do clube: "você escolhe o lugar, a gente mostra a vantagem"

### 🟢 4. Explora o feed de experiências (Engagement)
- **Descrição**: Ele rola o feed em tela cheia. Encontra lugares que ainda não conhecia e também o japonês do story, agora com o benefício do Comer Fora. Cada tela mostra foto, narrativa, tags, preço, distância, benefício e o porquê de combinar.
- **Dores**:
    - Lugares que ele já conhece misturados aos novos, sem distinção
    - Medo de a recomendação ser só quem paga para aparecer
- **Sentimentos**:
    - Engajado: o formato é o mesmo do Instagram e do TikTok que ele já usa
    - Animado ao ver um lugar de que gostou com benefício
- **Touch points**:
    - Feed vertical em tela cheia
    - Bloco "Por que combina"
    - Fotos e avaliações
- **Oportunidades**:
    - Ranking pela compatibilidade com a vontade, e não pelo tamanho do desconto, para não ficar igual ao clube
    - Selo "benefício novo para você" quando há um benefício do Comer Fora que ele ainda não usou, mesmo num lugar que já conhece pelo clube
    - Mostrar o que as influenciadoras locais acharam do lugar

### 🟡 5. Compara com o clube (Engagement)
- **Descrição**: Antes de decidir, ele faz a conta que sempre faz: o 2 por 1 do clube contra o benefício do Comer Fora. Num lugar novo, o clube pode sair melhor. No lugar a que ele quer voltar, só o Comer Fora tem vantagem.
- **Dores**:
    - Percentual e regras diferentes entre clube e Comer Fora dificultam a comparação
    - O 2 por 1 parece sempre maior que qualquer desconto
    - Dúvida se o benefício tem valor mínimo, dia ou horário
    - O benefício do Comer Fora também vale uma vez: se gastar agora, a próxima volta sai cheia
- **Sentimentos**:
    - Indeciso, fazendo conta de cabeça
    - Desconfiado de que o desconto é pequeno
- **Touch points**:
    - Selo do benefício do Comer Fora com as regras
    - App do CG em Dobro, aberto ao lado
- **Oportunidades**:
    - Mostrar a economia em reais para a mesa, e não só o percentual
    - Destacar o que o clube não oferece: sem mensalidade e com um benefício a mais nos lugares onde ele já usou o clube
    - Ajudar a decidir onde gastar cada benefício: o clube no lugar novo, o Comer Fora no lugar a que ele quer voltar
    - Não competir pelo maior desconto, e sim pela vontade atendida

### 🟢 6. Curte e chama a companhia (Engagement)
- **Descrição**: Ele curte o japonês e mais duas opções novas e toca em "Convidar para o rolê". Manda o link para um amigo, ou para quem ele vai encontrar, no WhatsApp. Ele está acostumado a ter sempre alguém para dividir o 2 por 1, então chamar companhia já faz parte do hábito.
- **Dores**:
    - O amigo também é do clube e quer usar o benefício dele
    - Ter que explicar que o desconto agora é do iFood, e não do clube
- **Sentimentos**:
    - Confiante por chegar com opções prontas
    - Curioso para ver a reação do amigo
- **Touch points**:
    - Botão curtir (❤️)
    - Botão "Convidar para o rolê"
    - Prévia do link no WhatsApp
- **Oportunidades**:
    - Prévia do link com a economia em reais e o "grátis, sem clube"
    - O convite como loop de aquisição entre caçadores de desconto, que sempre saem acompanhados

### 🟡 7. Usa o Comer Fora no restaurante (Exit)
- **Descrição**: Ele segue para o fluxo do Comer Fora no app do iFood, janta com o amigo no japonês e usa o benefício na hora de pagar. É a primeira vez que usa o iFood no salão, e ele compara tudo com o resgate do clube, que já conhece bem.
- **Dores**:
    - Fluxo novo, diferente do que ele já domina no clube
    - Medo de o atendente não conhecer o Comer Fora
    - Dúvida se dá para usar o clube e o Comer Fora na mesma conta
- **Sentimentos**:
    - Inseguro com o primeiro resgate
    - Satisfeito quando o desconto entra num lugar onde o clube não ajudaria mais
- **Touch points**:
    - Fluxo do Comer Fora no app do iFood
    - Restaurante (garçom e caixa)
    - Conta final
- **Oportunidades**:
    - Passo a passo curto do resgate antes de chegar
    - Mostrar ao final a economia em reais
    - Depende do iFood: garantir que o resgate funcione no caixa e deixar claro se acumula com outros descontos

### 🟢 8. Posta, indica e repensa o clube (Extension)
- **Descrição**: Ele posta o prato e marca o restaurante. Conta para os amigos que voltou ao japonês com desconto e sem pagar clube nenhum. Quando o passe anual estiver perto de vencer, ele vai pensar duas vezes antes de renovar.
- **Dores**:
    - O benefício do Comer Fora no japonês já foi usado: a próxima volta sai pelo preço cheio, como no clube
    - O hábito de partir da lista do clube ainda é forte
    - Esquecer do BoraComerFora quando abre o app do clube
- **Sentimentos**:
    - Satisfeito por ter voltado a um lugar de que gostou
    - Animado para indicar aos amigos e seguidores
- **Touch points**:
    - Instagram (stories e marcação do restaurante)
    - Grupo de amigos no WhatsApp
    - App do CG em Dobro, na hora de renovar
- **Oportunidades**:
    - Card de compartilhamento com o prato e a economia, pronto para os stories
    - Lembrar os lugares curtidos e avisar quando um deles ganhar um benefício novo, que ele ainda não usou (depende das campanhas do restaurante e do iFood)
    - Medir se ele voltou a um restaurante que já conhecia e se voltou de novo depois que o benefício acabou

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Primeira versão da jornada do Caçador de 2 por 1, com 8 etapas no framework 5E, humor por cores e a comparação com o clube como ponto de decisão |
| 2 | 28/11/2026 | Fernando + Claude | O mesmo benefício não pode ser usado duas vezes: a volta com desconto vale uma vez (o benefício do Comer Fora é diferente do que ele já usou no clube); saem as menções a "sem limite de uma visita" e entra o aviso de benefício novo nos lugares curtidos |

# Jornada do Casal da Ocasião Especial

**Proto-persona:** [O Casal da Ocasião Especial](../proto-personas/proto-personas.md), em média 31 anos. Ela é enfermeira e ele é vendedor, são casados, têm uma filha pequena e saem para comer em ocasiões especiais.

**Recorte da jornada**
- **Objetivo:** comemorar o aniversário de casamento num lugar que combine com a ocasião, sabendo antes quanto vai custar a noite inteira, e sair mais vezes sem estourar o orçamento da família.
- **Como começa o dia:** ela sai cedo para o plantão, ele leva a filha para a escola e segue para as visitas a clientes. Os dois se falam pelo WhatsApp ao longo do dia.
- **O que acontece antes:** a data se aproxima e um dos dois lembra no WhatsApp: "a gente vai fazer alguma coisa sábado?". Começa a pesquisa de lugares no Instagram e nas avaliações, quase sempre sem saber o preço final.
- **O que acontece depois:** voltam para casa com fotos da noite e com a sensação de que dá para sair mais vezes, e não só em data especial.

## Jornada do Casal da Ocasião Especial

```mermaid
flowchart LR
    subgraph EXC[Excitement]
        E1[A data especial<br/>se aproxima] --> E2[Descobre o<br/>BoraComerFora]
    end
    subgraph ENT[Entry]
        N1[Conta a ocasião<br/>que quer viver]
    end
    subgraph ENG[Engagement]
        G1[Explora o feed<br/>de experiências] --> G2[Calcula o custo<br/>total da noite] --> G3[Curte opções e<br/>manda para o outro]
    end
    subgraph EXI[Exit]
        X1[Decidem a dois<br/>e se organizam] --> X2[Vivem a noite e usam<br/>o Comer Fora]
    end
    subgraph EXT[Extension]
        T1[Compartilham e saem<br/>mais vezes]
    end
    E2 --> N1 --> G1
    G2 -.->|ficou caro| G1
    G3 --> X1
    X1 -.->|o outro não gostou| G1
    X2 --> T1
    T1 -.->|próximo sábado diferente| E1

    classDef feliz fill:#c8e6c9,stroke:#2e7d32,color:#1b5e20
    classDef indeciso fill:#fff59d,stroke:#f9a825,color:#5d4037
    classDef neutro fill:#e0e0e0,stroke:#757575,color:#212121
    classDef incomodado fill:#ffcdd2,stroke:#c62828,color:#b71c1c
    class G2 incomodado
    class E2 neutro
    class N1,G1,G3,X2,T1 feliz
    class E1,X1 indeciso
```

**Humor:** 🟢 felizes · 🟡 indecisos · ⚪ neutros · 🔴 incomodados

---

### 🟡 1. A data especial se aproxima (Excitement)
- **Descrição**: Faltam dez dias para o aniversário de casamento. Os dois querem comemorar fora, mas lembram da última vez: a conta com bebida, os 10% e o estacionamento passou muito do esperado. Ficam entre sair e fazer algo em casa com delivery.
- **Dores**:
    - A conta final sempre passa do que imaginavam
    - Saem menos do que gostariam por causa do custo
    - Precisam pensar na filha: levar junto ou arrumar com quem ela fique
    - Pesquisar lugar novo toma tempo que a rotina de plantão e visitas não deixa
- **Sentimentos**:
    - Animados com a data
    - Receosos com o orçamento do mês
    - Indecisos entre sair e ficar em casa
- **Touch points**:
    - Conversa do casal no WhatsApp
    - Instagram e avaliações no Google
    - App do iFood, na parte de delivery
- **Oportunidades**:
    - Ser o lugar onde o casal planeja a ocasião com antecedência, e não só uma busca de última hora
    - Mostrar que existe benefício para comer no restaurante no app que eles já usam

### ⚪ 2. Descobre o BoraComerFora (Excitement)
- **Descrição**: Uma amiga manda o link do BoraComerFora no grupo da família depois de um jantar ("achei por aqui, valeu muito"). Ela abre no intervalo do plantão, sem instalar nada e sem login.
- **Dores**:
    - Desconfiam de recomendação que pode ser só propaganda
    - Pouco tempo e paciência para testar ferramenta nova
- **Sentimentos**:
    - Curiosos pela indicação de alguém de confiança
    - Neutros: ainda não viram valor
- **Touch points**:
    - Link no grupo da família ou de amigos no WhatsApp
    - Tela inicial do BoraComerFora
- **Oportunidades**:
    - Entrada sem login e sem instalação, direto no navegador
    - Aproveitar a indicação de amigos e familiares, que é como eles já decidem
    - Deixar claro que é do ecossistema do iFood, para emprestar a confiança que eles já têm

### 🟢 3. Conta a ocasião que quer viver (Entry)
- **Descrição**: Ela toca no atalho "❤️ Encontro a dois" e escreve: "jantar de aniversário de casamento no sábado, lugar bonito e tranquilo, que aceite criança, até uns R$ 250 com tudo". O "Entendi assim" mostra a experiência (romântica, para família), o orçamento total, a companhia (casal e filha), o horário (sábado à noite) e a localização.
- **Dores**:
    - O pedido mistura duas coisas: romântico e com criança
    - Receio de o sistema ignorar o "com tudo" do orçamento
    - Medo de receber opções para hoje, e não para sábado
- **Sentimentos**:
    - Aliviados por descrever a ocasião do jeito que falariam para uma amiga
    - Confiantes quando o "Entendi assim" pega a data e a filha
- **Touch points**:
    - Atalhos de momento
    - Campo de texto e botão de voz
    - Tela "Entendi assim"
- **Oportunidades**:
    - Entender datas futuras ("sábado", "dia 12") e checar o funcionamento nesse dia
    - Tratar "com criança" como uma restrição, e não só uma preferência
    - Aceitar o orçamento total da saída, e não só por pessoa

### 🟢 4. Explora o feed de experiências (Engagement)
- **Descrição**: Ela rola o feed em tela cheia. Cada experiência mostra foto do ambiente, narrativa ("varanda arborizada, cardápio infantil, mesas afastadas"), tags, preço, distância, benefício do Comer Fora e o porquê de combinar com a ocasião.
- **Dores**:
    - Fotos que não mostram o ambiente de verdade
    - Lugares bonitos que não têm estrutura para criança
- **Sentimentos**:
    - Encantados com lugares que não conheciam
    - Empolgados imaginando a noite
- **Touch points**:
    - Feed vertical em tela cheia
    - Bloco "Por que combina"
    - Fotos e avaliações
- **Oportunidades**:
    - Dar peso ao ambiente na narrativa, porque eles escolhem pelo ambiente tanto quanto pela comida
    - Tags práticas para família: "cardápio infantil", "espaço kids", "estacionamento"
    - Fotos reais de clientes e avaliações recentes

### 🔴 5. Calcula o custo total da noite (Engagement)
- **Descrição**: Antes de curtir, eles querem saber quanto a noite vai custar de verdade. O preço por pessoa ajuda, mas falta somar bebida, sobremesa, os 10% e o estacionamento.
- **Dores**:
    - Custos que só aparecem no fim: taxa de serviço, estacionamento, couvert
    - Já cortam bebida e sobremesa para controlar a conta
    - Não sabem se o benefício do Comer Fora vale no sábado à noite
- **Sentimentos**:
    - Incomodados com a conta que nunca fecha com o planejado
    - Frustrados quando o lugar mais bonito estoura o orçamento
- **Touch points**:
    - Preço por pessoa e selo do benefício do Comer Fora
    - Regras da oferta
    - Informações do restaurante (estacionamento, taxa de serviço)
- **Oportunidades**:
    - Estimativa do custo total da saída para o grupo, com 10% e estacionamento
    - Mostrar a economia do Comer Fora em reais sobre esse total
    - Deixar claro se a oferta vale no dia e no horário escolhidos
    - Se ficar caro, voltar ao feed com opções que caibam, sem refazer o pedido

### 🟢 6. Curte opções e manda para o outro (Engagement)
- **Descrição**: Ela curte três opções e toca em "Convidar para o rolê". O link mostra o plano (sábado, 20h, R$ 250, 2 adultos e 1 criança) e as opções, e ela manda para o marido no WhatsApp.
- **Dores**:
    - Ter que explicar cada opção por mensagem
    - Ele vê o link entre uma visita e outra, com pouca atenção
- **Sentimentos**:
    - Animada por ter um plano pronto para mostrar
    - Contente com a ideia de decidir juntos
- **Touch points**:
    - Botão curtir (❤️)
    - Botão "Convidar para o rolê"
    - Prévia do link no WhatsApp
- **Oportunidades**:
    - Prévia do link com fotos do ambiente e custo estimado, que se entenda em segundos
    - O convite também funciona para dois: o mesmo link serve para o casal decidir

### 🟡 7. Decidem a dois e se organizam (Exit)
- **Descrição**: Ele abre o link à noite, os dois conversam e escolhem o lugar. Depois resolvem a logística: reservar mesa, decidir se a filha vai junto e ver como chegar e estacionar.
- **Dores**:
    - O produto não faz reserva, então precisam ligar ou mandar mensagem ao restaurante
    - Dúvida se o lugar lota no sábado
    - Organizar a filha (levar junto ou deixar com a avó)
- **Sentimentos**:
    - Indecisos entre as duas opções finalistas
    - Ansiosos com a reserva e a logística
- **Touch points**:
    - Link do convite
    - Conversa do casal no WhatsApp
    - Telefone ou WhatsApp do restaurante
    - Mapa e informações de estacionamento
- **Oportunidades**:
    - Votação no link (segunda etapa), útil até para dois
    - Atalho para o contato ou a reserva do restaurante
    - Lembrete do plano na véspera, com horário, endereço e o benefício

### 🟢 8. Vivem a noite e usam o Comer Fora (Exit)
- **Descrição**: No sábado, seguem para o fluxo do Comer Fora no app do iFood, jantam no lugar escolhido e usam o benefício na hora de pagar. A conta fecha perto do que viram no planejamento.
- **Dores**:
    - Medo de o desconto não validar e estragar a comemoração
    - Atendente que não conhece o Comer Fora
    - Cansaço da filha se o serviço demora
- **Sentimentos**:
    - Inseguros até o desconto aparecer na conta
    - Felizes e aliviados quando a noite cabe no orçamento
- **Touch points**:
    - Fluxo do Comer Fora no app do iFood
    - Restaurante (garçom e caixa)
    - Conta final
- **Oportunidades**:
    - Passo a passo curto do resgate antes de sair de casa
    - Mostrar a economia e o custo final, para comparar com o que planejaram
    - Depende do iFood: garantir que o resgate funcione no caixa (premissa externa)

### 🟢 9. Compartilham e saem mais vezes (Extension)
- **Descrição**: Postam as fotos da noite e contam para a família onde foram e quanto economizaram. Percebem que dá para sair num sábado comum, e não só em data especial, e voltam ao BoraComerFora para planejar o próximo.
- **Dores**:
    - Voltar ao hábito de trocar a saída pelo delivery nos dias comuns
    - Esquecer os lugares que curtiram e não visitaram
- **Sentimentos**:
    - Satisfeitos: a experiência justificou o esforço de sair com a filha
    - Com vontade de repetir e de indicar
- **Touch points**:
    - Instagram
    - Grupo da família no WhatsApp
    - Lista de lugares curtidos no BoraComerFora
- **Oportunidades**:
    - Guardar as opções curtidas para a próxima ocasião, ainda sem login
    - Lembrar datas que eles informaram ("aniversário de casamento") no ano seguinte
    - Indicação para amigos e família como loop de aquisição
    - Medir se o casal passou a sair com mais frequência

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando + Claude | Primeira versão da jornada do Casal da Ocasião Especial, com 9 etapas no framework 5E, humor por cores e o custo total da noite como dor principal |

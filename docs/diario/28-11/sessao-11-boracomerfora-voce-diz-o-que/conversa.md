# sessao-11-boracomerfora-voce-diz-o-que

## 16:00

**Usuário:**

<visao_do_produto>
> **BoraComerFora: você diz o que está a fim de viver. A gente encontra onde.**

> **Para** jovens de 18 a 24 anos que usam o iFood e gostam de sair com amigos,
> **cujo problema é** querer sair, mas não saber para onde ir, e nem saber que o Comer Fora existe,
> **o BoraComerFora é um** descobridor de experiências gastronômicas por intenção, sem login e compartilhável,
> **que** entende, por texto ou por voz, o que a pessoa está a fim de viver e recomenda lugares que combinam com esse momento, explicando o porquê e mostrando o benefício do Comer Fora.
> **Diferentemente do** app do iFood, onde o Comer Fora fica escondido em "Ver mais" e a busca é por categoria e filtro, e do CG em Dobro, que é pago,
> **o nosso produto** parte da vontade da pessoa, não do restaurante nem do desconto, e transforma a descoberta num programa decidido com os amigos pelo link.

**Posicionamento:** o produto não compete com o delivery. Ele ajuda o iFood a participar de mais momentos de consumo. Hoje, quem pensa em pedir comida lembra do iFood. O BoraComerFora quer que quem pensa em sair para comer também lembre do iFood. É uma expansão de comportamento, e não só a descoberta de uma funcionalidade.
</visao_do_produto>

<experiencia_jornada>
Experiência conversacional, com uma interface visual de descoberta.

```mermaid
flowchart LR
    A[Conta o que está<br/>a fim de fazer<br/>texto ou voz] --> B[O produto entende<br/>a intenção e o contexto]
    B --> C[Feed de experiências<br/>que explicam por que combinam]
    C --> D[Curte 2 ou 3 opções<br/>e compartilha o link]
    D --> F[Segue para<br/>o Comer Fora]
    D -.->|segunda etapa| E[Os amigos votam<br/>sem instalar nada]
    E -.-> F
```

**Etapa 1: contar o que está a fim de fazer.** A tela inicial não parece um buscador de restaurantes. Ela convida a pessoa a expressar uma intenção: "Qual é a sua vontade de hoje?", com um campo livre, a opção de **falar** e atalhos de momento (🍻 Com os amigos, ❤️ Encontro a dois, 🍔 Matar uma vontade, 🌳 Sair da rotina). A entrada por voz reduz o esforço de montar filtros: a pessoa só conversa.

**Etapa 2: entender o contexto.** Do texto ou do áudio, o sistema extrai:

| Dimensão | Exemplo |
|---|---|
| Comida | Massa italiana |
| Experiência | Romântica, aconchegante |
| Orçamento | R$ 120/pessoa |
| Companhia | Namorada |
| Horário | Jantar de hoje |
| Localização | Perto de mim |

Ele completa isso com o contexto: horário atual e funcionamento, localização e distância, ofertas do Comer Fora, características do restaurante, avaliações e fotos, preferências e restrições informadas.

**Regra de ranking:** primeiro, encontrar experiências compatíveis com a intenção; depois, usar as ofertas para diferenciar entre elas. A recomendação não se limita aos restaurantes com maior desconto.

**Etapa 3: recomendações que vendem a experiência, num feed vertical.** As recomendações aparecem num **feed em tela cheia, no estilo TikTok**: uma experiência por tela, que a pessoa vai rolando. A primeira tela mostra o que o produto entendeu do pedido ("Entendi assim"). Depois vêm as experiências, da que mais combina para a que menos combina, e cada tela tem:
- **Narrativa:** foto em tela cheia e uma descrição da experiência ("Noite italiana: ambiente intimista, massas artesanais, boa opção para um encontro a dois").
- **Detalhes:** tags de experiência, preço por pessoa, distância e o benefício do Comer Fora.
- **Por que combina:** a lista do que bate com o pedido, para a recomendação não parecer uma caixa-preta.
- **Ações numa barra lateral:** curtir (❤️) para guardar a opção e ver no mapa.

Rolar substitui o "ver mais". A ideia do formato é do Fernando ("que nem o do TikTok, pra eu ir scrollando").

**Etapa 4: virar um programa com os amigos.** A pessoa curte duas ou três opções e toca em "Convidar para o rolê". O link mostra o plano (dia, horário, orçamento, tamanho do grupo) e as opções escolhidas, e é compartilhado no WhatsApp. Todos seguem para o fluxo do Comer Fora. Isso cria um **loop de aquisição**: uma pessoa descobre o produto e leva outras até ele.

</experiencia_jornada>

<template_jornada>

## Jornada do(a) [apelido da proto-persona]
[Diagrama mermaid somente com o nome de cada etapa da jornada e os fluxos]

### [Nome da etapa 1]
- **Descrição**: [descrição da etapa]
- **Dores**:
    - [Lista em tópicos de dores da proto-persona]
- **Sentimentos**: 
    - [Lista em tópicos de sentimentos da proto-persona]
- **Touch points**:
    - [Lista em tópicos de Touch points da proto-persona]
- **Oportunidades**:
    - [Lista em oportunidades possíveis da proto-persona]

...

### [Nome da etapa N]
- **Descrição**: [descrição da etapa]
- **Dores**:
    - [Lista em tópicos de dores da proto-persona]
- **Sentimentos**: 
    - [Lista em tópicos de sentimentos da proto-persona]
- **Touch points**:
    - [Lista em tópicos de Touch points da proto-persona]
- **Oportunidades**:
    - [Lista em oportunidades possíveis da proto-persona]

</template_jornada>

<proto-persona>


<pasted_content id="cc7d">
## A Universitária do Delivery

![A Universitária do Delivery](fotos/universitaria-do-delivery.jpeg)

## Perfil

A Universitária do Delivery possui 21 anos, trabalha como estagiária meio período, atualmente é solteira e possui ensino superior em andamento. Mora em Campo Grande, divide apartamento e pede iFood toda semana, quase no automático. Para ela, o iFood é sinônimo de delivery. Nunca ouviu falar que o app dá desconto para comer no restaurante, e a aba do Comer Fora, escondida em "Ver mais", nunca apareceu para ela. O orçamento é apertado e cada saída precisa valer a pena.

## Necessidades
- Saber que existe desconto para comer no salão no app que ela já usa
- Ver antes, em reais, quanto vai economizar, para decidir se compensa sair
- Encontrar opções que caibam no orçamento de estudante
- Ter um motivo concreto para trocar o pedido em casa por uma saída com os amigos

## Comportamentos
- Abre o iFood só para pedir comida e não explora outras áreas do app
- Escolhe pelo preço final e pelos cupons de frete
- Acha que o desconto vai ser pequeno demais, sem nunca ter visto o desconto real
- Descobre novidades pelo Instagram e pelos amigos, não pelo app
- Combina saídas pelo grupo do WhatsApp, quase sempre de última hora
</pasted_content id="cc7d">

</proto-persona>

<papel_e_tarefa>
Você é um engenheiro de produto sênior atuando em uma descoberta de produto, com anos de experiência no entendimento de problemas de usuários e na inserção de soluções que resolvem de verdade em suas jornadas.

Sua tarefa é criar uma jornada de usuário, dado uma proto-persona do sistema (delimitada por <proto_persona></proto_persona>), o objetivo da minha solução (delimitada por <visao_do_produto></visao_do_produto>), um exemplo de experiência (delimitada por <experiencia_jornada></experiencia_jornada>) o template de jornada (delimitada por <template_jornada></template_jornada>). Informações dentro de [] são placeholders de informação e você deve substituir com os dados de cada jornada.

A jornada deve ser criada dentro da pasta `descoberta`, em uma pasta chamada `jornadas`. O nome da jornada deve ser do tipo: `jornada-nome-da-persona.md`
</papel_e_tarefa>

<regras_jornada>
- Use cores para diferenciar o humor do usuário ao longo das etapas da jornada: verde para feliz, amarelo para indeciso, cinza para neutro e vermelho para incomodado
- Utilize o framework 5E como base da jornada: Excitement, Entry, Engagement, Exit e Extension.
- Para melhor delimitar a jornada, faça as seguintes perguntas a si mesmo: "Qual o objetivo que a proto-persona quer alcançar?", "Como ela começa seu dia?", "O que ela faz antes disso (alguma atividade)?", "O que ela faz depois disso (alguma atividade)?".
- Comece por um esboço, revise e ajuste: junte passos pouco detalhados em um só, ou quebre um passo muito detalhado em passos menores.
</regras_jornada>

**Claude:**

_(sem texto)_

---

## 16:03

**Usuário:**

cria uma jornada para o desenvolvedor do home office

**Claude:**

_(sem texto)_

---

## 16:05

**Usuário:**

faz pro casal e pro Caçador de 2 por 1

**Claude:**

_(sem texto)_

---

## 16:07

**Usuário:**

O mesmo benefício não pode ser usado 2x

**Claude:**

_(sem texto)_

---

## 16:08

**Usuário:**

commita o que temos

**Claude:**

Tudo commitado em `main`, em dois commits no mesmo padrão dos anteriores. Não fiz push.

- **`9c85a9d` Produto:** as 4 jornadas, o prompt `mapear-jornada-de-usuario.md` e a visão v4, que é a versão enxuta com só a visão e as métricas.
- **`3760bda` Diário:** a sessão 9 atualizada e as sessões 10 e 11, que são novas.

---


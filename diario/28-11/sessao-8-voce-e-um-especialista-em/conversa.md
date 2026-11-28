# sessao-8-voce-e-um-especialista-em

## 11:30

**Usuário:**

<pasted_content id="bb54">
<papel_e_tarefa>
Você é um especialista em Descoberta de Produto e em mapeamento de usuários e suas necessidades, objetivos e comportamentos.

Seu papel é, com base no contexto de pesquisa seguintes, presentes nesse repositório:
- ```/pesquisa/fontes/```
- ```/pesquisa/survey/```
- ```/pesquisa/relatorio-pesquisa.md```

Gere o máximo de proto-personas que conseguir, no mínimo 5, independente se ficarem incompletas devido a
falta de informações. Retorne-me, como resposta, única e exclusivamente, as proto-personas no template fornecido
entre <template_persona></template_persona>. Informações dentro de [] são placeholders de informação e você deve substituir com os dados de cada proto-persona.
</papel_e_tarefa>

<template_persona>

## Foto

[Prompt recomendado para que eu insira numa IA de geração de imagem. A foto da persona deve transmitir empatia e rapidamente transmitir a ideia por traz daquele usuário]

## Apelido da persona
[Apelido da persona que ajude a se identificar com ela]

## Perfil

[Apelido] possui [anos] anos, trabalha como [opção], atualmente é [estado civil] e possui [escolaridade]. [Background da proto-persona]

## Necessidades
- [Necessidade 1]
- [Necessidade 2]
- ...
- [Necessidade N]

## Comportamentos
- [Comportamento 1]
- [Comportamento 2]
- ...
- [Comportamento N]

</template_persona>

<regras_para_gerar_proto_persona>
- A lista de necessidades e comportamentos deve ser concisa, não extrapole 5 itens.
- Foque no PROBLEMA, não na solução. A proto-persona será base para a definição da jornada logo depois.
- Seja abrangente nos tipos de usuário. A ideia é exploração
</regras_para_gerar_proto_persona>
</pasted_content id="bb54">

**Claude:**

_(sem texto)_

---

## 11:31

**Usuário:**

Atualiza o prompt de criar proto-personas e cada descrição de foto para ser uma imagem cartunesca, não realista. Adicione um histórico de versões também no prompt

**Claude:**

_(sem texto)_

---

## 11:33

**Usuário:**

salva as personas em um arquivo numa pasta nova chamada 'descoberta', o nome do arquivo deve ser: proto-personas.md, e ele deve ser versionado também com um historico de alterações

**Claude:**

Salvei as 9 proto-personas em `descoberta/proto-personas.md`, já com as descrições de foto no estilo cartunesco. No fim do arquivo há a tabela de histórico de versão, começando pela versão 1. No começo, coloquei um cabeçalho curto com links para a pesquisa e o prompt usados e um aviso de que as personas ainda são hipóteses, não validadas com usuários.

Não fiz commit. Se quiser, faço o commit junto com a atualização do prompt.

---

## 11:45

**Usuário:**

adicionei as fotos de cada proto-persona, verifica qual é de qual, atualiza o nome do arquivo e atualiza a proto-persona com o link pra foto

**Claude:**

_(sem texto)_

---

## 11:47

**Usuário:**

Tire a label foto e a label de apelido da persona e troque isso por um ## com o nome da persona ja, em cima da foto da persona. Atualize o criar-personas para tal, desde modo o prompt para gerar a imagem fica em cima de todas essas informações, então: prompt  -> apelido -> ...

**Claude:**

_(sem texto)_

---

## 11:49

**Usuário:**

não, o prompt da foto fica só no prompt do criar-proto-personas, no arquivo final não tem

**Claude:**

_(sem texto)_

---

## 13:49

**Usuário:**

faz commit das alterações que temos das personas, prompt e também da decisão do Bora comer fora.

**Claude:**

Fiz o commit `6e0f556` com as proto-personas, as 9 fotos e o prompt `criar-proto-personas.md`.

A decisão do BoraComerFora já estava no git, em dois commits anteriores: `a60f824` ("Decisão: solução BoraComerFora") e `1db93fc` ("regra da primeira visita aprovada"). Não havia nada pendente dela.

Os diários das sessões 6, 7 e 8 ficaram de fora do commit, porque você não pediu. Se quiser, faço o commit deles também.

---

## 13:49

**Usuário:**

commita o diario também

**Claude:**

Fiz o commit `4c48543` com os diários das sessões 6, 7 e 8. Ele inclui o `.session_id` da sessão 8, como já acontece com os diários das sessões anteriores. Agora não há mais nenhuma alteração pendente.

---


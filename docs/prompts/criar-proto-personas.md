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

**Prompt:** [Prompt recomendado para que eu insira numa IA de geração de imagem. A imagem deve ser uma ilustração cartunesca, não realista (traço estilizado, cores chapadas, expressões exageradas). Ela deve transmitir empatia e passar rapidamente a ideia por trás daquele usuário]

## [Apelido da persona que ajude a se identificar com ela]

![[Apelido]](fotos/[apelido-em-minusculas-com-hifens].jpeg)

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
- O prompt da foto deve pedir uma ilustração cartunesca, nunca uma foto realista.
</regras_para_gerar_proto_persona>

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 28/11/2026 | Fernando | Prompt inicial: papel, template e regras das proto-personas |
| 2 | 28/11/2026 | Fernando + Claude | A foto passa a ser uma ilustração cartunesca, não realista. Inclui o histórico de versão |
| 3 | 28/11/2026 | Fernando + Claude | Saem os títulos Foto e Apelido da persona. O template começa pelo prompt da imagem, seguido do apelido como título e do link da foto |
---
name: grill-to-spec
description: Interroga o Fernando sobre uma tarefa, uma pergunta por vez, contra a documentação do repositório, até chegarem a um entendimento compartilhado; depois gera a spec em specs/ e pede aprovação. Use quando ele pedir grilling, "me interrogue", "grill me", "gerar spec" ou /grill-to-spec.
---

# Grill → Spec

Duas fases, nesta ordem. Não pule para a Fase 2 sem o "ok" explícito da Fase 1.

A tarefa é o que o Fernando passou nos argumentos ou na mensagem. Guarde o texto dela, sem alterar, como **Prompt original**.

## Fase 1: Grilling

Interrogue o Fernando sobre a tarefa até chegarem a um entendimento compartilhado. Mapeie isso como uma **árvore de decisão**: cada decisão se ramifica nas decisões que dependem dela.

**Fronteira** = toda decisão cujos pré-requisitos já estão resolvidos. Calcule a fronteira inteira, mas faça **uma pergunta por vez**:

- Use `AskUserQuestion`, uma pergunta por chamada. A resposta recomendada é a primeira opção (com "(Recomendado)" no rótulo) e a justificativa vai na descrição. Numere no texto da pergunta: P1, P2, ...
- Nunca junte duas perguntas na mesma chamada ou mensagem, mesmo que ambas estejam liberadas.
- Depois de cada resposta, recalcule a fronteira. Pergunta que depende de outra ainda em aberto fica para depois.

**Fatos são seu trabalho; decisões são dele.** Antes de perguntar, consulte a documentação do repositório e nunca pergunte o que ela já responde:

- `produto/`: visão de produto
- `decisoes/`: decisões já tomadas, regras aprovadas, riscos abertos
- `descoberta/`: proto-personas
- `pesquisa/`: survey e fontes
- `prompts/`: prompts já usados
- `diario/`: histórico das sessões (use quando precisar saber o que foi dito)
- o PDF do case na raiz: briefing

Uma consulta em andamento só bloqueia as perguntas que dependem dela; siga com o resto da fronteira.

A fase termina quando a fronteira esvaziar: todo ramo visitado, nada deixado como suposição silenciosa. Então mostre o **Contexto** (lista P1..Pn com pergunta → resposta) e pergunte via `AskUserQuestion`: "Chegamos a um entendimento compartilhado?". Se não, continue o grilling no ponto que ele indicar.

## Fase 2: Spec

Transforme o Prompt original e o Contexto numa spec. **Não reentreviste**: sintetize só o que foi discutido e o que você entende do repositório. Use o vocabulário do projeto (nomes de produto, regras e personas como aparecem em `produto/` e `decisoes/`).

1. Se o artefato for código: identifique os pontos de teste (seams). Prefira seams que já existem e o mais alto possível (o ideal é um só). Confirme com o Fernando, numa pergunta, antes de escrever.
2. Escreva em `specs/<slug-da-tarefa>.md` com esta estrutura:

```markdown
# Spec: <título>

## Metadados
| Campo | Valor |
|---|---|
| Título | |
| Tarefa | <uma linha> |
| Ferramenta | Claude Code |
| Autor | Fernando Ayach |
| Data | <DD/MM/AAAA> |
| Versão | 1 |

## Prompt original
<texto literal da tarefa>

## Contexto da decisão
<P1..Pn: pergunta → resposta do Fernando, na ordem>

## Problema
## Solução
## Histórias de usuário
## Decisões de implementação
## Decisões de teste      (só se o artefato for código)
## Fora de escopo
## Notas adicionais

---

## Histórico de versão
| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | <DD/MM/AAAA> | Fernando + Claude | Spec gerada a partir do grilling |
```

Regras de conteúdo:

- **Histórias de usuário:** lista numerada e extensa, cobrindo todos os aspectos, no formato "Como <ator>, eu quero <funcionalidade>, para que <benefício>".
- **Decisões de implementação:** nunca coloque caminho de arquivo nem trecho de código, porque ficam obsoletos rápido. Exceção: um trecho de protótipo que expressa a decisão melhor que a prosa (máquina de estados, schema, tipo) pode ser citado, cortado só até a parte que importa e com uma nota de que veio de um protótipo.
- **Decisões de teste:** o que caracteriza um bom teste aqui (só comportamento externo), quais módulos serão testados e testes parecidos que já existem no projeto.

3. Pergunte via `AskUserQuestion`: "Spec aprovada?". Se não, peça feedback específico, regenere sem repetir o grilling, incremente a Versão nos Metadados e acrescente uma linha no Histórico de versão. Repita até aprovar.

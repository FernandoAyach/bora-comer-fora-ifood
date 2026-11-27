# Decisão: aplicar um survey para testar a hipótese de Descoberta

- **Data:** 27/11/2026
- **Status:** **concluída** em 27/11/2026. O survey recebeu 143 respostas, e o resultado está abaixo.
- **Material:** perguntas e plano de análise em [survey-descoberta.md](survey-descoberta.md). O script que gera o formulário está em [criar-formulario.gs](criar-formulario.gs).

## Decisão

Aplicar um survey anônimo e quantitativo (Google Forms, divulgado por WhatsApp e Facebook) para testar a hipótese de Descoberta **antes** de construir a solução (kit de divulgação no salão + QR de mesa, decidido em 26/11).

## Por quê

Nas palavras do Fernando:

> "Conversa com os amigos é uma amostra pequena e isolada e gostaria de ter um embasamento melhor, pois isso vai embasar minhas soluções depois."

Até aqui, a evidência de Descoberta era qualitativa: três pessoas de Campo Grande não conheciam o Comer Fora (o Fernando, uma dona de restaurante e uma pessoa que configura iFood). Além delas, só o dado do briefing de que 20% dos restaurantes divulgam no salão.

## Hipóteses e o que as derruba

Os critérios foram combinados **antes** de ver os dados.

| | Hipótese | Cai se | Pergunta |
|---|---|---|---|
| H1 | Usuários do iFood não conhecem o Comer Fora | **50% ou mais** já ouviram falar ("estamos trabalhando com a maioria") | P6 |
| H2 | Conhecer os benefícios gera interesse | A **mediana** da intenção de 0 a 10 for **5 ou menos** | P9 |
| H3 | Depois de conhecer o Comer Fora, a principal barreira é a **oferta** dos restaurantes, e não a **confiança** no app | A proporção de respondentes que marcam pelo menos uma opção de **Confiança** for **maior** que a de quem marca pelo menos uma de **Oferta** | P11 |

**Como ler as combinações:**
- Se H1 se confirmar e H2 cair, as pessoas não conhecem, mas também não querem usar. Nesse caso o gargalo **não é a descoberta**.
- Se a **Oferta** dominar (H3 se confirma), a solução precisa trazer mais restaurantes e ofertas melhores, e o kit também precisa convencer o dono do restaurante, não só o cliente.
- Se a **Confiança** dominar (H3 cai), o QR de mesa ganha peso, porque mostra o desconto funcionando na hora.

### Grupos da P11 (para a H3)

| Grupo | Opções |
|---|---|
| Oferta | Os restaurantes que eu frequento não participam; O desconto é pequeno demais para compensar; Os pratos que participam não me interessam; Os dias e horários para usar são muito limitados |
| Confiança | Medo de o desconto não funcionar na hora de pagar; Prefiro não depender de app no restaurante |
| Concorrência | Já uso outro clube de desconto |

A comparação usa a **proporção de respondentes que marcam pelo menos uma opção de cada grupo**, e não o total de marcações, porque os grupos têm tamanhos diferentes. A Concorrência é reportada à parte e não entra no critério da H3.

### Histórico

- **27/11, 11:11:** a H3 foi revisada. A versão anterior comparava barreiras de informação (dúvidas sobre as regras do cupom) com barreiras de valor, mas a P11 final do formulário não tem opções de dúvida. A nova H3 (Oferta vs Confiança) usa o formulário como está, sem mudar a P11.

## Resultado (27/11/2026)

143 respostas, 133 de usuários do iFood. Números completos em [analise-survey.md](analise-survey.md).

| Hipótese | Resultado | Situação |
|---|---|---|
| H1 | 14% conhecem (19/133; IC 95% de 9% a 21%) | **Confirmada** com folga |
| H2 | Mediana 7 no total e 6 entre quem não conhecia; 27% deram 9 ou 10 | **Se sustenta**, com interesse **moderado** |
| H3 | Oferta 90% vs Confiança 15%. Opção mais marcada: "desconto pequeno demais" 56% vs "medo de não funcionar" 14% | **Confirmada:** a oferta domina |

**Leitura do Fernando:** "desconto pequeno" é uma barreira **hipotética**. A pessoa diz o que a impediria, não que viu o desconto e achou pequeno. Fica como hipótese a validar.

## Fechamento

- A Descoberta como problema principal (decisão de 26/11) passa a ter evidência quantitativa, ainda que de uma amostra de conveniência.
- Descobrir não basta: o interesse é moderado e a barreira dominante é a oferta. **Como a solução (kit + QR) responde à oferta continua em aberto.**
- Próximo passo: validar o "desconto pequeno" mostrando o desconto real a algumas pessoas.

## Alternativa considerada

- **Seguir só com as conversas com amigos.** Foi descartada por ser uma amostra pequena e enviesada.

## Limitação

A amostra é de conveniência (a rede do Fernando, com peso em Campo Grande). Os resultados valem **"entre os respondentes"**, separados por cidade e frequência de comer fora, e não para "os usuários do iFood" em geral.

---

## Histórico de versão

| Versão | Data | Autor | Mudança |
|---|---|---|---|
| 1 | 27/11/2026 | Fernando + Claude | Decisão registrada: data, porquê, hipóteses H1 a H3, alternativa e limitação |
| 2 | 27/11/2026 | Fernando + Claude | H3 revisada para Oferta vs Confiança, porque a P11 final não tem opções de dúvida |
| 3 | 27/11/2026 | Fernando + Claude | Resultado das 143 respostas e fechamento da decisão. Inclui o histórico de versão |

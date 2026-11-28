# sessao-17-plano-de-teste

_Registro manual, na íntegra: conversa no chat do projeto. Horários em UTC-4._

## 19:40 — Fernando

Vamos lá, tenho uma solução utilizavel agora na cloudflare, só gostaria de revisar os riscos e como vamos fazer esse teste. Gostaria de avaliar as 3 métricas que definimos e ter algum aspecto de feedback dos usuários também

## 19:40 — Claude (coordenador)

Vou montar a revisão de riscos e o plano de teste com as 3 métricas da visão de produto e uma parte de feedback qualitativo. Enquanto isso, uma pergunta que muda o desenho do teste: você quer provar que as pessoas **compartilham** o link ou que o amigo **faz check-in**? Com poucos dias até 30/11, [especulando] provavelmente só dá para medir o compartilhamento de verdade, e o check-in fica simulado.

## 19:42 — Fernando

não vai dar pra saber se fez checkin, é simulado. Então só o compartilhamento, conversão e abertura do comer fora

## 19:42 — Claude (coordenador)

Fechado: o plano vai medir compartilhamento, conversão e abertura do Comer Fora. Uma lacuna para você pensar: [especulando] "conversão" em quê? Se for o clique para o iFood, ela é a mesma métrica da abertura. Qual evento separa as duas?

## 19:43 — Fernando

seria que um amigo que eu compartilhei acessou o ifood, sabe? é diferente eu ter somente a métrica de abrir

## 19:43 — Claude (coordenador)

Agora ficou claro, e a distinção é boa: a conversão mede o efeito da indicação, e a abertura mede só o interesse. [certeza, pela sua definição] Para medir isso, o link compartilhado precisa carregar quem compartilhou, como um `?ref=`, e vou deixar isso no plano. Um cuidado: [especulando] o clique para o iFood não prova que o amigo usou o Comer Fora depois. Como você vai apresentar esse limite para a banca?

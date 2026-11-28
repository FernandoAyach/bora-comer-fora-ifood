// Sobe o fake do OpenRouter para o E2E: node e2e/servidor-fake.ts
import { createServer } from "node:http";
import { responderFake } from "../test/fake-openrouter.ts";

const PORTA = 4174;

createServer(async (entrada, saida) => {
  const partes: Buffer[] = [];
  for await (const parte of entrada) partes.push(parte as Buffer);

  const resposta = await responderFake(new Request(`http://localhost${entrada.url}`, { method: "POST", body: Buffer.concat(partes) }));
  saida.writeHead(resposta.status, { "content-type": "application/json" }).end(await resposta.text());
}).listen(PORTA);

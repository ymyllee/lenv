// LENV — servidor local sem dependências (só Node 18+).
// Serve o app em public/ e verifica pagamentos Stellar testnet no Horizon.
//
// Uso: npm start   →   http://localhost:3000
// A carteira recebedora da loja pode ser trocada pela variável de ambiente
// LENV_STELLAR_ADDRESS (endereço público testnet, começa com G).

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const PORT = process.env.PORT || 3000;
const PUBLIC = join(fileURLToPath(new URL(".", import.meta.url)), "public");
const HORIZON = "https://horizon-testnet.stellar.org";

// Endereço testnet de demonstração da loja. Troque pelo seu antes de apresentar:
//   LENV_STELLAR_ADDRESS=G... npm start
const STORE_ADDRESS =
  process.env.LENV_STELLAR_ADDRESS ||
  "GBWKFKL3FG6HC3Z2WZ7TPQK7574FNCQ3ZAK2DYO3H3ANXHSW447XXRK6";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
};

function json(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

async function verifyStellar({ memo, amount }) {
  const page = await fetch(
    `${HORIZON}/accounts/${STORE_ADDRESS}/transactions?order=desc&limit=20`
  ).then((r) => r.json());
  for (const tx of page?._embedded?.records ?? []) {
    if (!tx.successful || tx.memo_type !== "text" || tx.memo !== memo) continue;
    const ops = await fetch(
      `${HORIZON}/transactions/${tx.hash}/operations?limit=100`
    ).then((r) => r.json());
    const payment = (ops?._embedded?.records ?? []).find(
      (op) =>
        op.type === "payment" &&
        op.to === STORE_ADDRESS &&
        op.asset_type === "native" &&
        Number(op.amount) >= Number(amount)
    );
    if (payment) return tx.hash;
  }
  return null;
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (url.pathname === "/api/config") {
    return json(res, 200, { stellarAddress: STORE_ADDRESS, network: "testnet" });
  }

  if (url.pathname === "/api/verify-stellar" && req.method === "POST") {
    let raw = "";
    for await (const chunk of req) raw += chunk;
    try {
      const { memo, amount } = JSON.parse(raw || "{}");
      if (!memo || !amount) return json(res, 400, { error: "memo e amount são obrigatórios" });
      const hash = await verifyStellar({ memo, amount });
      return json(res, 200, hash ? { paid: true, hash } : { paid: false });
    } catch (err) {
      return json(res, 502, { error: "Falha ao consultar o Horizon", detail: String(err) });
    }
  }

  const path = url.pathname === "/" ? "/index.html" : url.pathname;
  const file = normalize(join(PUBLIC, path));
  if (!file.startsWith(PUBLIC)) return json(res, 403, { error: "forbidden" });
  try {
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": TYPES[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    json(res, 404, { error: "not found" });
  }
});

server.listen(PORT, () => {
  console.log(`LENV rodando em http://localhost:${PORT}`);
  console.log(`Carteira Stellar da loja (testnet): ${STORE_ADDRESS}`);
});

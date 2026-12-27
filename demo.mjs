// LENV x Stellar — end-to-end testnet demo for Stellar Hacks: Full Orbit.
//
// What it proves, with real Stellar testnet transactions:
//   1. A store account and a buyer account are created and funded (Friendbot).
//   2. The buyer reserves a product and pays 1 XLM (testnet) to the store,
//      carrying a unique order memo (e.g. "LENV-7F3K2").
//   3. LENV verifies the payment on Horizon by destination + memo + amount.
//   4. Only after verification is the single-use pickup code released.
//
// Run:  npm install && npm run demo
// No secrets are stored; both keypairs are generated fresh on every run.

import {
  Account,
  Asset,
  BASE_FEE,
  Keypair,
  Memo,
  Networks,
  Operation,
  TransactionBuilder,
} from "@stellar/stellar-sdk";

const HORIZON = "https://horizon-testnet.stellar.org";
const orderMemo = "LENV-" + Math.random().toString(36).slice(2, 7).toUpperCase();
const PRICE_XLM = "1";

async function retry(fn, label, attempts = 5) {
  let lastError;
  for (let i = 1; i <= attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      console.log(`  (${label}: attempt ${i} failed, retrying...)`);
      await new Promise((r) => setTimeout(r, 2000 * i));
    }
  }
  throw lastError;
}

async function horizon(path, options) {
  const res = await fetch(HORIZON + path, options);
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      `Horizon ${path} -> ${res.status}: ${JSON.stringify(body).slice(0, 300)}`
    );
  }
  return body;
}

async function fund(account) {
  const res = await fetch(
    `https://friendbot.stellar.org/?addr=${encodeURIComponent(account)}`
  );
  if (!res.ok) throw new Error(`Friendbot failed for ${account}: ${res.status}`);
}

async function verifyPayment({ destination, memo, amount }) {
  // Same check the LENV backend performs before releasing the pickup code.
  const page = await horizon(
    `/accounts/${destination}/transactions?order=desc&limit=20`
  );
  for (const tx of page._embedded.records) {
    if (!tx.successful || tx.memo_type !== "text" || tx.memo !== memo) continue;
    const ops = await horizon(`/transactions/${tx.hash}/operations?limit=100`);
    const payment = ops._embedded.records.find(
      (op) =>
        op.type === "payment" &&
        op.to === destination &&
        op.asset_type === "native" &&
        Number(op.amount) >= Number(amount)
    );
    if (payment) return tx.hash;
  }
  return null;
}

const store = Keypair.random();
const buyer = Keypair.random();

console.log("LENV x Stellar testnet demo");
console.log("Store account :", store.publicKey());
console.log("Buyer account :", buyer.publicKey());
console.log("Order memo    :", orderMemo);

await retry(() => fund(store.publicKey()), "fund store");
await retry(() => fund(buyer.publicKey()), "fund buyer");
console.log("\nBoth accounts funded on testnet (Friendbot).");

const buyerInfo = await retry(
  () => horizon(`/accounts/${buyer.publicKey()}`),
  "load buyer account"
);
const buyerAccount = new Account(buyer.publicKey(), buyerInfo.sequence);

const tx = new TransactionBuilder(buyerAccount, {
  fee: BASE_FEE,
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(
    Operation.payment({
      destination: store.publicKey(),
      asset: Asset.native(),
      amount: PRICE_XLM,
    })
  )
  .addMemo(Memo.text(orderMemo))
  .setTimeout(120)
  .build();
tx.sign(buyer);

const result = await retry(
  () =>
    horizon("/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ tx: tx.toXDR() }),
    }),
  "submit payment"
);
console.log(`\nBuyer paid ${PRICE_XLM} XLM (testnet) with memo ${orderMemo}.`);
console.log("Transaction   :", result.hash);
console.log(
  "Explorer      : https://stellar.expert/explorer/testnet/tx/" + result.hash
);

const verified = await retry(
  () =>
    verifyPayment({
      destination: store.publicKey(),
      memo: orderMemo,
      amount: PRICE_XLM,
    }),
  "verify payment"
);

if (!verified) {
  console.error("\nVerification FAILED: payment not found on Horizon.");
  process.exit(1);
}

const pickupCode = Math.random().toString(36).slice(2, 8).toUpperCase();
console.log("\nPayment verified on Horizon:", verified);
console.log("Single-use pickup code released:", pickupCode);
console.log(
  "\nDone. The store validates this code once at pickup; it cannot be reused."
);

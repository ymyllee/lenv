# LENV — Encontre. Compre. Receba. / Find it. Buy it. Receive it.

**LENV** is a local-commerce marketplace by **Vbrium** (Lucas Rezende and
Myllene Medeiros, Rio de Janeiro, Brazil), built for **Stellar Hacks: Full
Orbit**. It solves an everyday problem: finding the *exact variant* you want
nearby usually means walking from shop to shop asking "Do you have this one?",
while small brands and neighborhood stores lose sales even when they have the
item in stock — cheaper and closer.

With LENV, search shows specific variants, not generic categories. Stores,
stock, price and distance only appear **inside the product**, with the first
three stores up front and the rest scrolling. Below availability sit
**recommended similars** with a decomposed similarity score and boosted
visibility for smaller brands. You reserve for **10 minutes**, pay, and get a
**single-use code** for pickup or delivery. Payment can be proven on-chain:
a verifiable **Stellar testnet** payment with a unique order memo, checked on
Horizon — the code is only released after confirmation. No screenshots, no
trust issues.

This repository is the **runnable local version** (no build step, no server
dependencies) mirroring the hosted LENV Stellar app as of **2026-12-29**.
Accounts, profiles, cart, orders and counters live in the browser's
`localStorage` here; the full hosted app enforces accounts and permissions on
the server. Nothing demo is presented as real — see
[Real × demo](#real--demo--real--demonstração).

## How to run

Requires [Node.js 18+](https://nodejs.org).

```bash
npm install   # only for the Stellar terminal demo (demo.mjs)
npm start     # serves the app
```

Open <http://localhost:3000>. Tap **Enter directly** for the demo account, or
create a local account. `server.mjs` has zero dependencies: it serves
`public/` and verifies Stellar testnet payments on Horizon
(`POST /api/verify-stellar`, `GET /api/config`).

To receive testnet payments in your own wallet:

```bash
LENV_STELLAR_ADDRESS=G...YOUR_PUBLIC_TESTNET_ADDRESS... npm start
```

Never put a secret key/seed in code or in the app.

## What's inside

- **Identity** — cyan identity (`#1FA8C9` default, ice background `#BFF9FF`,
  white cards), rounded everything, floating translucent hotbar
  (Home · Cart Buddy · Cart · Orders · Me) with a clock embedded in each icon.
  Five themes, each using only its own color family plus neutrals, **no green
  anywhere**: Gelo LENV, Noite LENV (black + cyan, white prices), Azul
  Confiança, Roxo Criativo, Laranja Energia. PT/EN throughout.
- **Login on one screen** — left panel on desktop with logo, tagline and
  hotbar-icon highlights in white; dotted HUD borders; Enter directly (demo
  account), Google (wired, waiting for the owners' Client ID — no fake
  login), email/password with specific errors (no account vs wrong password,
  only after trying), password rules (8+ chars, a letter, a number; red until
  met, blue when met), a single producer path to register a store, and
  post-signup preferences feeding **For you**.
- **Home** — AI search on top ("Describe what you need…"), campaign carousel
  with the real time only on the active tab (hour/minute/second, no colons,
  white dots, number directly on the background), **For you**, **Explore the
  catalog**, larger product cards (5 columns desktop, 2 phone) with short
  objective titles, one discreet variant line, price anchor, one context line
  (stores · time · rating) and a perfectly round favorite heart.
- **LENV AI (visible, honest)** — need search in natural language
  (must-have requirements × preferences; *direct solution* only with evidence
  in the product data, otherwise *approximate alternative*), goal purchase
  with a budget (e.g. "montar um escritório com R$ 1.500", delivery included
  in the total), user-controlled context (urgency, budget, deadline),
  availability with state/source/validity and revalidation before confirming,
  total cost with delivery, explained comparison, and visible sortings
  (Fastest, Lowest price, Best value, Closest). Interpretation runs over the
  local catalog — **not** a conversational assistant, no external model, no
  invented data.
- **Product** — exact variant first; stores only here (3 + scrolling rest),
  each with its own Reserve/Add buttons, availability state/source/validity,
  total cost with delivery; similars below.
- **Cart & checkout** — multi-vendor cart grouped by store, coupon
  `BEMVINDO10` (10%, up to R$ 30, min R$ 50), 10-minute reservation with
  countdown, single-use code, order timeline, estimated time saved with a
  declared formula.
- **Payments** — Pix/card are labeled demos and never charge. **Stellar
  Testnet is real**: pay 1 test XLM to the store address with the unique order
  memo; the server checks destination + memo + amount on Horizon and only
  then releases the code.
- **Cart Buddy** — purchase intention with product and price ceiling, fair
  queue with visible position, manual (10-minute window) or automatic only
  inside your authorized ceiling, demo budget with **no custody**, lowest
  price ever seen × today.
- **Me & profiles** — one-tap switch between Consumer, Business, Courier and
  Administration. The **store panel** is a professional workspace separate
  from personal use, with its own bottom bar: Store · Orders received · Add
  product · Manage store · Me. Admin shows a funnel and click counters.
- **Stellar · For judges** — bilingual in-app area with How to run, the proof
  transaction and the honest real × demo list.

## Stellar proof

End-to-end testnet transaction exercised on 2026-12-26:
[`63805f581a420e954168237947996775ab31a3906cc05960b7a2d220408dc7e8`](https://stellar.expert/explorer/testnet/tx/63805f581a420e954168237947996775ab31a3906cc05960b7a2d220408dc7e8)
— without payment, verification refused and the code stayed locked; a real
1 XLM testnet payment with the memo confirmed and released the code, which
validated once at the store.

Terminal demo (creates fresh testnet store + buyer accounts, funds via
Friendbot, pays 1 XLM with a unique memo, verifies on Horizon, then releases
the code; no secrets stored):

```bash
npm run demo
```

## Real × demo / Real × demonstração

- **Real:** Stellar testnet payment verification on Horizon
  (destination + memo + amount), 10-minute reservation hold, single-use code
  released only after confirmation.
- **Demo (labeled):** catalog, stores, stock and ratings are fictional;
  Pix/card never charge; Cart Buddy budget has no custody; in this local
  version, accounts/profiles/store panel/admin counters live in
  `localStorage` (the full hosted app has server accounts and permissions,
  store/courier approval and an edit mode). Google sign-in and email recovery
  are wired but waiting for the owners' credentials — no fake login or
  sending. Split/commission (8% illustrative), real couriers/ERP, push/SMS
  and legal review are structural, waiting on partners/credentials.

---

## Em português

A **LENV** é o marketplace de compras rápidas da **Vbrium** (Lucas Rezende e
Myllene Medeiros, Rio de Janeiro): **"Encontre. Compre. Receba."** O
diferencial é a certeza da **variante específica** sem peregrinar entre lojas —
lojas, estoque, preço e distância só aparecem ao abrir o produto (3 primeiras
+ demais rolando), com **recomendados semelhantes** abaixo e visibilidade para
marcas menores. Reserva de **10 minutos**, **código de uso único** e **tempo
economizado** como indicador central, com fórmula declarada e sem promessa
falsa de estoque ou prazo.

Este repositório é a **versão local executável** (sem build, servidor sem
dependências), espelhando a LENV Stellar hospedada em **29/12/2026**. Aqui,
contas, perfis, carrinho, pedidos e contadores vivem no `localStorage` do
navegador; no app completo hospedado, contas e permissões são conferidas no
servidor. Nada de demonstração é apresentado como real.

### Como rodar

Pré-requisito: [Node.js 18+](https://nodejs.org). Abra a pasta no VS Code e,
no terminal integrado:

```bash
npm install   # só para o demo Stellar de terminal (demo.mjs)
npm start     # sobe o app em http://localhost:3000
npm run demo  # prova Stellar de ponta a ponta no terminal
```

Entre com **Entrar direto** (conta de demonstração) ou crie uma conta local.
Para receber na sua carteira testnet:
`LENV_STELLAR_ADDRESS=G...SEU_ENDERECO_PUBLICO... npm start`. Nunca coloque
chave secreta/seed no código ou no app.

### O que tem

Identidade ciano (`#1FA8C9`, fundo Gelo `#BFF9FF`, cartões brancos), tudo
arredondado, hotbar flutuante translúcida com relógio nos ícones e 5 temas sem
verde (Gelo, Noite com preços brancos, Azul Confiança, Roxo Criativo, Laranja
Energia), PT/EN; login em uma tela com painel lateral no PC, Entrar direto,
Google aguardando Client ID sem fingir, erros específicos de e-mail/senha,
regras de senha em vermelho até cumprir e azul quando cumpre, Sou produtor
com caminho único de cadastro de loja e preferências alimentando o Para você;
campanha em carrossel com horário real só na abinha ativa; cartões maiores com
título curto, variante numa linha, preço-âncora e coração redondo; **IA
visível** com busca por necessidade (obrigatório × preferência, solução direta
só com evidência × alternativa aproximada), compra por objetivo com orçamento
e entrega no total, contexto controlável, disponibilidade com
estado/origem/validade e revalidação, custo total, comparação explicada e
ordenações visíveis — interpretação sobre o catálogo local, não assistente
conversacional; carrinho multi-vendedor por loja, cupom `BEMVINDO10`, reserva
de 10 minutos, código de uso único, linha do tempo e tempo economizado; Pix e
cartão demonstrativos sem cobrança e **Stellar Testnet real** verificado no
Horizon; Cart Buddy com teto, fila justa, manual/automático dentro do teto,
orçamento demo sem custódia e menor preço já visto × hoje; perfis na Me
(Consumidor, Empresa, Entregador, Administração) com painel da loja
profissional separado do uso pessoal (Loja · Pedidos feitos · Incluir produto
· Administrar loja · Me) e Admin com funil/contagem de cliques; área
**Stellar · Para juízes** bilíngue com How to run, hash de prova e lista
honesta real × demonstração.

## Estrutura / Structure

```
lenv/
├── server.mjs        # servidor local sem dependências + verificação Stellar (Horizon)
├── demo.mjs          # demo Stellar de ponta a ponta no terminal
├── package.json
└── public/
    ├── index.html    # login + casca do app (hotbar, busca IA, telas)
    ├── styles.css    # identidade ciano, 5 temas, coesão de espaçamento/margens
    └── app.js        # catálogo, IA local, marketplace, Cart Buddy, perfis, loja, admin
```

## Equipe / Team

Lucas Rezende e Myllene Medeiros — Vbrium, Rio de Janeiro, Brasil.

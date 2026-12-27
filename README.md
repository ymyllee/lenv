# LENV — Find it nearby, reserve it, prove you paid

LENV is a local-commerce platform developed by Vbrium, a technology company
founded by Lucas Rezende and Myllene Medeiros in Rio de Janeiro, Brazil. It
solves a simple, everyday problem: finding the exact product variant you want
in a nearby store usually means walking from shop to shop asking, "Do you
have this one?" Meanwhile, small brands and local stores lose sales to big
names, even when they have the exact item in stock — cheaper and closer.

With LENV, search results show specific product variants, not generic
categories. When you open a product, you see every store that carries it,
with stock, price and distance, sortable by rating, price, proximity or
recommendation. If the exact item is unavailable or too expensive nearby,
LENV recommends similar alternatives from other brands — including smaller,
less visible ones — with a transparent similarity score that explains why
each product is a good substitute.

Once you find what you want, you reserve it for 10 minutes, pay, and receive
a single-use code for in-store pickup or home delivery. Payment can be
verified on-chain: LENV supports a verifiable Stellar testnet payment, where
the buyer pays with a unique order memo and the pickup code is only released
after the transaction is confirmed on the network — no screenshots, no trust
issues between buyer and store.

LENV also includes Cart Buddy, a smart purchase-intention assistant: tell it
what you want and the maximum price you are willing to pay, and it monitors
local stores, manages a fair waiting queue and alerts you when the price
drops into your range.

Our mission is to give local commerce the certainty of e-commerce — knowing
the product is there, at that price, waiting for you — while giving
visibility to the small brands and neighborhood stores that big platforms
overlook.

## Como rodar no VS Code

Pré-requisito: [Node.js 18+](https://nodejs.org).

1. Abra esta pasta no VS Code (**Arquivo → Abrir Pasta**).
2. No terminal integrado (`` Ctrl+` ``):

```bash
npm install   # só para o demo Stellar (demo.mjs)
npm start     # sobe o app
```

3. Abra <http://localhost:3000> no navegador.

O servidor (`server.mjs`) não tem dependências: serve o app de `public/` e
verifica pagamentos Stellar testnet no Horizon.

## O que tem no app

- **Início** — busca minimalista, categorias e vitrine "Para você", só com
  produtos em estoque.
- **Produto** — lojas com estoque, preço e distância, cada uma com seu botão
  **Reservar**; abaixo da disponibilidade, **recomendados semelhantes** com
  índice de semelhança decomposto (categoria, função e especificações).
- **Checkout** — reserva de 10 minutos e pagamento:
  - **Stellar Testnet (real, sem valor):** pague 1 XLM de teste para o
    endereço da loja com o memo único do pedido; o servidor confere
    destino + memo + valor no Horizon
    (`https://horizon-testnet.stellar.org`) e só então libera o **código de
    uso único** de retirada. Sem pagamento confirmado, sem código.
  - **Pix (demonstração):** sem cobrança real.
- **Cart Buddy** — intenção de compra com preço-alvo, teto autorizado e modo
  manual ou automático; monitora os preços das lojas e avisa quando entra no
  teto. Orçamento de demonstração, sem custódia.
- **Pedidos** — código de retirada legível e link da transação Stellar.
- **Me** — perfil e este README resumido dentro do app.

## Demo Stellar de ponta a ponta (terminal)

```bash
npm run demo
```

Cria contas testnet novas de loja e comprador, financia pelo Friendbot, paga
1 XLM com memo único, verifica no Horizon e só então libera o código de
retirada, imprimindo o hash e o link do explorador. Nenhuma chave secreta é
guardada; as contas nascem a cada execução.

Para usar a sua carteira testnet como recebedora da loja no app:

```bash
LENV_STELLAR_ADDRESS=G...SEU_ENDERECO_PUBLICO... npm start
```

Nunca coloque chave secreta/seed no código ou no app.

## Real × demonstração

- **Real:** verificação do pagamento Stellar na testnet, reserva com retenção
  e código de uso único.
- **Demonstração:** catálogo, lojas, estoque e avaliações fictícios;
  Pix sem cobrança; áreas de loja/admin sem autenticação (login e permissões
  por loja são o próximo passo comercial).

## Estrutura

```
lenv/
├── server.mjs        # servidor local + verificação Stellar (Horizon)
├── demo.mjs          # demo Stellar de ponta a ponta no terminal
├── package.json
└── public/
    ├── index.html    # telas: Início, Produto, Checkout, Cart Buddy, Pedidos, Me
    ├── styles.css    # identidade: bege quase branco, cards brancos, verde-azulado
    └── app.js        # catálogo, busca, recomendados, reserva, pedidos, Cart Buddy
```

## Equipe

Lucas Rezende e Myllene Medeiros — Rio de Janeiro, Brasil.

// LENV — app do consumidor (demonstração com catálogo fictício).
// Pagamento Stellar é verificado de verdade na testnet pelo servidor local.

const PRODUTOS = [
  { id: "creme-frizz-300", nome: "Creme para pentear anti-frizz 300 ml", marca: "Linha Cachos", categoria: "Beleza", emoji: "🧴", funcao: "controle de frizz", specs: "cabelo cacheado · 300 ml · sem enxágue" },
  { id: "creme-frizz-200", nome: "Creme para pentear anti-frizz 200 ml", marca: "Beleza do Bairro", categoria: "Beleza", emoji: "🧴", funcao: "controle de frizz", specs: "cabelo cacheado · 200 ml · sem enxágue" },
  { id: "bone-aba-reta", nome: "Boné aba reta preto", marca: "Street RJ", categoria: "Moda", emoji: "🧢", funcao: "proteção solar urbana", specs: "tamanho único · algodão" },
  { id: "tenis-corrida-40", nome: "Tênis de corrida nº 40", marca: "Voa", categoria: "Esporte", emoji: "👟", funcao: "corrida de rua", specs: "nº 40 · amortecimento leve" },
  { id: "tenis-corrida-41", nome: "Tênis de corrida nº 41", marca: "Voa", categoria: "Esporte", emoji: "👟", funcao: "corrida de rua", specs: "nº 41 · amortecimento leve" },
  { id: "fone-bluetooth", nome: "Fone Bluetooth com estojo", marca: "SomLivre", categoria: "Eletrônicos", emoji: "🎧", funcao: "áudio sem fio", specs: "Bluetooth 5.3 · 24 h de bateria" },
  { id: "carregador-usbc", nome: "Carregador USB-C 25 W", marca: "Volt+", categoria: "Eletrônicos", emoji: "🔌", funcao: "carga rápida", specs: "USB-C · 25 W" },
  { id: "cafe-500", nome: "Café torrado e moído 500 g", marca: "Serra Alta", categoria: "Mercado", emoji: "☕", funcao: "café coado", specs: "500 g · torra média" },
  { id: "cafe-250", nome: "Café especial em grãos 250 g", marca: "Quintal Café", categoria: "Mercado", emoji: "☕", funcao: "café coado", specs: "250 g · grãos · torra média" },
  { id: "mochila-20l", nome: "Mochila urbana 20 L", marca: "Trilha", categoria: "Moda", emoji: "🎒", funcao: "transporte diário", specs: "20 L · bolso para notebook 15\"" },
  { id: "garrafa-1l", nome: "Garrafa térmica 1 L", marca: "FrioBom", categoria: "Esporte", emoji: "🍶", funcao: "hidratação", specs: "1 L · inox · 12 h gelada" },
  { id: "protetor-fps60", nome: "Protetor solar FPS 60, 120 g", marca: "Sol do Rio", categoria: "Beleza", emoji: "🌞", funcao: "proteção solar", specs: "FPS 60 · 120 g · toque seco" },
];

const LOJAS = [
  { id: "loja-centro", nome: "Loja do Centro", distanciaKm: 0.8, avaliacao: 4.7 },
  { id: "loja-bairro", nome: "Comércio do Bairro", distanciaKm: 1.6, avaliacao: 4.9 },
  { id: "loja-shopping", nome: "Mega Store Shopping", distanciaKm: 3.4, avaliacao: 4.4 },
  { id: "loja-esquina", nome: "Mercadinho da Esquina", distanciaKm: 0.4, avaliacao: 4.8 },
];

// Ofertas fictícias: produto × loja, com estoque, preço e distância da loja.
const OFERTAS = [
  ["creme-frizz-300", "loja-bairro", 34.9, 6], ["creme-frizz-300", "loja-shopping", 42.9, 11],
  ["creme-frizz-200", "loja-esquina", 24.9, 4], ["creme-frizz-200", "loja-bairro", 26.5, 8],
  ["bone-aba-reta", "loja-centro", 59.9, 5], ["bone-aba-reta", "loja-shopping", 79.9, 14],
  ["tenis-corrida-40", "loja-shopping", 299.9, 3], ["tenis-corrida-40", "loja-centro", 319.9, 2],
  ["tenis-corrida-41", "loja-centro", 299.9, 4],
  ["fone-bluetooth", "loja-shopping", 149.9, 9], ["fone-bluetooth", "loja-bairro", 139.9, 3],
  ["carregador-usbc", "loja-esquina", 49.9, 12], ["carregador-usbc", "loja-centro", 54.9, 7],
  ["cafe-500", "loja-esquina", 28.9, 15], ["cafe-500", "loja-bairro", 27.5, 10],
  ["cafe-250", "loja-bairro", 32.9, 5],
  ["mochila-20l", "loja-centro", 159.9, 4], ["mochila-20l", "loja-shopping", 189.9, 6],
  ["garrafa-1l", "loja-bairro", 69.9, 8], ["garrafa-1l", "loja-esquina", 74.9, 3],
  ["protetor-fps60", "loja-esquina", 44.9, 9], ["protetor-fps60", "loja-shopping", 52.9, 13],
].map(([produtoId, lojaId, preco, estoque]) => ({ produtoId, lojaId, preco, estoque }));

const $ = (s) => document.querySelector(s);
const dinheiro = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const produto = (id) => PRODUTOS.find((p) => p.id === id);
const loja = (id) => LOJAS.find((l) => l.id === id);
const ofertasDe = (id) => OFERTAS.filter((o) => o.produtoId === id && o.estoque > 0);
const menorPreco = (id) => Math.min(...ofertasDe(id).map((o) => o.preco));

let categoriaAtiva = "Todas";
let pedidoAtual = null;
let metodoAtual = "stellar";
let config = { stellarAddress: "", network: "testnet" };

const ler = (chave, padrao) => JSON.parse(localStorage.getItem(chave) || JSON.stringify(padrao));
const salvar = (chave, valor) => localStorage.setItem(chave, JSON.stringify(valor));

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => (el.hidden = true), 4200);
}

function mostrar(view) {
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("ativa", v.id === `view-${view}`));
  document.querySelectorAll(".nav button").forEach((b) => b.classList.toggle("ativa", b.dataset.view === view));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav button").forEach((b) =>
  b.addEventListener("click", () => mostrar(b.dataset.view))
);
document.querySelectorAll("[data-voltar]").forEach((b) =>
  b.addEventListener("click", () => mostrar("inicio"))
);
$("#btn-camera").addEventListener("click", () =>
  toast("Identificador por foto: nesta versão local, busque pelo nome do produto.")
);

// ---------- Início ----------
function renderCategorias() {
  const cats = ["Todas", ...new Set(PRODUTOS.map((p) => p.categoria))];
  $("#categorias").innerHTML = cats
    .map((c) => `<button class="${c === categoriaAtiva ? "ativa" : ""}" data-cat="${c}">${c}</button>`)
    .join("");
  document.querySelectorAll("[data-cat]").forEach((b) =>
    b.addEventListener("click", () => { categoriaAtiva = b.dataset.cat; renderCategorias(); renderGrade(); })
  );
}

function renderGrade() {
  const termo = $("#busca").value.trim().toLowerCase();
  const lista = PRODUTOS.filter((p) => ofertasDe(p.id).length > 0)
    .filter((p) => categoriaAtiva === "Todas" || p.categoria === categoriaAtiva)
    .filter((p) => !termo || `${p.nome} ${p.marca} ${p.categoria}`.toLowerCase().includes(termo));
  $("#grade").innerHTML = lista.map((p) => `
    <button class="produto" data-produto="${p.id}">
      <div class="foto">${p.emoji}</div>
      <div class="info">
        <div class="nome">${p.nome}</div>
        <div class="marca">${p.marca}</div>
        <div class="preco">${dinheiro(menorPreco(p.id))}</div>
        <div class="lojas">${ofertasDe(p.id).length} loja(s) com estoque perto de você</div>
      </div>
    </button>`).join("");
  $("#grade-vazia").hidden = lista.length > 0;
  document.querySelectorAll("[data-produto]").forEach((b) =>
    b.addEventListener("click", () => abrirProduto(b.dataset.produto))
  );
}
$("#busca").addEventListener("input", renderGrade);

// ---------- Produto + recomendados ----------
function semelhanca(a, b) {
  let pontos = 0;
  const motivos = [];
  if (a.categoria === b.categoria) { pontos += 35; motivos.push("mesma categoria"); }
  if (a.funcao === b.funcao) { pontos += 40; motivos.push(`mesma função (${b.funcao})`); }
  const specsA = new Set(a.specs.split("·").map((s) => s.trim()));
  const comuns = b.specs.split("·").map((s) => s.trim()).filter((s) => specsA.has(s));
  pontos += Math.min(25, comuns.length * 12);
  if (comuns.length) motivos.push(`especificações em comum: ${comuns.join(", ")}`);
  return { pontos, motivos };
}

function abrirProduto(id) {
  const p = produto(id);
  const ofertas = ofertasDe(id).sort((x, y) => loja(x.lojaId).distanciaKm - loja(y.lojaId).distanciaKm);
  const recomendados = PRODUTOS.filter((o) => o.id !== id && ofertasDe(o.id).length)
    .map((o) => ({ o, ...semelhanca(p, o) }))
    .filter((r) => r.pontos >= 40)
    .sort((x, y) => y.pontos - x.pontos)
    .slice(0, 4);

  $("#produto-detalhe").innerHTML = `
    <div class="detalhe-foto">${p.emoji}</div>
    <h2>${p.nome}</h2>
    <p class="sub">${p.marca} · ${p.specs}</p>
    <h3>Disponibilidade por loja</h3>
    ${ofertas.map((o) => `
      <div class="loja">
        <div class="dados">
          <strong>${loja(o.lojaId).nome}</strong>
          <div class="meta">⭐ ${loja(o.lojaId).avaliacao} · ${loja(o.lojaId).distanciaKm} km · ${o.estoque} em estoque</div>
        </div>
        <div class="preco">${dinheiro(o.preco)}</div>
        <button class="primario" data-reservar="${o.produtoId}|${o.lojaId}">Reservar</button>
      </div>`).join("")}
    <button class="secundario" id="monitorar">Monitorar com Cart Buddy</button>
    ${recomendados.length ? `<h3>Recomendados semelhantes</h3>
      <div class="grade">${recomendados.map(({ o, pontos, motivos }) => `
        <button class="produto" data-produto="${o.id}">
          <div class="foto">${o.emoji}</div>
          <div class="info">
            <span class="semelhanca">${pontos}% semelhante</span>
            <div class="nome" style="margin-top:8px">${o.nome}</div>
            <div class="marca">${o.marca}</div>
            <div class="preco">${dinheiro(menorPreco(o.id))}</div>
            <div class="evidencia">${motivos.join(" · ")}</div>
          </div>
        </button>`).join("")}</div>` : ""}`;

  document.querySelectorAll("[data-reservar]").forEach((b) =>
    b.addEventListener("click", () => {
      const [produtoId, lojaId] = b.dataset.reservar.split("|");
      abrirCheckout(produtoId, lojaId);
    })
  );
  document.querySelectorAll("#produto-detalhe [data-produto]").forEach((b) =>
    b.addEventListener("click", () => abrirProduto(b.dataset.produto))
  );
  $("#monitorar").addEventListener("click", () => {
    mostrar("cartbuddy");
    $("#intencao-produto").value = id;
    $("#intencao-alvo").value = menorPreco(id).toFixed(2);
    $("#intencao-teto").value = menorPreco(id).toFixed(2);
  });
  mostrar("produto");
}

// ---------- Checkout ----------
function abrirCheckout(produtoId, lojaId) {
  const oferta = OFERTAS.find((o) => o.produtoId === produtoId && o.lojaId === lojaId);
  pedidoAtual = {
    id: "ped-" + Date.now(),
    produtoId, lojaId,
    preco: oferta.preco,
    memo: "LENV-" + Math.random().toString(36).slice(2, 7).toUpperCase(),
    codigo: Math.random().toString(36).slice(2, 8).toUpperCase(),
    status: "aguardando",
    expiraEm: Date.now() + 10 * 60 * 1000,
  };
  metodoAtual = "stellar";
  renderCheckout();
  mostrar("checkout");
}

function renderCheckout() {
  const p = produto(pedidoAtual.produtoId);
  const l = loja(pedidoAtual.lojaId);
  const minutos = Math.max(0, Math.ceil((pedidoAtual.expiraEm - Date.now()) / 60000));
  $("#checkout-detalhe").innerHTML = `
    <h2>Reserva confirmada por ${minutos} min</h2>
    <div class="cartao">
      <p><strong>${p.nome}</strong> — ${l.nome} (${l.distanciaKm} km)</p>
      <p class="sub">Total na loja: <strong>${dinheiro(pedidoAtual.preco)}</strong>. Retirada com código de uso único após o pagamento.</p>
      <div class="metodos">
        <label class="metodo ${metodoAtual === "stellar" ? "selecionado" : ""}">
          <input type="radio" name="metodo" value="stellar" ${metodoAtual === "stellar" ? "checked" : ""} />
          <span><strong>Stellar Testnet — 1 XLM de teste</strong>
          <small>Pagamento verificável no Horizon. Sem valor real. O código só é liberado após a confirmação.</small></span>
        </label>
        <label class="metodo ${metodoAtual === "pix" ? "selecionado" : ""}">
          <input type="radio" name="metodo" value="pix" ${metodoAtual === "pix" ? "checked" : ""} />
          <span><strong>Pix (demonstração)</strong>
          <small>Sem cobrança real nesta versão.</small></span>
        </label>
      </div>
      <div id="metodo-detalhe"></div>
    </div>`;
  document.querySelectorAll("input[name=metodo]").forEach((r) =>
    r.addEventListener("change", () => { metodoAtual = r.value; renderCheckout(); })
  );
  renderMetodo();
}

function renderMetodo() {
  const el = $("#metodo-detalhe");
  if (metodoAtual === "pix") {
    el.innerHTML = `<button class="primario" id="pagar-pix">Confirmar pagamento Pix (demo)</button>`;
    $("#pagar-pix").addEventListener("click", () => concluirPedido("pix-demo"));
    return;
  }
  el.innerHTML = `
    <p class="sub">Pague <strong>1 XLM</strong> na <strong>testnet</strong> para o endereço da loja, com o memo do pedido:</p>
    <p>Endereço da loja</p><div class="mono">${config.stellarAddress || "carregando…"}</div>
    <p>Memo do pedido</p><div class="mono">${pedidoAtual.memo}</div>
    <p class="sub">Sem XLM de teste? Financie sua conta em <a href="https://friendbot.stellar.org" target="_blank" rel="noreferrer">friendbot.stellar.org</a>. Nunca informe sua chave secreta.</p>
    <button class="primario" id="verificar">Já paguei — verificar no Horizon</button>
    <p class="sub" id="verificacao-status"></p>`;
  $("#verificar").addEventListener("click", verificarStellar);
}

async function verificarStellar() {
  const btn = $("#verificar");
  const status = $("#verificacao-status");
  btn.disabled = true;
  status.textContent = "Consultando o Horizon testnet…";
  try {
    const res = await fetch("/api/verify-stellar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ memo: pedidoAtual.memo, amount: "1" }),
    }).then((r) => r.json());
    if (res.paid) {
      concluirPedido(res.hash);
    } else {
      status.textContent = "Pagamento ainda não encontrado. Confira endereço, valor (1 XLM) e memo, e tente de novo em alguns segundos.";
      btn.disabled = false;
    }
  } catch {
    status.textContent = "Não consegui consultar o Horizon agora. Tente de novo.";
    btn.disabled = false;
  }
}

function concluirPedido(prova) {
  pedidoAtual.status = "pago";
  pedidoAtual.prova = prova;
  const pedidos = ler("lenv-pedidos", []);
  pedidos.unshift(pedidoAtual);
  salvar("lenv-pedidos", pedidos);
  renderPedidos();
  mostrar("pedidos");
  toast("Pagamento confirmado! Código de retirada liberado.");
}

// ---------- Pedidos ----------
function renderPedidos() {
  const pedidos = ler("lenv-pedidos", []);
  $("#pedidos-vazio").hidden = pedidos.length > 0;
  $("#pedidos").innerHTML = pedidos.map((ped) => {
    const p = produto(ped.produtoId);
    const l = loja(ped.lojaId);
    return `<div class="cartao pedido">
      <div class="foto">${p.emoji}</div>
      <div>
        <span class="selo-status ${ped.status === "pago" ? "pago" : ""}">${ped.status === "pago" ? "Pago" : "Aguardando pagamento"}</span>
        <p><strong>${p.nome}</strong><br /><span class="sub">${l.nome} · ${dinheiro(ped.preco)}</span></p>
        ${ped.status === "pago" ? `<div class="codigo">${ped.codigo}</div>
          <p class="sub">Apresente na loja. Código de uso único.${ped.prova && ped.prova !== "pix-demo" ? `<br />Transação: <a href="https://stellar.expert/explorer/testnet/tx/${ped.prova}" target="_blank" rel="noreferrer">${ped.prova.slice(0, 12)}…</a>` : ""}</p>` : ""}
      </div>
    </div>`;
  }).join("");
}

// ---------- Cart Buddy ----------
function renderIntencoes() {
  const intencoes = ler("lenv-intencoes", []);
  let avisos = 0;
  $("#intencoes").innerHTML = intencoes.map((i, idx) => {
    const p = produto(i.produtoId);
    const melhor = menorPreco(i.produtoId);
    const dentro = melhor <= i.teto;
    if (dentro) avisos++;
    return `<div class="cartao">
      <p><strong>${p.nome}</strong> <span class="sub">(${i.modo})</span></p>
      <p class="sub">Alvo ${dinheiro(i.alvo)} · teto ${dinheiro(i.teto)} · melhor preço agora <strong>${dinheiro(melhor)}</strong>
      ${dentro ? "— dentro do seu teto! 🎉" : "— ainda acima do teto, monitorando."}</p>
      <button class="secundario" data-remover-intencao="${idx}">Parar de monitorar</button>
    </div>`;
  }).join("");
  const selo = $("#selo-cartbuddy");
  selo.hidden = avisos === 0;
  selo.textContent = avisos;
  document.querySelectorAll("[data-remover-intencao]").forEach((b) =>
    b.addEventListener("click", () => {
      const lista = ler("lenv-intencoes", []);
      lista.splice(Number(b.dataset.removerIntencao), 1);
      salvar("lenv-intencoes", lista);
      renderIntencoes();
    })
  );
}

$("#form-intencao").addEventListener("submit", (e) => {
  e.preventDefault();
  const intencoes = ler("lenv-intencoes", []);
  intencoes.unshift({
    produtoId: $("#intencao-produto").value,
    alvo: Number($("#intencao-alvo").value),
    teto: Number($("#intencao-teto").value),
    modo: $("#intencao-modo").value,
  });
  salvar("lenv-intencoes", intencoes);
  renderIntencoes();
  toast("Cart Buddy monitorando para você.");
});

// ---------- Início do app ----------
async function iniciar() {
  try { config = await fetch("/api/config").then((r) => r.json()); } catch { /* segue sem config */ }
  $("#intencao-produto").innerHTML = PRODUTOS.map((p) => `<option value="${p.id}">${p.nome}</option>`).join("");
  renderCategorias();
  renderGrade();
  renderPedidos();
  renderIntencoes();
}
iniciar();

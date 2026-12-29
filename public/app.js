// LENV — versão local executável (npm start), espelhando a LENV Stellar de 29/12/2026.
// Honestidade: catálogo/lojas/contas são locais (localStorage) e de demonstração;
// Pix/cartão não cobram; a "IA" interpreta a busca sobre o catálogo local, sem
// modelo externo. Real de verdade: o pagamento Stellar Testnet verificado no
// Horizon pelo servidor local (server.mjs) — código só após a confirmação.

"use strict";

/* ================= catálogo fictício ================= */
// titulo: curto e objetivo (cartão). variante: uma linha discreta.
// tags/needs alimentam a busca por necessidade e por objetivo.
const PRODUTOS_BASE = [
  { id: "creme-frizz", titulo: "Creme Anti-Frizz Linha Cachos", marca: "Linha Cachos", categoria: "Beleza", variante: "Cacheado · 300 ml", specs: "cabelo cacheado, sem enxágue, definição e controle de frizz", tags: ["frizz", "cacheado", "cabelo", "creme", "pentear"], menorMarca: false, avaliacao: 4.8, hue: 195, histMin: 29.9 },
  { id: "creme-frizz-bairro", titulo: "Creme Anti-Frizz Beleza do Bairro", marca: "Beleza do Bairro", categoria: "Beleza", variante: "Cacheado · 200 ml", specs: "cabelo cacheado, sem enxágue, controle de frizz, marca local", tags: ["frizz", "cacheado", "cabelo", "creme", "pentear"], menorMarca: true, avaliacao: 4.9, hue: 205, histMin: 21.9 },
  { id: "mascara-hidratacao", titulo: "Máscara Hidratação Quintal", marca: "Quintal Beleza", categoria: "Beleza", variante: "Todos os cabelos · 250 g", specs: "hidratação profunda, cabelo ressecado", tags: ["hidratacao", "cabelo", "mascara"], menorMarca: true, avaliacao: 4.7, hue: 215, histMin: 27.9 },
  { id: "protetor-fps60", titulo: "Protetor Solar FPS 60 Sol do Rio", marca: "Sol do Rio", categoria: "Beleza", variante: "FPS 60 · 120 g", specs: "proteção solar, toque seco, praia", tags: ["protetor", "solar", "praia", "fps"], menorMarca: false, avaliacao: 4.8, hue: 32, histMin: 39.9 },
  { id: "bone-roxo", titulo: "Boné Roxo Aba Vetor", marca: "Vetor", categoria: "Moda", variante: "Roxo · aba curva", specs: "boné de seis painéis, fecho metálico ajustável", tags: ["bone", "roxo", "aba", "curva"], menorMarca: false, avaliacao: 4.9, hue: 262, histMin: 44.9 },
  { id: "tenis-olympikus", titulo: "Tênis Olympikus", marca: "Olympikus", categoria: "Esporte", variante: "Vermelho · nº 40", specs: "corrida de rua, amortecimento leve", tags: ["tenis", "corrida", "vermelho", "40"], menorMarca: false, avaliacao: 4.9, hue: 350, histMin: 379.9 },
  { id: "tenis-voa", titulo: "Tênis Voa", marca: "Voa", categoria: "Esporte", variante: "Azul · nº 41", specs: "corrida de rua, amortecimento leve, marca menor", tags: ["tenis", "corrida", "azul", "41"], menorMarca: true, avaliacao: 4.7, hue: 210, histMin: 259.9 },
  { id: "garrafa-termica", titulo: "Garrafa Térmica FrioBom", marca: "FrioBom", categoria: "Esporte", variante: "Inox · 750 ml", specs: "12 h gelada, academia e escritório", tags: ["garrafa", "termica", "agua", "escritorio"], menorMarca: true, avaliacao: 4.8, hue: 190, histMin: 54.9 },
  { id: "fone-bluetooth", titulo: "Fone Bluetooth SomLivre", marca: "SomLivre", categoria: "Eletrônicos", variante: "Bluetooth 5.3 · estojo", specs: "áudio sem fio, 24 h de bateria, chamadas e reuniões", tags: ["fone", "bluetooth", "audio", "reuniao", "escritorio"], menorMarca: false, avaliacao: 4.7, hue: 230, histMin: 119.9 },
  { id: "carregador-usbc", titulo: "Carregador USB-C Volt+", marca: "Volt+", categoria: "Eletrônicos", variante: "USB-C · 25 W", specs: "carga rápida para celular, cabo incluso", tags: ["carregador", "usb-c", "usbc", "celular", "carga", "rapida"], menorMarca: false, avaliacao: 4.8, hue: 200, histMin: 39.9 },
  { id: "cabo-usbc", titulo: "Cabo USB-C Trançado BairroTech", marca: "BairroTech", categoria: "Eletrônicos", variante: "USB-C · 1,5 m", specs: "cabo trançado reforçado, carga rápida", tags: ["cabo", "usb-c", "usbc", "carregador", "celular"], menorMarca: true, avaliacao: 4.6, hue: 240, histMin: 24.9 },
  { id: "suporte-notebook", titulo: "Suporte de Notebook ErgoLar", marca: "ErgoLar", categoria: "Escritório", variante: "Alumínio · dobrável", specs: "ergonomia para home office, até 15 polegadas", tags: ["suporte", "notebook", "escritorio", "home", "office", "ergonomia"], menorMarca: true, avaliacao: 4.8, hue: 205, histMin: 89.9 },
  { id: "cadeira-escritorio", titulo: "Cadeira de Escritório ConfortoLar", marca: "ConfortoLar", categoria: "Escritório", variante: "Preta · apoio lombar", specs: "cadeira ergonômica para home office, regulagem de altura", tags: ["cadeira", "escritorio", "home", "office", "ergonomia"], menorMarca: false, avaliacao: 4.7, hue: 220, histMin: 649.9 },
  { id: "mesa-escritorio", titulo: "Mesa de Escritório Madeira Viva", marca: "Madeira Viva", categoria: "Escritório", variante: "120 × 60 cm", specs: "mesa para home office, tampo de madeira", tags: ["mesa", "escritorio", "home", "office"], menorMarca: true, avaliacao: 4.8, hue: 28, histMin: 449.9 },
  { id: "luminaria-mesa", titulo: "Luminária de Mesa LuzClara", marca: "LuzClara", categoria: "Escritório", variante: "LED · braço articulado", specs: "luz de leitura para escritório e estudo", tags: ["luminaria", "mesa", "escritorio", "estudo", "luz"], menorMarca: true, avaliacao: 4.7, hue: 45, histMin: 74.9 },
  { id: "teclado-sem-fio", titulo: "Teclado Sem Fio TecLar", marca: "TecLar", categoria: "Escritório", variante: "ABNT2 · Bluetooth", specs: "teclado para home office, bateria recarregável", tags: ["teclado", "escritorio", "home", "office", "computador"], menorMarca: true, avaliacao: 4.6, hue: 215, histMin: 129.9 },
  { id: "mouse-sem-fio", titulo: "Mouse Sem Fio TecLar", marca: "TecLar", categoria: "Escritório", variante: "Silencioso · USB", specs: "mouse para home office, clique silencioso", tags: ["mouse", "escritorio", "home", "office", "computador"], menorMarca: true, avaliacao: 4.6, hue: 225, histMin: 59.9 },
  { id: "cafe-500", titulo: "Café Serra Alta", marca: "Serra Alta", categoria: "Mercado", variante: "Moído · 500 g", specs: "café torrado e moído, torra média", tags: ["cafe", "mercado"], menorMarca: false, avaliacao: 4.8, hue: 24, histMin: 24.9 },
  { id: "cafe-quintal", titulo: "Café Quintal", marca: "Quintal Café", categoria: "Mercado", variante: "Grãos · 250 g", specs: "café especial em grãos, torra média, marca local", tags: ["cafe", "mercado", "graos"], menorMarca: true, avaliacao: 4.9, hue: 30, histMin: 28.9 },
  { id: "racao-premium", titulo: "Ração Premium NutriPet", marca: "NutriPet", categoria: "Pets", variante: "Cães adultos · 10 kg", specs: "ração premium para cães adultos", tags: ["racao", "cachorro", "pet", "cao"], menorMarca: false, avaliacao: 4.9, hue: 36, histMin: 169.9 },
  { id: "coleira-petcare", titulo: "Coleira PetCare", marca: "PetCare", categoria: "Pets", variante: "Vermelha · tamanho M", specs: "coleira ajustável para cães", tags: ["coleira", "cachorro", "pet"], menorMarca: false, avaliacao: 4.9, hue: 355, histMin: 29.9 },
  { id: "roupa-pos-cirurgica", titulo: "Roupa Pós-Cirúrgica PetCare", marca: "PetCare", categoria: "Pets", variante: "Cão e gato · tamanho M", specs: "roupa cirúrgica pós-castração", tags: ["roupa", "cirurgica", "castracao", "pet", "gato"], menorMarca: false, avaliacao: 4.9, hue: 200, histMin: 49.9 },
  { id: "macacao-bichosolto", titulo: "Macacão Pet BichoSolto", marca: "BichoSolto", categoria: "Pets", variante: "Tamanho M", specs: "macacão pós-cirúrgico pet confort, alternativa de marca em ascensão", tags: ["macacao", "cirurgico", "castracao", "pet", "gato"], menorMarca: true, avaliacao: 4.9, hue: 185, histMin: 38.9 },
  { id: "mochila-urbana", titulo: "Mochila Urbana Trilha", marca: "Trilha", categoria: "Moda", variante: "20 L · bolso notebook", specs: "mochila diária com bolso para notebook 15 polegadas", tags: ["mochila", "notebook", "urbana"], menorMarca: false, avaliacao: 4.8, hue: 215, histMin: 139.9 },
];

const LOJAS = [
  { id: "loja-esquina", nome: "Mercadinho da Esquina", distanciaKm: 0.4, avaliacao: 4.8, entregaTaxa: 4.9, entregaMin: 25, preparoMin: 10, menor: true },
  { id: "loja-centro", nome: "Loja do Centro", distanciaKm: 0.8, avaliacao: 4.7, entregaTaxa: 6.9, entregaMin: 35, preparoMin: 15, menor: false },
  { id: "loja-bairro", nome: "Comércio do Bairro", distanciaKm: 1.6, avaliacao: 4.9, entregaTaxa: 5.9, entregaMin: 40, preparoMin: 12, menor: true },
  { id: "loja-zona-norte", nome: "Casa & Cia Zona Norte", distanciaKm: 2.4, avaliacao: 4.6, entregaTaxa: 8.9, entregaMin: 50, preparoMin: 20, menor: false },
  { id: "loja-shopping", nome: "Mega Store Shopping", distanciaKm: 3.4, avaliacao: 4.4, entregaTaxa: 12.9, entregaMin: 65, preparoMin: 25, menor: false },
  { id: "loja-feira", nome: "Feira Criativa Local", distanciaKm: 1.1, avaliacao: 4.9, entregaTaxa: 3.9, entregaMin: 30, preparoMin: 8, menor: true },
];

// Ofertas determinísticas (produto × loja) a partir do catálogo fictício.
function hashTexto(s) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }
const PRECOS_BASE = { "creme-frizz": 34.9, "creme-frizz-bairro": 24.9, "mascara-hidratacao": 32.9, "protetor-fps60": 44.9, "bone-roxo": 54.9, "tenis-olympikus": 429.9, "tenis-voa": 299.9, "garrafa-termica": 64.9, "fone-bluetooth": 139.9, "carregador-usbc": 49.9, "cabo-usbc": 29.9, "suporte-notebook": 109.9, "cadeira-escritorio": 749.9, "mesa-escritorio": 529.9, "luminaria-mesa": 89.9, "teclado-sem-fio": 149.9, "mouse-sem-fio": 69.9, "cafe-500": 28.9, "cafe-quintal": 32.9, "racao-premium": 189.9, "coleira-petcare": 34.9, "roupa-pos-cirurgica": 59.9, "macacao-bichosolto": 44.9, "mochila-urbana": 159.9 };
const ESTADOS_DISP = [
  { estado: "Estoque confirmado", origem: "conferido pela loja", validadeMin: 120 },
  { estado: "Informado pela loja", origem: "cadastro da loja", validadeMin: 360 },
  { estado: "Pode estar desatualizado", origem: "última atualização há horas", validadeMin: 0 },
];
function ofertasGeradas(produtoId) {
  const h = hashTexto(produtoId);
  const base = PRECOS_BASE[produtoId] || 49.9;
  const qtd = 2 + (h % 4); // 2 a 5 lojas
  const lojas = [...LOJAS].sort((a, b) => hashTexto(produtoId + a.id) - hashTexto(produtoId + b.id)).slice(0, qtd);
  return lojas.map((l, i) => {
    const variacao = 1 + ((hashTexto(produtoId + l.id) % 21) - 6) / 100;
    return {
      produtoId, lojaId: l.id,
      preco: Math.round(base * variacao * 100) / 100,
      estoque: 1 + (hashTexto(l.id + produtoId) % 12),
      disp: ESTADOS_DISP[(h + i) % ESTADOS_DISP.length],
      atualizadoEm: Date.now() - ((h + i * 37) % 300) * 60000,
    };
  });
}

/* ================= estado local ================= */
const ler = (chave, padrao) => { try { return JSON.parse(localStorage.getItem("lenv2-" + chave)) ?? padrao; } catch { return padrao; } };
const salvar = (chave, valor) => localStorage.setItem("lenv2-" + chave, JSON.stringify(valor));
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const semAcento = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

let lang = ler("lang", "pt");
let tema = ler("tema", "gelo");
let sessao = ler("sessao", null);           // { email, nome, demo }
let perfil = ler("perfil", "consumidor");   // consumidor | empresa | entregador | admin
let viewAtual = "inicio";
let lojaAba = "loja";
let config = { stellarAddress: "", network: "testnet" };
let pedidoAtual = null;
let metodoAtual = "stellar";
let ordenacao = "recomendado";
let resultadoIA = null;
let campanhaIdx = 0;
let campanhaTimer = null;
let reservaTimer = null;

const produtos = () => [...PRODUTOS_BASE, ...ler("produtos-loja", [])];
const produto = (id) => produtos().find((p) => p.id === id);
const loja = (id) => LOJAS.find((l) => l.id === id) || { nome: "Minha loja", distanciaKm: 0.9, avaliacao: 5, entregaTaxa: 5.9, entregaMin: 35, preparoMin: 15, menor: true };
function ofertasDe(id) {
  const extras = ler("ofertas-loja", []).filter((o) => o.produtoId === id);
  return [...ofertasGeradas(id), ...extras].filter((o) => o.estoque > 0);
}
const menorPreco = (id) => Math.min(...ofertasDe(id).map((o) => o.preco));
const tempoApeMin = (km) => Math.max(4, Math.round(km * 12));
const dinheiro = (v) => v.toLocaleString(lang === "en" ? "en-US" : "pt-BR", { style: "currency", currency: "BRL" });
const iniciais = (p) => p.marca.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
const fotoEstilo = (p) => `background:linear-gradient(140deg,hsl(${p.hue} 75% 62%),hsl(${(p.hue + 40) % 360} 80% 42%))`;

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg; el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => (el.hidden = true), 4500);
}
function registrarClique(rotulo) {
  const cliques = ler("cliques", {});
  cliques[rotulo] = (cliques[rotulo] || 0) + 1;
  salvar("cliques", cliques);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button, a");
  if (b) registrarClique((b.dataset.track || b.textContent || "botao").trim().slice(0, 40) || "botao");
});

/* ================= i18n (PT/EN) ================= */
const T = {
  pt: {
    buscar: "Descreva o que você precisa…", entrarDireto: "Entrar direto", google: "Entrar com Google",
    demoNota: "Entrar direto é a conta de demonstração, só desta entrada.", ouEmail: "ou com e-mail e senha",
    entrar: "Entrar", criarConta: "Criar conta", souProdutor: "Sou produtor · Tenho uma loja",
    email: "E-mail", senha: "Senha", nome: "Seu nome", esqueci: "Esqueci minha senha", mostrar: "Mostrar",
    semConta: "Não há conta com esse e-mail. Crie a conta ou confira o endereço.",
    senhaErrada: "Senha incorreta para esse e-mail.",
    regra8: "pelo menos 8 caracteres", regraLetra: "uma letra", regraNumero: "um número",
    prefsTitulo: "O que você procura na LENV?", prefsNota: "Suas preferências alimentam o Para você. Pode mudar depois na Me.",
    continuar: "Continuar", paraVoce: "Para você", explorar: "Explorar o catálogo", verTudo: "Ver tudo",
    iaTitulo: "IA da LENV", iaNota: "Descreva a necessidade ou o objetivo. A interpretação roda sobre o catálogo local desta versão — não é assistente conversacional nem modelo externo, e nada é inventado: só aparece o que existe nas lojas.",
    aPartirDe: "a partir de", lojasTem: (n) => n === 1 ? "1 loja tem" : `${n} lojas têm`,
    inicio: "Início", carrinho: "Carrinho", pedidos: "Pedidos", me: "Me",
    voltar: "← Voltar", disponibilidade: "Disponibilidade por loja", semelhantes: "Recomendados semelhantes",
    reservar: "Reservar", addCarrinho: "Adicionar ao carrinho", monitorar: "Monitorar preço",
    custoTotal: "Custo total com entrega", retirada: "retirada", entrega: "entrega",
    maisRapido: "Mais rápido", menorPrecoOrd: "Menor preço", custoBeneficio: "Melhor custo-benefício",
    proximidade: "Maior proximidade", recomendado: "Recomendado",
    solucaoDireta: "Solução direta", alternativa: "Alternativa aproximada",
    obrigatorios: "Requisitos obrigatórios", preferencias: "Preferências",
    revalidar: "Revalidar disponibilidade", atualizado: "atualizado",
    carrinhoVazio: "Seu carrinho está vazio.", finalizar: "Finalizar reserva",
    cupom: "Cupom", aplicar: "Aplicar", subtotal: "Subtotal", desconto: "Desconto", total: "Total",
    reservaPor: "Reserva segurada por", minutos: "min",
    codigoUsoUnico: "Código de uso único", tempoEconomizado: "Tempo economizado estimado",
    sair: "Sair", favoritos: "Favoritos", juizes: "Stellar · Para juízes",
    consumidor: "Consumidor", empresa: "Empresa", entregador: "Entregador", administracao: "Administração",
    aparencia: "Aparência e cores", idioma: "Idioma",
  },
  en: {
    buscar: "Describe what you need…", entrarDireto: "Enter directly", google: "Continue with Google",
    demoNota: "Direct entry is the demo account, for this entry only.", ouEmail: "or with email and password",
    entrar: "Sign in", criarConta: "Create account", souProdutor: "I'm a producer · I have a store",
    email: "Email", senha: "Password", nome: "Your name", esqueci: "Forgot my password", mostrar: "Show",
    semConta: "There is no account with this email. Create one or check the address.",
    senhaErrada: "Incorrect password for this email.",
    regra8: "at least 8 characters", regraLetra: "one letter", regraNumero: "one number",
    prefsTitulo: "What are you looking for on LENV?", prefsNota: "Your preferences feed For you. You can change them later in Me.",
    continuar: "Continue", paraVoce: "For you", explorar: "Explore the catalog", verTudo: "See all",
    iaTitulo: "LENV AI", iaNota: "Describe the need or the goal. Interpretation runs over this version's local catalog — it is not a conversational assistant or an external model, and nothing is invented: only what stores actually carry shows up.",
    aPartirDe: "from", lojasTem: (n) => n === 1 ? "1 store has it" : `${n} stores have it`,
    inicio: "Home", carrinho: "Cart", pedidos: "Orders", me: "Me",
    voltar: "← Back", disponibilidade: "Availability by store", semelhantes: "Recommended similars",
    reservar: "Reserve", addCarrinho: "Add to cart", monitorar: "Watch price",
    custoTotal: "Total cost with delivery", retirada: "pickup", entrega: "delivery",
    maisRapido: "Fastest", menorPrecoOrd: "Lowest price", custoBeneficio: "Best value",
    proximidade: "Closest", recomendado: "Recommended",
    solucaoDireta: "Direct solution", alternativa: "Approximate alternative",
    obrigatorios: "Must-have requirements", preferencias: "Preferences",
    revalidar: "Revalidate availability", atualizado: "updated",
    carrinhoVazio: "Your cart is empty.", finalizar: "Finish reservation",
    cupom: "Coupon", aplicar: "Apply", subtotal: "Subtotal", desconto: "Discount", total: "Total",
    reservaPor: "Reservation held for", minutos: "min",
    codigoUsoUnico: "Single-use code", tempoEconomizado: "Estimated time saved",
    sair: "Sign out", favoritos: "Favorites", juizes: "Stellar · For judges",
    consumidor: "Consumer", empresa: "Business", entregador: "Courier", administracao: "Administration",
    aparencia: "Appearance and colors", idioma: "Language",
  },
};
const t = (chave) => T[lang][chave] ?? T.pt[chave] ?? chave;

/* ================= ícones (linha fina, relógio embutido via CSS) ================= */
const ICONES = {
  inicio: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11 12 4l8 7"/><path d="M6 9.5V20h12V9.5"/></svg>',
  cartbuddy: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 1.6M9.5 2.8h5"/></svg>',
  carrinho: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2.4l2.2 11.2a1.8 1.8 0 0 0 1.8 1.4h8.4a1.8 1.8 0 0 0 1.8-1.4L21 8H6"/><circle cx="10" cy="20.4" r="1.3"/><circle cx="17.5" cy="20.4" r="1.3"/></svg>',
  pedidos: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5Z"/><path d="M4 8.5 12 13l8-4.5M12 13v7"/></svg>',
  me: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c1.4-3.4 4-5 7-5s5.6 1.6 7 5"/></svg>',
  loja: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v10h16V10M3.5 6.5 5 3h14l1.5 3.5a2.8 2.8 0 0 1-5.6 0 2.8 2.8 0 0 1-5.6 0 2.8 2.8 0 0 1-5.8 0Z"/></svg>',
  incluir: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 8.5v7M8.5 12h7"/></svg>',
  administrar: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/></svg>',
  coracao: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20.5C7 16.5 3.5 13.2 3.5 9.3 3.5 6.4 5.7 4.5 8.2 4.5c1.6 0 3 .8 3.8 2 .8-1.2 2.2-2 3.8-2 2.5 0 4.7 1.9 4.7 4.8 0 3.9-3.5 7.2-8.5 11.2Z"/></svg>',
};

/* ================= navegação ================= */
function mostrar(view) {
  viewAtual = view;
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("ativa", v.id === `view-${view}`));
  renderHotbar();
  window.scrollTo({ top: 0 });
}
function renderHotbar() {
  const carrinho = ler("carrinho", []);
  const intencoes = ler("intencoes", []);
  const itens = [
    ["inicio", ICONES.inicio, t("inicio"), 0],
    ["cartbuddy", ICONES.cartbuddy, "Cart Buddy", intencoes.filter((i) => menorPreco(i.produtoId) <= i.teto).length],
    ["carrinho", ICONES.carrinho, t("carrinho"), carrinho.reduce((s, i) => s + i.qtd, 0)],
    ["pedidos", ICONES.pedidos, t("pedidos"), 0],
    ["me", ICONES.me, t("me"), 0],
  ];
  $("#hotbar").innerHTML = itens.map(([view, icone, rotulo, selo]) => `
    <button type="button" data-nav="${view}" class="${viewAtual === view ? "ativa" : ""}">
      <span class="icone">${icone}</span>${rotulo}
      ${selo ? `<span class="selo">${selo}</span>` : ""}
    </button>`).join("");
  document.querySelectorAll("[data-nav]").forEach((b) => b.addEventListener("click", () => {
    perfil = perfil === "empresa" && b.dataset.nav !== "me" ? perfil : perfil;
    mostrar(b.dataset.nav);
    if (b.dataset.nav === "inicio") renderInicio();
    if (b.dataset.nav === "carrinho") renderCarrinho();
    if (b.dataset.nav === "cartbuddy") renderCartBuddy();
    if (b.dataset.nav === "pedidos") renderPedidos();
    if (b.dataset.nav === "me") renderMe();
  }));
  const favs = ler("favoritos", []);
  $("#selo-favoritos").hidden = favs.length === 0;
  $("#selo-favoritos").textContent = favs.length;
  renderHotbarLoja();
}
function renderHotbarLoja() {
  const naLoja = perfil === "empresa" && viewAtual === "loja";
  $("#hotbar-loja").hidden = !naLoja;
  $("#hotbar").hidden = naLoja;
  if (!naLoja) return;
  const itens = [
    ["loja", ICONES.loja, "Loja"], ["pedidos-feitos", ICONES.pedidos, "Pedidos feitos"],
    ["incluir", ICONES.incluir, "Incluir produto"], ["administrar", ICONES.administrar, "Administrar loja"],
    ["me", ICONES.me, t("me")],
  ];
  $("#hotbar-loja").innerHTML = itens.map(([aba, icone, rotulo]) => `
    <button type="button" data-loja-aba="${aba}" class="${lojaAba === aba ? "ativa" : ""}">
      <span class="icone">${icone}</span>${rotulo}</button>`).join("");
  document.querySelectorAll("[data-loja-aba]").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.lojaAba === "me") { mostrar("me"); renderMe(); return; }
    lojaAba = b.dataset.lojaAba; renderLoja();
  }));
}

/* ================= login / contas locais ================= */
const hashSenha = (s) => { let h = 5381; for (const c of s) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return "h" + h.toString(36); };
let loginModo = "entrar"; // entrar | criar | produtor | prefs
let loginErro = "";
let prefsSelecionadas = new Set();
let contaPendente = null;

function renderLogin() {
  $("#view-login").hidden = false;
  $("#app").hidden = true;
  $("#login-destaques").innerHTML = [
    [ICONES.inicio, t("inicio")], [ICONES.cartbuddy, "Cart Buddy"],
    [ICONES.carrinho, t("carrinho")], [ICONES.pedidos, t("pedidos")],
  ].map(([icone, rotulo]) => `<li><span class="icone">${icone}</span>${rotulo}</li>`).join("");

  const card = $("#login-card");
  if (loginModo === "prefs") {
    const cats = [...new Set(produtos().map((p) => p.categoria))];
    card.innerHTML = `
      <h1>${t("prefsTitulo")}</h1><p class="sub">${t("prefsNota")}</p>
      <div class="chips">${cats.map((c) => `<button type="button" data-pref="${esc(c)}" class="${prefsSelecionadas.has(c) ? "sel" : ""}">${esc(c)}</button>`).join("")}</div>
      <button class="primario largo" id="prefs-continuar" type="button">${t("continuar")}</button>`;
    card.querySelectorAll("[data-pref]").forEach((b) => b.addEventListener("click", () => {
      prefsSelecionadas.has(b.dataset.pref) ? prefsSelecionadas.delete(b.dataset.pref) : prefsSelecionadas.add(b.dataset.pref);
      renderLogin();
    }));
    $("#prefs-continuar").addEventListener("click", () => {
      const contas = ler("contas", {});
      if (contaPendente && contas[contaPendente]) {
        contas[contaPendente].prefs = [...prefsSelecionadas];
        salvar("contas", contas);
      }
      entrarNoApp();
    });
    return;
  }

  const criando = loginModo === "criar" || loginModo === "produtor";
  card.innerHTML = `
    <div class="linha espalha"><span></span><button class="pill" id="login-lang" type="button">PT · EN</button></div>
    <h1>${loginModo === "produtor" ? t("souProdutor") : "Entrar na LENV"}</h1>
    <p class="sub">${t("demoNota")}</p>
    <div class="linha" style="margin:16px 0 4px">
      <button class="primario" id="entrar-direto" type="button" style="flex:1">${t("entrarDireto")}</button>
      <button class="secundario" id="entrar-google" type="button" style="flex:1">G&nbsp; ${t("google")}</button>
    </div>
    <div class="divisor">${t("ouEmail")}</div>
    <div class="abas">
      <button type="button" data-modo="entrar" class="${loginModo === "entrar" ? "ativa" : ""}">${t("entrar")}</button>
      <button type="button" data-modo="criar" class="${criando ? "ativa" : ""}">${t("criarConta")}</button>
    </div>
    ${loginModo !== "produtor" ? `<button class="secundario largo" id="sou-produtor" type="button">${t("souProdutor")}</button>` : ""}
    <form class="form" id="form-login" style="margin-top:16px">
      ${criando ? `<label>${t("nome")}<input id="login-nome" autocomplete="name" required /></label>` : ""}
      ${loginModo === "produtor" ? `<label>Nome da loja<input id="login-loja" placeholder="Ex.: Doces da Ana" required /></label>` : ""}
      <label>${t("email")}<input id="login-email" type="email" autocomplete="email" placeholder="voce@exemplo.com" required /></label>
      <label>${t("senha")}
        <span class="linha" style="flex-wrap:nowrap">
          <input id="login-senha" type="password" autocomplete="${criando ? "new-password" : "current-password"}" required />
          <button class="pill" id="mostrar-senha" type="button">${t("mostrar")}</button>
        </span>
      </label>
      ${criando ? `<ul class="regras-senha" id="regras-senha">
        <li data-regra="8">○ ${t("regra8")}</li>
        <li data-regra="letra">○ ${t("regraLetra")}</li>
        <li data-regra="numero">○ ${t("regraNumero")}</li></ul>` : ""}
      ${loginErro ? `<p class="erro" role="alert">${esc(loginErro)}</p>` : ""}
      <button class="primario largo" type="submit">${criando ? t("criarConta") : t("entrar")}</button>
    </form>
    ${loginModo === "entrar" ? `<p style="text-align:center"><button class="voltar" id="esqueci" type="button">${t("esqueci")}</button></p>` : ""}
    <p style="text-align:center;margin:6px 0 0"><button class="voltar" id="login-juizes" type="button">${t("juizes")} →</button></p>`;

  $("#login-lang").addEventListener("click", alternarIdioma);
  $("#entrar-direto").addEventListener("click", () => {
    sessao = { email: "demo@lenv.local", nome: "Conta demo", demo: true };
    salvar("sessao", sessao); perfil = "consumidor"; salvar("perfil", perfil);
    entrarNoApp();
  });
  $("#entrar-google").addEventListener("click", () =>
    toast(lang === "en"
      ? "Google sign-in is wired but waiting for the owners' Client ID — no fake login here."
      : "Entrar com Google está estruturalmente pronto, aguardando o Client ID dos donos — sem fingir login."));
  $("#login-juizes").addEventListener("click", () => { entrarNoApp(); mostrar("juizes"); renderJuizes(); });
  card.querySelectorAll("[data-modo]").forEach((b) => b.addEventListener("click", () => {
    loginModo = b.dataset.modo; loginErro = ""; renderLogin(); // e-mail/senha não vazam entre abas
  }));
  const produtor = $("#sou-produtor");
  if (produtor) produtor.addEventListener("click", () => { loginModo = "produtor"; loginErro = ""; renderLogin(); });
  const esqueci = $("#esqueci");
  if (esqueci) esqueci.addEventListener("click", () =>
    toast(lang === "en"
      ? "Password recovery by email is wired but waiting for the owners' email provider — nothing was sent."
      : "Recuperação por e-mail está estruturalmente pronta, aguardando o provedor dos donos — nada foi enviado."));
  $("#mostrar-senha").addEventListener("click", () => {
    const campo = $("#login-senha");
    campo.type = campo.type === "password" ? "text" : "password";
  });
  const senha = $("#login-senha");
  if (criando) senha.addEventListener("input", () => {
    const v = senha.value;
    const regras = { "8": v.length >= 8, letra: /[A-Za-zÀ-ÿ]/.test(v), numero: /\d/.test(v) };
    document.querySelectorAll("#regras-senha li").forEach((li) => {
      const ok = regras[li.dataset.regra];
      li.classList.toggle("ok", ok);
      li.textContent = `${ok ? "●" : "○"} ${li.textContent.slice(2)}`;
    });
  });
  $("#form-login").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#login-email").value.trim().toLowerCase();
    const senhaValor = senha.value;
    const contas = ler("contas", {});
    if (!criando) {
      if (!contas[email]) { loginErro = t("semConta"); renderLogin(); return; }
      if (contas[email].senha !== hashSenha(senhaValor)) { loginErro = t("senhaErrada"); renderLogin(); return; }
      sessao = { email, nome: contas[email].nome, demo: false };
      salvar("sessao", sessao);
      perfil = contas[email].loja ? "empresa" : "consumidor"; salvar("perfil", perfil);
      loginErro = ""; entrarNoApp(); return;
    }
    if (senhaValor.length < 8 || !/[A-Za-zÀ-ÿ]/.test(senhaValor) || !/\d/.test(senhaValor)) {
      loginErro = lang === "en" ? "Password must meet the three rules above." : "A senha precisa cumprir as três regras acima.";
      renderLogin(); return;
    }
    if (contas[email]) { loginErro = lang === "en" ? "An account with this email already exists." : "Já existe conta com esse e-mail. Entre por ela."; renderLogin(); return; }
    contas[email] = {
      nome: $("#login-nome").value.trim(), senha: hashSenha(senhaValor), prefs: [],
      loja: loginModo === "produtor" ? { nome: $("#login-loja").value.trim() } : null,
    };
    salvar("contas", contas);
    sessao = { email, nome: contas[email].nome, demo: false };
    salvar("sessao", sessao);
    perfil = contas[email].loja ? "empresa" : "consumidor"; salvar("perfil", perfil);
    contaPendente = email; prefsSelecionadas = new Set(); loginErro = "";
    if (perfil === "empresa") { entrarNoApp(); mostrar("loja"); renderLoja(); }
    else { loginModo = "prefs"; renderLogin(); }
  });
}
function entrarNoApp() {
  $("#view-login").hidden = true;
  $("#app").hidden = false;
  $("#busca").placeholder = t("buscar");
  renderInicio(); mostrar(perfil === "empresa" ? "loja" : "inicio");
  if (perfil === "empresa") renderLoja();
  renderHotbar();
}
function alternarIdioma() {
  lang = lang === "pt" ? "en" : "pt";
  salvar("lang", lang);
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  if ($("#app").hidden) renderLogin();
  else { $("#busca").placeholder = t("buscar"); renderInicio(); renderHotbar(); if (viewAtual === "me") renderMe(); }
}

/* ================= cartões e início ================= */
function cartaoProduto(p, extra = "") {
  const ofertas = ofertasDe(p.id);
  const maisPerto = Math.min(...ofertas.map((o) => loja(o.lojaId).distanciaKm));
  const favs = ler("favoritos", []);
  const fav = favs.includes(p.id);
  return `
  <article class="produto" data-abrir="${p.id}" tabindex="0" role="button" aria-label="${esc(p.titulo)}">
    ${p.menorMarca ? `<span class="selo-produto">${lang === "en" ? "Rising brand" : "Em ascensão"}</span>` : ""}
    <button type="button" class="fav ${fav ? "ativo" : ""}" data-fav="${p.id}" aria-label="${t("favoritos")}">${ICONES.coracao}</button>
    <div class="foto" style="${fotoEstilo(p)}" aria-hidden="true">${iniciais(p)}</div>
    <div class="info">
      <div class="nome">${esc(p.titulo)}</div>
      <div class="variante">${esc(p.variante)}</div>
      ${extra}
      <div class="preco"><small>${t("aPartirDe")}</small> ${dinheiro(menorPreco(p.id))}</div>
      <div class="contexto">${t("lojasTem")(ofertas.length)} · ≈${tempoApeMin(maisPerto)} min · ★ ${String(p.avaliacao).replace(".", ",")}</div>
    </div>
  </article>`;
}
function ligarCartoes(raiz = document) {
  raiz.querySelectorAll("[data-abrir]").forEach((el) => {
    el.addEventListener("click", (e) => { if (!e.target.closest("[data-fav]")) abrirProduto(el.dataset.abrir); });
    el.addEventListener("keydown", (e) => { if (e.key === "Enter") abrirProduto(el.dataset.abrir); });
  });
  raiz.querySelectorAll("[data-fav]").forEach((b) => b.addEventListener("click", (e) => {
    e.stopPropagation();
    let favs = ler("favoritos", []);
    favs = favs.includes(b.dataset.fav) ? favs.filter((f) => f !== b.dataset.fav) : [...favs, b.dataset.fav];
    salvar("favoritos", favs);
    b.classList.toggle("ativo");
    renderHotbar();
  }));
}

const CAMPANHAS = [
  { rotulo: "Campanha de demonstração · LENV", titulo: "A variante certa, sem peregrinar: 10% com BEMVINDO10", texto: "Reserva de 10 minutos e tempo economizado — desconto de até R$ 30, mínimo de R$ 50.", cupom: "BEMVINDO10" },
  { rotulo: "Cart Buddy", titulo: "Defina seu teto. Avisamos na sua vez.", texto: "Monitoramento com fila justa: quem chegou primeiro, compra primeiro — só dentro do teto que você autorizou.", cupom: "" },
  { rotulo: "Stellar Testnet", titulo: "Pagou, provou: código só após confirmação", texto: "Pagamento verificável no Horizon com memo único do pedido. Sem confirmação, sem código.", cupom: "" },
];
function renderCampanha() {
  const c = CAMPANHAS[campanhaIdx];
  const agora = new Date();
  const relogios = [
    String(agora.getHours()).padStart(2, "0"),
    String(agora.getMinutes()).padStart(2, "0"),
    String(agora.getSeconds()).padStart(2, "0"),
  ];
  return `
  <div class="campanha" aria-label="Campanha">
    <div class="campanha-slide">
      <small>${c.rotulo}</small><h2>${c.titulo}</h2><p>${c.texto}</p>
      ${c.cupom ? `<span class="cupom">${c.cupom}</span>` : ""}
      <button class="primario" type="button" id="campanha-acao">${lang === "en" ? "Shop now" : "Comprar agora"}</button>
    </div>
    <div class="campanha-pontos" role="tablist" aria-label="Slides">
      ${CAMPANHAS.map((_, i) => i === campanhaIdx
        ? `<button type="button" data-slide="${i}" aria-label="Slide ${i + 1}"><span class="ativo">${relogios[i]}</span></button>`
        : `<button type="button" data-slide="${i}" aria-label="Slide ${i + 1}"><span class="ponto"></span></button>`).join("")}
    </div>
  </div>`;
}
function iniciarCampanha() {
  clearInterval(campanhaTimer);
  campanhaTimer = setInterval(() => {
    if (viewAtual !== "inicio" || $("#app").hidden) return;
    campanhaIdx = (campanhaIdx + 1) % CAMPANHAS.length;
    const el = $("#campanha");
    if (el) { el.innerHTML = renderCampanha(); ligarCampanha(); }
  }, 5000);
  // relógio da abinha ativa, segundo a segundo
  setInterval(() => {
    const ativo = document.querySelector(".campanha-pontos .ativo");
    if (!ativo || viewAtual !== "inicio") return;
    const agora = new Date();
    ativo.textContent = [agora.getHours(), agora.getMinutes(), agora.getSeconds()]
      .map((n) => String(n).padStart(2, "0"))[campanhaIdx];
  }, 1000);
}
function ligarCampanha() {
  document.querySelectorAll("[data-slide]").forEach((b) => b.addEventListener("click", () => {
    campanhaIdx = Number(b.dataset.slide);
    $("#campanha").innerHTML = renderCampanha(); ligarCampanha();
  }));
  const acao = $("#campanha-acao");
  if (acao) acao.addEventListener("click", () => $("#explorar")?.scrollIntoView({ behavior: "smooth" }));
}

function prefsDaConta() {
  if (!sessao || sessao.demo) return [];
  return ler("contas", {})[sessao.email]?.prefs || [];
}
function renderInicio() {
  const prefs = prefsDaConta();
  const todos = produtos().filter((p) => ofertasDe(p.id).length);
  const paraVoce = [...todos].sort((a, b) =>
    (prefs.includes(b.categoria) - prefs.includes(a.categoria)) || b.avaliacao - a.avaliacao).slice(0, 10);
  const explorar = [...todos].sort((a, b) => hashTexto(b.id) - hashTexto(a.id)).slice(0, 15);
  $("#view-inicio").innerHTML = `
    <div id="campanha">${renderCampanha()}</div>
    <article class="cartao ia-cartao" style="margin-top:20px">
      <span class="selo-ia">IA</span> <strong style="font-size:19px">${t("iaTitulo")}</strong>
      <p class="sub" style="margin:10px 0 0">${t("iaNota")}</p>
      <div class="exemplos">
        <button type="button" data-exemplo="preciso de algo para frizz em cabelo cacheado">“preciso de algo para frizz em cabelo cacheado”</button>
        <button type="button" data-exemplo="montar um escritório com R$ 1.500">“montar um escritório com R$ 1.500”</button>
        <button type="button" data-exemplo="carregador USB-C rápido para hoje">“carregador USB-C rápido para hoje”</button>
      </div>
    </article>
    <div id="resultado-ia">${resultadoIA ? "" : ""}</div>
    <div class="linha espalha"><h2>${t("paraVoce")}</h2><button class="voltar" type="button" id="ver-tudo">${t("verTudo")}</button></div>
    <p class="sub" style="margin:0">${lang === "en" ? "From what you viewed, favorited and watch on Cart Buddy." : "Do que você viu, favoritou e monitora no Cart Buddy."}</p>
    <div class="grade">${paraVoce.map((p) => cartaoProduto(p)).join("")}</div>
    <h2 id="explorar">${t("explorar")}</h2>
    <p class="sub" style="margin:0">${lang === "en" ? "Best sellers in the last 24 hours, from orders recorded on LENV. Demo catalog, no invented sales." : "Mais vendidos nas últimas 24 horas, pelos pedidos registrados na LENV. Catálogo de demonstração, sem venda inventada."}</p>
    <div class="grade">${explorar.map((p) => cartaoProduto(p)).join("")}</div>`;
  ligarCampanha();
  ligarCartoes($("#view-inicio"));
  document.querySelectorAll("[data-exemplo]").forEach((b) => b.addEventListener("click", () => {
    $("#busca").value = b.dataset.exemplo;
    buscarPorNecessidade(b.dataset.exemplo);
  }));
  $("#ver-tudo").addEventListener("click", () => $("#explorar").scrollIntoView({ behavior: "smooth" }));
  if (resultadoIA) renderResultadoIA();
}

/* ================= IA: necessidade e objetivo (catálogo local) ================= */
const SINONIMOS = {
  frizz: ["frizz"], cacheado: ["cacheado"], cabelo: ["cabelo"], escritorio: ["escritorio"],
  home: ["escritorio"], office: ["escritorio"], carregador: ["carregador"], "usb-c": ["usb-c"],
  usbc: ["usb-c"], celular: ["celular"], tenis: ["tenis"], corrida: ["corrida"],
  cafe: ["cafe"], pet: ["pet"], cachorro: ["pet"], gato: ["pet"], bone: ["bone"],
  mochila: ["mochila"], garrafa: ["garrafa"], fone: ["fone"], cadeira: ["cadeira"],
  mesa: ["mesa"], teclado: ["teclado"], mouse: ["mouse"], luminaria: ["luminaria"],
  suporte: ["suporte"], notebook: ["notebook"], protetor: ["protetor"], praia: ["praia"],
  coleira: ["coleira"], racao: ["racao"], hidratacao: ["hidratacao"], roxo: ["roxo"],
};
function interpretar(texto) {
  const limpo = semAcento(texto);
  const orcamentoMatch = limpo.match(/r\$\s*([\d.]+(?:,\d{2})?)/) || limpo.match(/ate\s+([\d.]+)/);
  const orcamento = orcamentoMatch ? Number(orcamentoMatch[1].replace(/\./g, "").replace(",", ".")) : null;
  const urgente = /(hoje|agora|urgente|rapido|rapida)/.test(limpo);
  const objetivo = /(montar|escritorio|home office|kit|conjunto)/.test(limpo) && orcamento;
  const termos = [...new Set(Object.keys(SINONIMOS).filter((k) => limpo.includes(k)).flatMap((k) => SINONIMOS[k]))];
  // requisitos obrigatórios: termos específicos; preferências: o resto reconhecido
  const especificos = ["frizz", "cacheado", "usb-c", "escritorio", "corrida", "roxo"];
  const obrigatorios = termos.filter((x) => especificos.includes(x));
  const preferencias = termos.filter((x) => !obrigatorios.includes(x));
  return { texto, orcamento, urgente, objetivo, termos, obrigatorios, preferencias };
}
function pontuarNecessidade(p, interp) {
  const tags = new Set(p.tags);
  const obrigOk = interp.obrigatorios.filter((x) => tags.has(x)).length;
  const prefOk = interp.preferencias.filter((x) => tags.has(x)).length;
  const direta = interp.obrigatorios.length > 0 && obrigOk === interp.obrigatorios.length;
  return { direta, pontos: obrigOk * 3 + prefOk, obrigOk, prefOk };
}
function ordenarProdutos(lista, criterio) {
  const tempo = (p) => Math.min(...ofertasDe(p.id).map((o) => loja(o.lojaId).preparoMin + tempoApeMin(loja(o.lojaId).distanciaKm)));
  const dist = (p) => Math.min(...ofertasDe(p.id).map((o) => loja(o.lojaId).distanciaKm));
  const ordenadores = {
    rapido: (a, b) => tempo(a) - tempo(b),
    preco: (a, b) => menorPreco(a.id) - menorPreco(b.id),
    custo: (a, b) => (menorPreco(a.id) / a.avaliacao) - (menorPreco(b.id) / b.avaliacao),
    perto: (a, b) => dist(a) - dist(b),
    recomendado: (a, b) => (b._pontos - a._pontos) || (b.menorMarca - a.menorMarca) || (b.avaliacao - a.avaliacao),
  };
  return [...lista].sort(ordenadores[criterio] || ordenadores.recomendado);
}
function buscarPorNecessidade(texto) {
  const interp = interpretar(texto);
  registrarClique("busca-ia");
  if (interp.objetivo) {
    // compra por objetivo: monta conjunto dentro do orçamento, entrega incluída
    const candidatos = produtos()
      .filter((p) => p.tags.includes("escritorio") && ofertasDe(p.id).length)
      .sort((a, b) => menorPreco(a.id) - menorPreco(b.id));
    const escolhidos = [];
    let soma = 0;
    for (const p of candidatos) {
      const preco = menorPreco(p.id);
      if (soma + preco <= interp.orcamento * 0.94) { escolhidos.push(p); soma += preco; }
    }
    const entrega = escolhidos.length ? Math.max(...escolhidos.map((p) => Math.min(...ofertasDe(p.id).map((o) => loja(o.lojaId).entregaTaxa)))) : 0;
    resultadoIA = { tipo: "objetivo", interp, escolhidos, soma, entrega, total: soma + entrega };
  } else {
    const avaliados = produtos()
      .filter((p) => ofertasDe(p.id).length)
      .map((p) => ({ ...p, ...pontuarNecessidade(p, interp), _pontos: pontuarNecessidade(p, interp).pontos }))
      .filter((p) => p._pontos > 0 && (!interp.orcamento || menorPreco(p.id) <= interp.orcamento));
    resultadoIA = { tipo: "necessidade", interp, avaliados };
  }
  mostrar("inicio");
  renderInicio();
  $("#resultado-ia")?.scrollIntoView({ behavior: "smooth" });
}
function renderResultadoIA() {
  const el = $("#resultado-ia");
  if (!el || !resultadoIA) return;
  const { interp } = resultadoIA;
  const contexto = `
    <div class="contexto-ia">
      <label class="form" style="gap:6px"><strong>${lang === "en" ? "Urgency" : "Urgência"}</strong>
        <select id="ctx-urgencia">
          <option value="normal" ${!interp.urgente ? "selected" : ""}>${lang === "en" ? "No rush" : "Sem pressa"}</option>
          <option value="hoje" ${interp.urgente ? "selected" : ""}>${lang === "en" ? "For today" : "Para hoje"}</option>
        </select></label>
      <label class="form" style="gap:6px"><strong>${lang === "en" ? "Budget (R$)" : "Orçamento (R$)"}</strong>
        <input id="ctx-orcamento" type="number" min="0" step="10" value="${interp.orcamento ?? ""}" placeholder="—" /></label>
      <label class="form" style="gap:6px"><strong>${lang === "en" ? "Deadline" : "Prazo"}</strong>
        <select id="ctx-prazo">
          <option>${lang === "en" ? "Pickup today" : "Retirar hoje"}</option>
          <option>${lang === "en" ? "This week" : "Esta semana"}</option>
          <option>${lang === "en" ? "Planned purchase" : "Compra planejada"}</option>
        </select></label>
    </div>`;
  const ordenacoesHtml = `
    <div class="ordenacoes" role="group" aria-label="Ordenar">
      ${[["rapido", t("maisRapido")], ["preco", t("menorPrecoOrd")], ["custo", t("custoBeneficio")], ["perto", t("proximidade")], ["recomendado", t("recomendado")]]
        .map(([valor, rotulo]) => `<button type="button" data-ordenar="${valor}" class="${ordenacao === valor ? "ativa" : ""}">${rotulo}</button>`).join("")}
    </div>`;

  if (resultadoIA.tipo === "objetivo") {
    const { escolhidos, soma, entrega, total } = resultadoIA;
    el.innerHTML = `
    <article class="cartao ia-cartao">
      <span class="selo-ia">IA</span> <strong>${lang === "en" ? "Goal purchase" : "Compra por objetivo"}: “${esc(interp.texto)}”</strong>
      ${contexto}
      ${escolhidos.length ? `
        ${escolhidos.map((p) => `<div class="total-linha"><span>${esc(p.titulo)} <span class="sub">(${esc(p.variante)})</span></span><strong>${dinheiro(menorPreco(p.id))}</strong></div>`).join("")}
        <div class="total-linha"><span>${t("subtotal")}</span><span>${dinheiro(soma)}</span></div>
        <div class="total-linha"><span>${t("entrega")} (maior taxa do conjunto)</span><span>${dinheiro(entrega)}</span></div>
        <div class="total-linha final"><span>${t("custoTotal")}</span><span>${dinheiro(total)}</span></div>
        <p class="sub">${total <= interp.orcamento
          ? (lang === "en" ? `Within your ${dinheiro(interp.orcamento)} budget, delivery included. Nothing was bought — review and add what you want.` : `Dentro do seu orçamento de ${dinheiro(interp.orcamento)}, entrega incluída. Nada foi comprado — revise e adicione o que quiser.`)
          : (lang === "en" ? "Over budget with delivery — remove an item or raise the budget." : "Acima do orçamento com a entrega — remova um item ou aumente o orçamento.")}</p>
        <div class="linha">
          <button class="primario" type="button" id="objetivo-carrinho">${lang === "en" ? "Add set to cart" : "Adicionar conjunto ao carrinho"}</button>
          <button class="secundario" type="button" id="ia-limpar">${lang === "en" ? "Clear" : "Limpar"}</button>
        </div>`
      : `<p class="sub">${lang === "en" ? "No set fits that budget in the local catalog." : "Nenhum conjunto cabe nesse orçamento no catálogo local."}</p>`}
    </article>`;
    const btn = $("#objetivo-carrinho");
    if (btn) btn.addEventListener("click", () => {
      escolhidos.forEach((p) => {
        const melhor = [...ofertasDe(p.id)].sort((a, b) => a.preco - b.preco)[0];
        adicionarAoCarrinho(p.id, melhor.lojaId, false);
      });
      toast(lang === "en" ? "Set added to cart." : "Conjunto adicionado ao carrinho.");
      mostrar("carrinho"); renderCarrinho();
    });
  } else {
    const ordenados = ordenarProdutos(resultadoIA.avaliados, ordenacao);
    el.innerHTML = `
    <article class="cartao ia-cartao">
      <span class="selo-ia">IA</span> <strong>“${esc(interp.texto)}”</strong>
      <p style="margin:12px 0 2px"><strong>${t("obrigatorios")}:</strong>
        ${interp.obrigatorios.length ? interp.obrigatorios.map((x) => `<span class="etiqueta obrigatorio">${esc(x)}</span>`).join("") : `<span class="sub">${lang === "en" ? "none detected" : "nenhum detectado"}</span>`}</p>
      <p style="margin:2px 0"><strong>${t("preferencias")}:</strong>
        ${interp.preferencias.length ? interp.preferencias.map((x) => `<span class="etiqueta">${esc(x)}</span>`).join("") : `<span class="sub">—</span>`}</p>
      ${contexto}${ordenacoesHtml}
      ${ordenados.length
        ? `<div class="grade">${ordenados.map((p) => cartaoProduto(p, `<span class="etiqueta ${p.direta ? "obrigatorio" : ""}">${p.direta ? t("solucaoDireta") : t("alternativa")}</span>`)).join("")}</div>`
        : `<p class="sub">${lang === "en" ? "Nothing in the local catalog matches — no invented result." : "Nada no catálogo local corresponde — nenhum resultado inventado."}</p>`}
      <p class="sub" style="margin-top:14px">${lang === "en"
        ? "Direct solution only when every must-have is evidenced in the product data; otherwise it is labeled an approximate alternative, with the difference visible in the variant."
        : "Solução direta só quando todo requisito obrigatório tem evidência nos dados do produto; senão, é alternativa aproximada, com a diferença visível na variante."}</p>
      <button class="secundario" type="button" id="ia-limpar">${lang === "en" ? "Clear" : "Limpar"}</button>
    </article>`;
    ligarCartoes(el);
  }
  const limpar = $("#ia-limpar");
  if (limpar) limpar.addEventListener("click", () => { resultadoIA = null; renderInicio(); });
  document.querySelectorAll("[data-ordenar]").forEach((b) => b.addEventListener("click", () => {
    ordenacao = b.dataset.ordenar; renderResultadoIA();
  }));
  const urgencia = $("#ctx-urgencia");
  if (urgencia) urgencia.addEventListener("change", () => {
    if (urgencia.value === "hoje") ordenacao = "rapido";
    renderResultadoIA();
  });
  const orc = $("#ctx-orcamento");
  if (orc) orc.addEventListener("change", () => {
    const valor = Number(orc.value);
    if (valor > 0) buscarPorNecessidade(`${interp.texto.replace(/r\$\s*[\d.,]+/i, "")} até R$ ${valor}`);
  });
}

/* ================= produto: lojas só aqui, semelhantes abaixo ================= */
function semelhanca(a, b) {
  let pontos = 0; const motivos = [];
  if (a.categoria === b.categoria) { pontos += 35; motivos.push(lang === "en" ? "same category" : "mesma categoria"); }
  const tagsComuns = b.tags.filter((x) => a.tags.includes(x));
  pontos += Math.min(45, tagsComuns.length * 15);
  if (tagsComuns.length) motivos.push((lang === "en" ? "in common: " : "em comum: ") + tagsComuns.join(", "));
  if (b.menorMarca) { pontos += 10; motivos.push(lang === "en" ? "smaller brand, boosted visibility" : "marca menor, visibilidade reforçada"); }
  return { pontos: Math.min(98, pontos), motivos };
}
let produtoAberto = null;
let dispRevalidadaEm = null;
function abrirProduto(id) {
  produtoAberto = id;
  dispRevalidadaEm = null;
  renderProduto();
  mostrar("produto");
}
function renderProduto() {
  const p = produto(produtoAberto);
  if (!p) return;
  const ofertas = [...ofertasDe(p.id)].sort((a, b) => loja(a.lojaId).distanciaKm - loja(b.lojaId).distanciaKm);
  const primeiras = ofertas.slice(0, 3);
  const demais = ofertas.slice(3);
  const maisBarata = [...ofertas].sort((a, b) => a.preco + loja(a.lojaId).entregaTaxa - (b.preco + loja(b.lojaId).entregaTaxa))[0];
  const maisRapida = [...ofertas].sort((a, b) =>
    (loja(a.lojaId).preparoMin + tempoApeMin(loja(a.lojaId).distanciaKm)) -
    (loja(b.lojaId).preparoMin + tempoApeMin(loja(b.lojaId).distanciaKm)))[0];
  const recomendados = produtos()
    .filter((o) => o.id !== p.id && ofertasDe(o.id).length)
    .map((o) => ({ o, ...semelhanca(p, o) }))
    .filter((r) => r.pontos >= 35)
    .sort((a, b) => b.pontos - a.pontos)
    .slice(0, 5);
  const favs = ler("favoritos", []);

  const linhaLoja = (o) => {
    const l = loja(o.lojaId);
    const totalEntrega = o.preco + l.entregaTaxa;
    const minutosAtras = Math.max(1, Math.round((Date.now() - o.atualizadoEm) / 60000));
    return `
    <div class="loja">
      <div class="dados">
        <strong>${esc(l.nome)}</strong>
        <div class="meta">★ ${String(l.avaliacao).replace(".", ",")} · ${String(l.distanciaKm).replace(".", ",")} km · ≈${tempoApeMin(l.distanciaKm)} min a pé · ${o.estoque} em estoque</div>
        <div class="meta"><span class="disponibilidade">${esc(o.disp.estado)}</span>
          ${lang === "en" ? "source" : "origem"}: ${esc(o.disp.origem)} · ${t("atualizado")} ${dispRevalidadaEm ? (lang === "en" ? "just now (revalidated)" : "agora (revalidado)") : `há ${minutosAtras} min`}
          ${o.disp.validadeMin ? `· ${lang === "en" ? "valid" : "válido por"} ${o.disp.validadeMin} min` : ""}</div>
        <div class="meta">${t("custoTotal")}: <strong>${dinheiro(totalEntrega)}</strong> (${dinheiro(o.preco)} + ${dinheiro(l.entregaTaxa)} ${t("entrega")} · ${l.entregaMin} min) · ${t("retirada")} ${dinheiro(o.preco)} · ${lang === "en" ? "ready in" : "pronto em"} ~${l.preparoMin} min</div>
      </div>
      <div class="preco">${dinheiro(o.preco)}</div>
      <div class="linha">
        <button class="primario" type="button" data-reservar="${o.produtoId}|${o.lojaId}">${t("reservar")}</button>
        <button class="secundario" type="button" data-add="${o.produtoId}|${o.lojaId}">${t("addCarrinho")}</button>
      </div>
    </div>`;
  };

  $("#view-produto").innerHTML = `
    <button class="voltar" type="button" id="produto-voltar">${t("voltar")}</button>
    <div class="detalhe">
      <div class="detalhe-foto" style="${fotoEstilo(p)}">
        ${iniciais(p)}
        <button type="button" class="fav ${favs.includes(p.id) ? "ativo" : ""}" data-fav="${p.id}" aria-label="${t("favoritos")}">${ICONES.coracao}</button>
      </div>
      <div>
        <p class="meta" style="margin:0">${esc(p.marca)} · ${esc(p.categoria)}${p.menorMarca ? ` · <span class="semelhanca">${lang === "en" ? "Rising brand" : "Marca em ascensão"}</span>` : ""}</p>
        <h2 style="margin-top:6px">${esc(p.titulo)}</h2>
        <p><span class="etiqueta obrigatorio">${esc(p.variante)}</span></p>
        <p class="sub">${esc(p.specs)}. ${lang === "en"
          ? "Exact variant first: stores, stock and prices only appear here, inside the product."
          : "Variante específica primeiro: lojas, estoque e preços só aparecem aqui, dentro do produto."}</p>
        <p class="preco" style="font-size:26px;font-weight:900;color:var(--preco);margin:8px 0">
          <small style="font-size:14px;color:var(--suave)">${t("aPartirDe")}</small> ${dinheiro(menorPreco(p.id))}
          <span class="meta">· ${t("lojasTem")(ofertas.length)}</span></p>
        <div class="linha">
          <button class="secundario" type="button" id="monitorar-produto">${t("monitorar")}</button>
          <button class="secundario" type="button" id="revalidar">${t("revalidar")}</button>
        </div>
        <article class="cartao" style="margin-top:18px">
          <strong>${lang === "en" ? "Explained comparison" : "Comparação explicada"}</strong>
          <p class="sub" style="margin:8px 0 0">${lang === "en"
            ? `Fastest: <strong>${esc(loja(maisRapida.lojaId).nome)}</strong> (ready in ~${loja(maisRapida.lojaId).preparoMin} min, ${String(loja(maisRapida.lojaId).distanciaKm).replace(".", ",")} km). Lowest total with delivery: <strong>${esc(loja(maisBarata.lojaId).nome)}</strong> at ${dinheiro(maisBarata.preco + loja(maisBarata.lojaId).entregaTaxa)}. Availability is revalidated before confirming — no false promise of stock or time.`
            : `Mais rápido: <strong>${esc(loja(maisRapida.lojaId).nome)}</strong> (pronto em ~${loja(maisRapida.lojaId).preparoMin} min, a ${String(loja(maisRapida.lojaId).distanciaKm).replace(".", ",")} km). Menor custo total com entrega: <strong>${esc(loja(maisBarata.lojaId).nome)}</strong>, ${dinheiro(maisBarata.preco + loja(maisBarata.lojaId).entregaTaxa)}. A disponibilidade é revalidada antes de confirmar — sem promessa falsa de estoque ou prazo.`}</p>
        </article>
      </div>
    </div>
    <h3>${t("disponibilidade")}</h3>
    <div class="lojas-lista">${primeiras.map(linhaLoja).join("")}</div>
    ${demais.length ? `<p class="sub">${lang === "en" ? "More stores (scroll):" : "Demais lojas (role):"}</p>
      <div class="lojas-rolagem">${demais.map(linhaLoja).join("")}</div>` : ""}
    ${recomendados.length ? `<h3>${t("semelhantes")}</h3>
      <div class="grade">${recomendados.map(({ o, pontos, motivos }) =>
        cartaoProduto(o, `<span class="semelhanca">${pontos}% ${lang === "en" ? "similar" : "semelhante"}</span><span class="evidencia">${esc(motivos.join(" · "))}</span>`)).join("")}</div>` : ""}`;

  $("#produto-voltar").addEventListener("click", () => { mostrar("inicio"); renderInicio(); });
  $("#revalidar").addEventListener("click", () => {
    dispRevalidadaEm = Date.now();
    toast(lang === "en" ? "Availability revalidated just now." : "Disponibilidade revalidada agora.");
    renderProduto();
  });
  $("#monitorar-produto").addEventListener("click", () => {
    mostrar("cartbuddy"); renderCartBuddy(p.id);
  });
  document.querySelectorAll("[data-reservar]").forEach((b) => b.addEventListener("click", () => {
    const [produtoId, lojaId] = b.dataset.reservar.split("|");
    adicionarAoCarrinho(produtoId, lojaId, false);
    abrirCheckout();
  }));
  document.querySelectorAll("[data-add]").forEach((b) => b.addEventListener("click", () => {
    const [produtoId, lojaId] = b.dataset.add.split("|");
    adicionarAoCarrinho(produtoId, lojaId, true);
  }));
  ligarCartoes($("#view-produto"));
}

/* ================= carrinho multi-vendedor ================= */
function adicionarAoCarrinho(produtoId, lojaId, avisar) {
  const carrinho = ler("carrinho", []);
  const existente = carrinho.find((i) => i.produtoId === produtoId && i.lojaId === lojaId);
  if (existente) existente.qtd += 1;
  else carrinho.push({ produtoId, lojaId, qtd: 1 });
  salvar("carrinho", carrinho);
  renderHotbar();
  if (avisar) toast(lang === "en" ? "Added to cart." : "Adicionado ao carrinho.");
}
function precoOferta(produtoId, lojaId) {
  return ofertasDe(produtoId).find((o) => o.lojaId === lojaId)?.preco ?? menorPreco(produtoId);
}
let cupomAplicado = ler("cupom", "");
function totaisCarrinho() {
  const carrinho = ler("carrinho", []);
  const subtotal = carrinho.reduce((s, i) => s + precoOferta(i.produtoId, i.lojaId) * i.qtd, 0);
  const desconto = cupomAplicado === "BEMVINDO10" && subtotal >= 50 ? Math.min(30, subtotal * 0.10) : 0;
  return { carrinho, subtotal, desconto, total: subtotal - desconto };
}
function renderCarrinho() {
  const { carrinho, subtotal, desconto, total } = totaisCarrinho();
  const porLoja = {};
  carrinho.forEach((i) => { (porLoja[i.lojaId] ||= []).push(i); });
  $("#view-carrinho").innerHTML = `
    <h2>${t("carrinho")}</h2>
    ${!carrinho.length ? `<p class="vazio">${t("carrinhoVazio")}</p>` : `
    ${Object.entries(porLoja).map(([lojaId, itens]) => `
      <article class="cartao">
        <strong>${esc(loja(lojaId).nome)}</strong>
        <p class="meta">${String(loja(lojaId).distanciaKm).replace(".", ",")} km · ${t("retirada")} com código ou ${t("entrega")} ${dinheiro(loja(lojaId).entregaTaxa)}</p>
        ${itens.map((i) => { const p = produto(i.produtoId); return `
        <div class="item-carrinho" style="margin-top:14px">
          <div class="mini-foto" style="${fotoEstilo(p)}">${iniciais(p)}</div>
          <div style="flex:1;min-width:180px"><strong>${esc(p.titulo)}</strong>
            <div class="meta">${esc(p.variante)} · ${dinheiro(precoOferta(i.produtoId, i.lojaId))}</div></div>
          <span class="qtd">
            <button type="button" data-qtd="${i.produtoId}|${i.lojaId}|-1" aria-label="−">−</button>
            <strong>${i.qtd}</strong>
            <button type="button" data-qtd="${i.produtoId}|${i.lojaId}|1" aria-label="+">+</button>
          </span>
          <strong>${dinheiro(precoOferta(i.produtoId, i.lojaId) * i.qtd)}</strong>
        </div>`; }).join("")}
      </article>`).join("")}
    <article class="cartao">
      <form class="linha" id="form-cupom">
        <label style="flex:1;min-width:200px"><strong>${t("cupom")}</strong>
          <input id="cupom" value="${esc(cupomAplicado)}" placeholder="BEMVINDO10" style="display:block;width:100%;margin-top:6px;padding:13px 16px;border:1.5px solid var(--borda);border-radius:16px;font-size:16px;background:var(--cartao);color:var(--texto)" /></label>
        <button class="secundario" type="submit">${t("aplicar")}</button>
      </form>
      <p class="sub">${lang === "en" ? "BEMVINDO10: 10% off, up to R$ 30, minimum R$ 50 (demo coupon)." : "BEMVINDO10: 10% de desconto, até R$ 30, mínimo de R$ 50 (cupom de demonstração)."}</p>
      <div class="total-linha"><span>${t("subtotal")}</span><span>${dinheiro(subtotal)}</span></div>
      ${desconto ? `<div class="total-linha"><span>${t("desconto")}</span><span>− ${dinheiro(desconto)}</span></div>` : ""}
      <div class="total-linha final"><span>${t("total")}</span><span>${dinheiro(total)}</span></div>
      <button class="primario largo" type="button" id="finalizar" style="margin-top:14px">${t("finalizar")}</button>
    </article>`}`;
  document.querySelectorAll("[data-qtd]").forEach((b) => b.addEventListener("click", () => {
    const [produtoId, lojaId, delta] = b.dataset.qtd.split("|");
    let lista = ler("carrinho", []);
    const item = lista.find((i) => i.produtoId === produtoId && i.lojaId === lojaId);
    if (item) item.qtd += Number(delta);
    lista = lista.filter((i) => i.qtd > 0);
    salvar("carrinho", lista); renderCarrinho(); renderHotbar();
  }));
  const formCupom = $("#form-cupom");
  if (formCupom) formCupom.addEventListener("submit", (e) => {
    e.preventDefault();
    cupomAplicado = $("#cupom").value.trim().toUpperCase();
    salvar("cupom", cupomAplicado);
    toast(cupomAplicado === "BEMVINDO10"
      ? (lang === "en" ? "Coupon applied (if subtotal ≥ R$ 50)." : "Cupom aplicado (se o subtotal for ≥ R$ 50).")
      : (lang === "en" ? "Coupon not recognized." : "Cupom não reconhecido."));
    renderCarrinho();
  });
  const finalizar = $("#finalizar");
  if (finalizar) finalizar.addEventListener("click", abrirCheckout);
}

/* ================= checkout: reserva 10 min + pagamentos ================= */
function abrirCheckout() {
  const { carrinho, subtotal, desconto, total } = totaisCarrinho();
  if (!carrinho.length) { toast(t("carrinhoVazio")); return; }
  pedidoAtual = {
    id: "ped-" + Date.now(),
    itens: carrinho, subtotal, desconto, total,
    memo: "LENV-" + Math.random().toString(36).slice(2, 7).toUpperCase(),
    codigo: Math.random().toString(36).slice(2, 8).toUpperCase(),
    status: "reservado", criadoEm: Date.now(), expiraEm: Date.now() + 10 * 60 * 1000,
    // tempo economizado: peregrinação estimada (25 min/loja visitada) menos o tempo na LENV
    tempoEconomizadoMin: Math.max(10, new Set(carrinho.map((i) => i.lojaId)).size * 25 + carrinho.length * 8 - 3),
  };
  metodoAtual = "stellar";
  renderCheckout();
  mostrar("checkout");
  clearInterval(reservaTimer);
  reservaTimer = setInterval(() => {
    const el = $("#reserva-restante");
    if (!el || viewAtual !== "checkout") { clearInterval(reservaTimer); return; }
    const restante = Math.max(0, pedidoAtual.expiraEm - Date.now());
    const mm = String(Math.floor(restante / 60000)).padStart(2, "0");
    const ss = String(Math.floor((restante % 60000) / 1000)).padStart(2, "0");
    el.textContent = `${mm}:${ss}`;
    if (restante === 0) clearInterval(reservaTimer);
  }, 1000);
}
function renderCheckout() {
  const porLoja = {};
  pedidoAtual.itens.forEach((i) => { (porLoja[i.lojaId] ||= []).push(i); });
  $("#view-checkout").innerHTML = `
    <button class="voltar" type="button" id="checkout-voltar">${t("voltar")}</button>
    <h2>${t("reservaPor")} <span class="reserva-anel" id="reserva-restante">10:00</span></h2>
    <p class="sub">${lang === "en"
      ? "Stock held while you pay. Availability was revalidated before this reservation."
      : "Estoque segurado enquanto você paga. A disponibilidade foi revalidada antes desta reserva."}</p>
    ${Object.entries(porLoja).map(([lojaId, itens]) => `
      <article class="cartao"><strong>${esc(loja(lojaId).nome)}</strong>
        ${itens.map((i) => `<div class="total-linha"><span>${i.qtd} × ${esc(produto(i.produtoId).titulo)} <span class="sub">(${esc(produto(i.produtoId).variante)})</span></span><span>${dinheiro(precoOferta(i.produtoId, i.lojaId) * i.qtd)}</span></div>`).join("")}
      </article>`).join("")}
    <article class="cartao">
      <div class="total-linha"><span>${t("subtotal")}</span><span>${dinheiro(pedidoAtual.subtotal)}</span></div>
      ${pedidoAtual.desconto ? `<div class="total-linha"><span>${t("desconto")} BEMVINDO10</span><span>− ${dinheiro(pedidoAtual.desconto)}</span></div>` : ""}
      <div class="total-linha final"><span>${t("total")}</span><span>${dinheiro(pedidoAtual.total)}</span></div>
      <p class="sub">${t("tempoEconomizado")}: <strong>${pedidoAtual.tempoEconomizadoMin} min</strong>
        <span>(${lang === "en" ? "declared formula: 25 min per store you would have visited + 8 min per item − 3 min on LENV" : "fórmula declarada: 25 min por loja que você visitaria + 8 min por item − 3 min na LENV"})</span></p>
      <div class="metodos" role="radiogroup" aria-label="Pagamento">
        ${[["stellar", "Stellar Testnet — 1 XLM de teste", lang === "en" ? "Verifiable on Horizon. No real value. Code only after confirmation." : "Verificável no Horizon. Sem valor real. Código só após a confirmação."],
           ["pix", "Pix (demonstração)", lang === "en" ? "No real charge in this version." : "Sem cobrança real nesta versão."],
           ["cartao", lang === "en" ? "Card (demo)" : "Cartão (demonstração)", lang === "en" ? "No real charge; only brand and last 4 digits would be kept." : "Sem cobrança real; guardaríamos só bandeira e últimos 4 dígitos."]]
          .map(([valor, titulo, nota]) => `
          <label class="metodo ${metodoAtual === valor ? "selecionado" : ""}">
            <input type="radio" name="metodo" value="${valor}" ${metodoAtual === valor ? "checked" : ""} />
            <span><strong>${titulo}</strong><small>${nota}</small></span>
          </label>`).join("")}
      </div>
      <div id="metodo-detalhe"></div>
    </article>`;
  $("#checkout-voltar").addEventListener("click", () => { mostrar("carrinho"); renderCarrinho(); });
  document.querySelectorAll("input[name=metodo]").forEach((r) =>
    r.addEventListener("change", () => { metodoAtual = r.value; renderCheckout(); }));
  renderMetodo();
}
function renderMetodo() {
  const el = $("#metodo-detalhe");
  if (metodoAtual !== "stellar") {
    el.innerHTML = `<button class="primario largo" type="button" id="pagar-demo">${lang === "en" ? "Confirm demo payment" : "Confirmar pagamento de demonstração"}</button>`;
    $("#pagar-demo").addEventListener("click", () => concluirPedido(metodoAtual + "-demo"));
    return;
  }
  el.innerHTML = `
    <p class="sub">${lang === "en"
      ? "Pay <strong>1 XLM</strong> on <strong>testnet</strong> to the store address, with the order memo:"
      : "Pague <strong>1 XLM</strong> na <strong>testnet</strong> para o endereço da loja, com o memo do pedido:"}</p>
    <p style="margin-bottom:6px"><strong>${lang === "en" ? "Store address" : "Endereço da loja"}</strong></p>
    <div class="mono">${esc(config.stellarAddress || "carregando…")}</div>
    <p style="margin-bottom:6px"><strong>Memo</strong></p>
    <div class="mono">${esc(pedidoAtual.memo)}</div>
    <p class="sub">${lang === "en"
      ? 'No test XLM? Fund your account at <a href="https://friendbot.stellar.org" target="_blank" rel="noreferrer">friendbot.stellar.org</a>. Never share your secret key.'
      : 'Sem XLM de teste? Financie sua conta em <a href="https://friendbot.stellar.org" target="_blank" rel="noreferrer">friendbot.stellar.org</a>. Nunca informe sua chave secreta.'}</p>
    <button class="primario largo" type="button" id="verificar">${lang === "en" ? "I paid — verify on Horizon" : "Já paguei — verificar no Horizon"}</button>
    <p class="sub" id="verificacao-status" role="status"></p>`;
  $("#verificar").addEventListener("click", verificarStellar);
}
async function verificarStellar() {
  const btn = $("#verificar");
  const status = $("#verificacao-status");
  btn.disabled = true;
  status.textContent = lang === "en" ? "Checking Horizon testnet…" : "Consultando o Horizon testnet…";
  try {
    const res = await fetch("/api/verify-stellar", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ memo: pedidoAtual.memo, amount: "1" }),
    }).then((r) => r.json());
    if (res.paid) concluirPedido(res.hash);
    else {
      status.textContent = lang === "en"
        ? "Payment not found yet. Check address, amount (1 XLM) and memo, then try again in a few seconds. No code without confirmation."
        : "Pagamento ainda não encontrado. Confira endereço, valor (1 XLM) e memo, e tente de novo em alguns segundos. Sem confirmação, sem código.";
      btn.disabled = false;
    }
  } catch {
    status.textContent = lang === "en" ? "Could not reach Horizon right now. Try again." : "Não consegui consultar o Horizon agora. Tente de novo.";
    btn.disabled = false;
  }
}
function concluirPedido(prova) {
  pedidoAtual.status = "pago";
  pedidoAtual.prova = prova;
  pedidoAtual.pagoEm = Date.now();
  const pedidos = ler("pedidos", []);
  pedidos.unshift(pedidoAtual);
  salvar("pedidos", pedidos);
  salvar("carrinho", []);
  cupomAplicado = ""; salvar("cupom", "");
  clearInterval(reservaTimer);
  renderHotbar();
  mostrar("pedidos"); renderPedidos();
  toast(lang === "en" ? "Payment confirmed! Single-use code released." : "Pagamento confirmado! Código de uso único liberado.");
}

/* ================= pedidos ================= */
function renderPedidos() {
  const pedidos = ler("pedidos", []);
  $("#view-pedidos").innerHTML = `
    <h2>${t("pedidos")}</h2>
    ${!pedidos.length ? `<p class="vazio">${lang === "en" ? "No orders yet. Reserve a product to start." : "Nenhum pedido ainda. Reserve um produto para começar."}</p>` : ""}
    ${pedidos.map((ped) => `
    <article class="cartao">
      <div class="linha espalha">
        <span class="selo-status">${ped.status === "pago" ? (lang === "en" ? "Paid" : "Pago") : ped.status}</span>
        <span class="sub">${new Date(ped.criadoEm).toLocaleString(lang === "en" ? "en-US" : "pt-BR")}</span>
      </div>
      ${ped.itens.map((i) => `<div class="total-linha"><span>${i.qtd} × ${esc(produto(i.produtoId)?.titulo || i.produtoId)} <span class="sub">· ${esc(loja(i.lojaId).nome)}</span></span><span>${dinheiro(precoOferta(i.produtoId, i.lojaId) * i.qtd)}</span></div>`).join("")}
      <div class="total-linha final"><span>${t("total")}</span><span>${dinheiro(ped.total)}</span></div>
      <p class="sub">${t("tempoEconomizado")}: <strong>${ped.tempoEconomizadoMin} min</strong></p>
      ${ped.status === "pago" ? `
        <p style="margin:10px 0 2px"><strong>${t("codigoUsoUnico")}</strong></p>
        <div class="codigo">${esc(ped.codigo)}</div>
        <p class="sub">${lang === "en" ? "Show it at the store. It works once." : "Apresente na loja. Funciona uma única vez."}
        ${ped.prova && !String(ped.prova).endsWith("-demo") ? `<br />${lang === "en" ? "Transaction" : "Transação"}: <a href="https://stellar.expert/explorer/testnet/tx/${esc(ped.prova)}" target="_blank" rel="noreferrer">${esc(String(ped.prova).slice(0, 16))}…</a>` : ""}</p>` : ""}
      <ol class="linha-tempo">
        <li class="feito">${lang === "en" ? "Reserved (10 min hold)" : "Reservado (retenção de 10 min)"}</li>
        <li class="${ped.status === "pago" ? "feito" : ""}">${lang === "en" ? "Payment confirmed" : "Pagamento confirmado"}</li>
        <li>${lang === "en" ? "Store preparing" : "Loja preparando"}</li>
        <li>${lang === "en" ? "Pickup with code / out for delivery" : "Retirada com código / saiu para entrega"}</li>
        <li>${lang === "en" ? "Delivered — rate your purchase" : "Entregue — avalie sua compra"}</li>
      </ol>
    </article>`).join("")}`;
}

/* ================= Cart Buddy ================= */
function renderCartBuddy(produtoPreSelecionado) {
  const intencoes = ler("intencoes", []);
  $("#view-cartbuddy").innerHTML = `
    <h2>Cart Buddy</h2>
    <p class="sub">${lang === "en"
      ? "1. Pick the product · 2. Set your ceiling · 3. We alert you on your turn. Fair queue, demo budget, no custody: automatic only inside the ceiling you authorized."
      : "1. Escolha o produto · 2. Defina seu teto · 3. Avisamos na sua vez. Fila justa, orçamento de demonstração, sem custódia: automático só dentro do teto que você autorizou."}</p>
    <form class="cartao form" id="form-intencao" style="max-width:560px">
      <label>${lang === "en" ? "Product" : "Produto"}
        <select id="intencao-produto" required>
          ${produtos().map((p) => `<option value="${p.id}" ${p.id === produtoPreSelecionado ? "selected" : ""}>${esc(p.titulo)} — ${esc(p.variante)}</option>`).join("")}
        </select></label>
      <label>${lang === "en" ? "Your ceiling (R$)" : "Seu teto (R$)"}
        <input id="intencao-teto" type="number" min="1" step="0.01" required /></label>
      <label>${lang === "en" ? "Mode" : "Modo"}
        <select id="intencao-modo">
          <option value="manual">${lang === "en" ? "Manual — I confirm within 10 min" : "Manual — confirmo em até 10 min"}</option>
          <option value="automatico">${lang === "en" ? "Automatic — reserve inside my ceiling" : "Automático — reserva dentro do meu teto"}</option>
        </select></label>
      <label>${lang === "en" ? "Demo budget reserved (R$)" : "Orçamento demo reservado (R$)"}
        <input id="intencao-orcamento" type="number" min="0" step="0.01" value="0" /></label>
      <button class="primario" type="submit">${lang === "en" ? "Watch with Cart Buddy" : "Monitorar com Cart Buddy"}</button>
    </form>
    <div id="intencoes">
    ${intencoes.map((i, idx) => {
      const p = produto(i.produtoId);
      if (!p) return "";
      const hoje = menorPreco(i.produtoId);
      const dentro = hoje <= i.teto;
      const posicao = 1 + (hashTexto(i.produtoId + i.criadaEm) % 4);
      return `
      <article class="cartao">
        <div class="linha espalha"><strong>${esc(p.titulo)}</strong>
          <span class="selo-status">${dentro ? (lang === "en" ? "Inside your ceiling" : "Dentro do seu teto") : (lang === "en" ? "Watching" : "Monitorando")}</span></div>
        <p class="sub">${lang === "en" ? "Ceiling" : "Teto"} ${dinheiro(i.teto)} · ${lang === "en" ? "today" : "hoje"} <strong>${dinheiro(hoje)}</strong> ·
          ${lang === "en" ? "lowest ever seen" : "preço mais baixo já visto"} <strong>${dinheiro(p.histMin)}</strong> ·
          ${lang === "en" ? "queue position" : "posição na fila"} <strong>${posicao}º</strong> ·
          ${i.modo === "automatico" ? (lang === "en" ? "automatic inside ceiling" : "automático dentro do teto") : (lang === "en" ? "manual, 10 min window" : "manual, janela de 10 min")} ·
          ${lang === "en" ? "demo budget" : "orçamento demo"} ${dinheiro(i.orcamento || 0)} (${lang === "en" ? "no custody" : "sem custódia"})</p>
        <div class="linha">
          ${dentro ? `<button class="primario" type="button" data-intencao-comprar="${i.produtoId}">${lang === "en" ? "Reserve now" : "Reservar agora"}</button>` : ""}
          <button class="secundario" type="button" data-intencao-remover="${idx}">${lang === "en" ? "Stop watching" : "Parar de monitorar"}</button>
        </div>
      </article>`;
    }).join("")}
    </div>`;
  const select = $("#intencao-produto");
  const teto = $("#intencao-teto");
  const preencherTeto = () => { teto.value = menorPreco(select.value).toFixed(2); };
  select.addEventListener("change", preencherTeto);
  preencherTeto();
  $("#form-intencao").addEventListener("submit", (e) => {
    e.preventDefault();
    const lista = ler("intencoes", []);
    lista.unshift({
      produtoId: select.value, teto: Number(teto.value),
      modo: $("#intencao-modo").value, orcamento: Number($("#intencao-orcamento").value || 0),
      criadaEm: Date.now(),
    });
    salvar("intencoes", lista);
    renderCartBuddy(); renderHotbar();
    toast(lang === "en" ? "Cart Buddy is watching for you." : "Cart Buddy monitorando para você.");
  });
  document.querySelectorAll("[data-intencao-remover]").forEach((b) => b.addEventListener("click", () => {
    const lista = ler("intencoes", []);
    lista.splice(Number(b.dataset.intencaoRemover), 1);
    salvar("intencoes", lista); renderCartBuddy(); renderHotbar();
  }));
  document.querySelectorAll("[data-intencao-comprar]").forEach((b) =>
    b.addEventListener("click", () => abrirProduto(b.dataset.intencaoComprar)));
}

/* ================= Me: perfis de um toque, temas, idioma ================= */
const TEMAS = [
  ["gelo", "Gelo LENV", "linear-gradient(140deg,#bff9ff,#1fa8c9)"],
  ["noite", "Noite LENV", "linear-gradient(140deg,#000,#7fd6e7)"],
  ["azul", "Azul Confiança", "linear-gradient(140deg,#dbeafe,#0b3d91)"],
  ["roxo", "Roxo Criativo", "linear-gradient(140deg,#f0e8ff,#7c3aed)"],
  ["laranja", "Laranja Energia", "linear-gradient(140deg,#fff1e6,#f97316)"],
];
function aplicarTema() {
  document.documentElement.dataset.theme = tema;
  salvar("tema", tema);
}
function trocarPerfil(novo) {
  perfil = novo;
  salvar("perfil", perfil);
  if (novo === "empresa") { lojaAba = "loja"; mostrar("loja"); renderLoja(); }
  else if (novo === "admin") { mostrar("admin"); renderAdmin(); }
  else { mostrar("me"); renderMe(); }
  renderHotbar();
}
function renderMe() {
  const favs = ler("favoritos", []).map(produto).filter(Boolean);
  const prefs = prefsDaConta();
  const entregas = ler("entregas", [
    { id: "ent-1", loja: "Comércio do Bairro", destino: "Rua das Flores, 120", status: "aguardando coleta", taxa: 8.5 },
    { id: "ent-2", loja: "Mercadinho da Esquina", destino: "Av. Central, 900", status: "aguardando coleta", taxa: 6.0 },
  ]);
  $("#view-me").innerHTML = `
    <h2>${t("me")}</h2>
    <article class="cartao">
      <strong>${esc(sessao?.nome || "Conta demo")}</strong>
      <p class="sub" style="margin:4px 0 0">${esc(sessao?.email || "")}${sessao?.demo ? ` · ${lang === "en" ? "demo account (this entry only)" : "conta de demonstração (só desta entrada)"}` : ` · ${lang === "en" ? "local account on this device" : "conta local neste aparelho"}`}
      ${prefs.length ? `<br />${lang === "en" ? "Preferences" : "Preferências"}: ${prefs.map(esc).join(", ")}` : ""}</p>
      <div class="perfis" role="group" aria-label="Perfis">
        ${[["consumidor", ICONES.me, t("consumidor")], ["empresa", ICONES.loja, t("empresa")],
           ["entregador", ICONES.pedidos, t("entregador")], ["admin", ICONES.administrar, t("administracao")]]
          .map(([valor, icone, rotulo]) => `<button type="button" data-perfil="${valor}" class="${perfil === valor ? "ativo" : ""}">${icone}${rotulo}</button>`).join("")}
      </div>
      <p class="sub">${lang === "en"
        ? "One tap switches profile, like signing in as that role. In this local version profiles live on this device; the full app enforces permissions on the server."
        : "Um toque troca o perfil, como entrar naquele papel. Nesta versão local os perfis vivem neste aparelho; no app completo as permissões são conferidas no servidor."}</p>
    </article>
    ${perfil === "entregador" ? `
    <article class="cartao"><h3 style="margin-top:0">${lang === "en" ? "Deliveries available (demo network)" : "Entregas disponíveis (rede de demonstração)"}</h3>
      ${entregas.map((e) => `<div class="total-linha"><span><strong>${esc(e.loja)}</strong> → ${esc(e.destino)}<br /><span class="sub">${esc(e.status)} · ${dinheiro(e.taxa)}</span></span>
        <button class="secundario" type="button" data-entrega="${e.id}">${e.status === "entregue" ? "✓" : (lang === "en" ? "Accept / complete" : "Aceitar / concluir")}</button></div>`).join("")}
    </article>` : ""}
    <article class="cartao">
      <h3 style="margin-top:0">${t("aparencia")}</h3>
      <div class="temas">
        ${TEMAS.map(([valor, rotulo, fundo]) => `<button type="button" data-tema="${valor}" class="${tema === valor ? "ativo" : ""}"><span class="tema-bola" style="background:${fundo}"></span>${rotulo}</button>`).join("")}
      </div>
      <p class="sub">${lang === "en" ? "Each theme uses only its own color family plus neutrals — no green anywhere." : "Cada tema usa só a própria família de cor + neutros — sem verde em nenhum."}</p>
      <h3>${t("idioma")}</h3>
      <div class="linha">
        <button class="pill" type="button" data-lang="pt">Português</button>
        <button class="pill" type="button" data-lang="en">English</button>
      </div>
    </article>
    <article class="cartao">
      <div class="linha espalha"><h3 style="margin:0">${t("favoritos")}</h3>
      <button class="secundario" type="button" id="me-juizes">${t("juizes")} →</button></div>
      ${favs.length ? `<div class="grade">${favs.map((p) => cartaoProduto(p)).join("")}</div>`
        : `<p class="vazio">${lang === "en" ? "No favorites yet — tap the heart on a product." : "Nenhum favorito ainda — toque no coração de um produto."}</p>`}
    </article>
    <button class="secundario largo" type="button" id="sair">${t("sair")}</button>`;
  document.querySelectorAll("[data-perfil]").forEach((b) =>
    b.addEventListener("click", () => trocarPerfil(b.dataset.perfil)));
  document.querySelectorAll("[data-tema]").forEach((b) => b.addEventListener("click", () => {
    tema = b.dataset.tema; aplicarTema(); renderMe();
  }));
  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
    lang = b.dataset.lang; salvar("lang", lang);
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    $("#busca").placeholder = t("buscar"); renderMe(); renderHotbar();
  }));
  document.querySelectorAll("[data-entrega]").forEach((b) => b.addEventListener("click", () => {
    const lista = entregas.map((e) => e.id === b.dataset.entrega
      ? { ...e, status: e.status === "aguardando coleta" ? "coletada, a caminho" : "entregue" } : e);
    salvar("entregas", lista); renderMe();
  }));
  $("#me-juizes").addEventListener("click", () => { mostrar("juizes"); renderJuizes(); });
  $("#sair").addEventListener("click", () => {
    sessao = null; salvar("sessao", null);
    perfil = "consumidor"; salvar("perfil", perfil);
    loginModo = "entrar"; loginErro = ""; resultadoIA = null;
    renderLogin();
  });
  ligarCartoes($("#view-me"));
}

/* ================= painel da loja (profissional, separado do pessoal) ================= */
function minhaLoja() {
  const conta = sessao && !sessao.demo ? ler("contas", {})[sessao.email] : null;
  return conta?.loja || ler("minha-loja", null);
}
function renderLoja() {
  const lojaInfo = minhaLoja();
  const pedidos = ler("pedidos", []);
  const pedidosLoja = ler("pedidos-loja-demo", [
    { id: "pl-1", item: "Creme Anti-Frizz Linha Cachos", cliente: "Ana", total: 34.9, status: "preparando" },
    { id: "pl-2", item: "Café Quintal 250 g", cliente: "Bruno", total: 32.9, status: "aguardando coleta" },
  ]);
  let conteudo = "";
  if (!lojaInfo && lojaAba === "loja") {
    conteudo = `
    <article class="cartao">
      <h3 style="margin-top:0">${lang === "en" ? "Register your store" : "Cadastre sua loja"}</h3>
      <p class="sub">${lang === "en"
        ? "One path only: register the store, it goes through review in the full app, then the panel opens. Here it is saved locally for the demo."
        : "Caminho único: cadastre a loja; no app completo ela passa por análise e o painel abre. Aqui fica salva localmente para a demonstração."}</p>
      <form class="form" id="form-loja" style="max-width:520px">
        <label>${lang === "en" ? "Store name" : "Nome da loja"}<input id="loja-nome" placeholder="Ex.: Doces da Ana" required /></label>
        <label>${lang === "en" ? "Segment" : "Segmento"}<input id="loja-segmento" placeholder="Ex.: Alimentos" /></label>
        <label>${lang === "en" ? "Address" : "Endereço"}<input id="loja-endereco" placeholder="Rua, número" /></label>
        <button class="primario" type="submit">${lang === "en" ? "Register store" : "Cadastrar loja"}</button>
      </form>
    </article>`;
  } else if (lojaAba === "loja") {
    const receita = pedidosLoja.reduce((s, p) => s + p.total, 0) + pedidos.reduce((s, p) => s + p.total, 0);
    conteudo = `
    <div class="numeros">
      <div class="numero"><strong>${pedidosLoja.length + pedidos.length}</strong>${lang === "en" ? "orders received" : "pedidos recebidos"}</div>
      <div class="numero"><strong>${dinheiro(receita)}</strong>${lang === "en" ? "demo revenue" : "receita de demonstração"}</div>
      <div class="numero"><strong>${ler("produtos-loja", []).length}</strong>${lang === "en" ? "products you added" : "produtos incluídos por você"}</div>
      <div class="numero"><strong>★ 4,9</strong>${lang === "en" ? "store rating" : "avaliação da loja"}</div>
    </div>
    <article class="cartao"><strong>${esc(lojaInfo.nome)}</strong>
      <p class="sub">${lang === "en"
        ? "Professional workspace, separate from personal use: no personal cart, orders or Cart Buddy in here. Use the bottom bar — Orders received, Add product, Manage store."
        : "Ambiente profissional, separado do uso pessoal: nada de carrinho, pedidos pessoais ou Cart Buddy aqui dentro. Use a barra de baixo — Pedidos feitos, Incluir produto, Administrar loja."}</p>
      <p class="sub">${lang === "en" ? "Anonymous aggregated demand (Cart Buddy):" : "Demanda agregada anônima (Cart Buddy):"}
        ${ler("intencoes", []).length} ${lang === "en" ? "active intentions nearby" : "intenções ativas por perto"}.</p>
    </article>`;
  } else if (lojaAba === "pedidos-feitos") {
    conteudo = `
    <article class="cartao"><h3 style="margin-top:0">Pedidos feitos</h3>
      ${pedidosLoja.map((p) => `<div class="total-linha"><span><strong>${esc(p.item)}</strong> · ${esc(p.cliente)}<br /><span class="sub">${esc(p.status)}</span></span>
        <span class="linha"><strong>${dinheiro(p.total)}</strong>
        <button class="secundario" type="button" data-avancar="${p.id}">${lang === "en" ? "Advance" : "Avançar"}</button></span></div>`).join("")}
      ${pedidos.map((p) => `<div class="total-linha"><span><strong>${p.itens.length} ${lang === "en" ? "item(s)" : "item(ns)"}</strong> · ${lang === "en" ? "your test order" : "seu pedido de teste"}<br /><span class="sub">${esc(p.status)} · ${t("codigoUsoUnico")} ${esc(p.codigo)}</span></span><strong>${dinheiro(p.total)}</strong></div>`).join("")}
    </article>`;
  } else if (lojaAba === "incluir") {
    conteudo = `
    <article class="cartao"><h3 style="margin-top:0">Incluir produto</h3>
      <form class="form" id="form-produto" style="max-width:560px">
        <label>${lang === "en" ? "Short title" : "Título curto"}<input id="np-titulo" placeholder="Ex.: Bolo de Cenoura da Ana" required /></label>
        <label>${lang === "en" ? "Variant (one line)" : "Variante (uma linha)"}<input id="np-variante" placeholder="Ex.: Fatia · 120 g" required /></label>
        <label>${lang === "en" ? "Category" : "Categoria"}
          <select id="np-categoria">${[...new Set(produtos().map((p) => p.categoria))].map((c) => `<option>${esc(c)}</option>`).join("")}</select></label>
        <label>${lang === "en" ? "Price (R$)" : "Preço (R$)"}<input id="np-preco" type="number" min="1" step="0.01" required /></label>
        <label>${lang === "en" ? "Stock" : "Estoque"}<input id="np-estoque" type="number" min="1" step="1" value="5" required /></label>
        <button class="primario" type="submit">${lang === "en" ? "Publish product" : "Publicar produto"}</button>
      </form>
      <p class="sub">${lang === "en" ? "It appears in the catalog on this device right away." : "Ele aparece no catálogo deste aparelho na hora."}</p>
    </article>`;
  } else if (lojaAba === "administrar") {
    conteudo = `
    <article class="cartao"><h3 style="margin-top:0">Administrar loja</h3>
      <p class="sub"><strong>${esc(lojaInfo?.nome || "Minha loja")}</strong> · ${lang === "en" ? "pickup with single-use code + delivery" : "retirada com código de uso único + entrega"}</p>
      <table class="tabela"><thead><tr><th>${lang === "en" ? "Your product" : "Seu produto"}</th><th>${lang === "en" ? "Price" : "Preço"}</th><th>${lang === "en" ? "Stock" : "Estoque"}</th></tr></thead>
      <tbody>${ler("produtos-loja", []).map((p) => {
        const oferta = ler("ofertas-loja", []).find((o) => o.produtoId === p.id);
        return `<tr><td>${esc(p.titulo)}</td><td>${dinheiro(oferta?.preco || 0)}</td><td>${oferta?.estoque ?? 0}</td></tr>`;
      }).join("") || `<tr><td colspan="3" class="sub">${lang === "en" ? "No products yet — use Add product." : "Nenhum produto ainda — use Incluir produto."}</td></tr>`}</tbody></table>
      <p class="sub">${lang === "en"
        ? "Promotions, reviews, returns and split/commission (8% illustrative in the full app) are structural in this local version."
        : "Promoções, avaliações, devoluções e split/comissão (8% demonstrativo no app completo) são estruturais nesta versão local."}</p>
    </article>`;
  }
  $("#view-loja").innerHTML = `
    <h2>${lang === "en" ? "Store panel" : "Painel da loja"}${lojaInfo ? ` · ${esc(lojaInfo.nome)}` : ""}</h2>
    ${conteudo}`;
  renderHotbarLoja();

  const formLoja = $("#form-loja");
  if (formLoja) formLoja.addEventListener("submit", (e) => {
    e.preventDefault();
    salvar("minha-loja", { nome: $("#loja-nome").value.trim() });
    toast(lang === "en" ? "Store registered locally. Panel open." : "Loja cadastrada localmente. Painel aberto.");
    renderLoja();
  });
  document.querySelectorAll("[data-avancar]").forEach((b) => b.addEventListener("click", () => {
    const fluxo = ["preparando", "aguardando coleta", "entregue"];
    const lista = pedidosLoja.map((p) => p.id === b.dataset.avancar
      ? { ...p, status: fluxo[Math.min(fluxo.length - 1, fluxo.indexOf(p.status) + 1)] } : p);
    salvar("pedidos-loja-demo", lista); renderLoja();
  }));
  const formProduto = $("#form-produto");
  if (formProduto) formProduto.addEventListener("submit", (e) => {
    e.preventDefault();
    const titulo = $("#np-titulo").value.trim();
    const id = "loja-" + semAcento(titulo).replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString(36);
    const novo = {
      id, titulo, marca: lojaInfo?.nome || "Minha loja", categoria: $("#np-categoria").value,
      variante: $("#np-variante").value.trim(), specs: titulo, tags: semAcento(titulo).split(/\s+/),
      menorMarca: true, avaliacao: 5, hue: 195, histMin: Number($("#np-preco").value),
    };
    salvar("produtos-loja", [...ler("produtos-loja", []), novo]);
    salvar("ofertas-loja", [...ler("ofertas-loja", []), {
      produtoId: id, lojaId: "minha-loja", preco: Number($("#np-preco").value),
      estoque: Number($("#np-estoque").value),
      disp: ESTADOS_DISP[0], atualizadoEm: Date.now(),
    }]);
    toast(lang === "en" ? "Product published in the local catalog." : "Produto publicado no catálogo local.");
    lojaAba = "administrar"; renderLoja();
  });
}

/* ================= admin ================= */
function renderAdmin() {
  const cliques = ler("cliques", {});
  const totalCliques = Object.values(cliques).reduce((s, n) => s + n, 0);
  const funil = [
    [lang === "en" ? "Opened the app" : "Abriu o app", Math.max(totalCliques, 1)],
    [lang === "en" ? "Searched / used AI" : "Buscou / usou a IA", cliques["busca-ia"] || 0],
    [lang === "en" ? "Orders placed" : "Pedidos feitos", ler("pedidos", []).length],
    [lang === "en" ? "Cart Buddy intentions" : "Intenções Cart Buddy", ler("intencoes", []).length],
  ];
  const maior = Math.max(...funil.map(([, n]) => n), 1);
  $("#view-admin").innerHTML = `
    <h2>${t("administracao")}</h2>
    <div class="numeros">
      <div class="numero"><strong>${produtos().length}</strong>${lang === "en" ? "products in catalog" : "produtos no catálogo"}</div>
      <div class="numero"><strong>${LOJAS.length}</strong>${lang === "en" ? "demo stores" : "lojas de demonstração"}</div>
      <div class="numero"><strong>${ler("pedidos", []).length}</strong>${t("pedidos")}</div>
      <div class="numero"><strong>${totalCliques}</strong>${lang === "en" ? "clicks counted" : "cliques contados"}</div>
    </div>
    <article class="cartao"><h3 style="margin-top:0">${lang === "en" ? "Funnel (this device)" : "Funil (neste aparelho)"}</h3>
      ${funil.map(([rotulo, n]) => `<div class="total-linha"><span>${rotulo}</span><strong>${n}</strong></div>
        <div class="barra-funil"><i style="width:${Math.round((n / maior) * 100)}%"></i></div>`).join("")}
      <h3>${lang === "en" ? "Most clicked" : "Mais clicados"}</h3>
      ${Object.entries(cliques).sort((a, b) => b[1] - a[1]).slice(0, 8)
        .map(([rotulo, n]) => `<div class="total-linha"><span>${esc(rotulo)}</span><strong>${n}</strong></div>`).join("")
        || `<p class="vazio">—</p>`}
      <p class="sub">${lang === "en"
        ? "Local counters only. In the full app, approvals, coupons, reviews and support run with server-side permissions."
        : "Contadores locais apenas. No app completo, aprovações, cupons, avaliações e atendimento rodam com permissões no servidor."}</p>
    </article>
    <button class="secundario" type="button" id="admin-voltar">${t("voltar")} · ${t("me")}</button>`;
  $("#admin-voltar").addEventListener("click", () => { mostrar("me"); renderMe(); });
}

/* ================= Stellar · Para juízes ================= */
function renderJuizes() {
  const en = lang === "en";
  $("#view-juizes").innerHTML = `
    <button class="voltar" type="button" id="juizes-voltar">${t("voltar")}</button>
    <article class="cartao readme">
      <h2 style="margin-top:0">Stellar · ${en ? "For judges" : "Para juízes"}</h2>
      <p><strong>LENV</strong> — ${en
        ? "find the exact variant nearby, reserve it for 10 minutes, pay, and prove you paid. Built by Vbrium (Lucas Rezende and Myllene Medeiros, Rio de Janeiro) for Stellar Hacks: Full Orbit."
        : "encontre a variante certa perto de você, reserve por 10 minutos, pague e prove que pagou. Feita pela Vbrium (Lucas Rezende e Myllene Medeiros, Rio de Janeiro) para o Stellar Hacks: Full Orbit."}</p>
      <h3>How to run</h3>
      <div class="mono">npm install&nbsp;&nbsp;# only for demo.mjs (Stellar SDK)<br />npm start&nbsp;&nbsp;&nbsp;&nbsp;# app at http://localhost:3000<br />npm run demo&nbsp;# end-to-end testnet proof in the terminal</div>
      <p>${en
        ? "In the app: Enter directly → open a product → Reserve at a store → checkout with Stellar → pay 1 testnet XLM with the order memo → Verify on Horizon. The single-use code only appears after confirmation."
        : "No app: Entrar direto → abra um produto → Reservar numa loja → checkout com Stellar → pague 1 XLM de testnet com o memo do pedido → Verificar no Horizon. O código de uso único só aparece após a confirmação."}</p>
      <h3>${en ? "Proof transaction" : "Transação de prova"}</h3>
      <p class="mono"><a href="https://stellar.expert/explorer/testnet/tx/63805f581a420e954168237947996775ab31a3906cc05960b7a2d220408dc7e8" target="_blank" rel="noreferrer">63805f581a420e954168237947996775ab31a3906cc05960b7a2d220408dc7e8</a></p>
      <p class="sub">${en
        ? "Exercised end to end on 2026-12-26: without payment verification refused and the code stayed locked; a real 1 XLM testnet payment with the memo confirmed and released the code, which validated once at the store."
        : "Exercitada de ponta a ponta em 26/12/2026: sem pagamento a verificação recusou e o código ficou retido; o pagamento real de 1 XLM de testnet com o memo confirmou e liberou o código, que validou uma vez na loja."}</p>
      <h3>${en ? "Real × demo" : "Real × demonstração"}</h3>
      <ul>
        <li><strong>${en ? "Real:" : "Real:"}</strong> ${en
          ? "Stellar testnet payment verification on Horizon (destination + memo + amount), 10-minute reservation hold, single-use code released only after confirmation."
          : "verificação do pagamento Stellar na testnet no Horizon (destino + memo + valor), reserva com retenção de 10 minutos, código de uso único só após a confirmação."}</li>
        <li><strong>${en ? "Demo (labeled):" : "Demonstração (rotulada):"}</strong> ${en
          ? "catalog, stores, stock and ratings are fictional; Pix/card never charge; Cart Buddy budget has no custody; accounts, profiles, store panel and admin counters live in this device's localStorage in this runnable version. The full hosted app has server accounts and permissions; Google sign-in and email recovery are wired but waiting for the owners' credentials — no fake login or sending."
          : "catálogo, lojas, estoque e avaliações são fictícios; Pix/cartão nunca cobram; o orçamento do Cart Buddy não tem custódia; contas, perfis, painel da loja e contadores do admin vivem no localStorage deste aparelho nesta versão executável. O app completo hospedado tem contas e permissões no servidor; Google e recuperação por e-mail estão estruturalmente prontos aguardando as credenciais dos donos — sem fingir login nem envio."}</li>
        <li><strong>IA / AI:</strong> ${en
          ? "need and goal search interpret over the local catalog with must-have vs preference and direct vs approximate labeling — not a conversational assistant, no external model, no invented data."
          : "busca por necessidade e por objetivo interpretam sobre o catálogo local, com obrigatório × preferência e solução direta × alternativa aproximada — não é assistente conversacional, sem modelo externo, sem dado inventado."}</li>
      </ul>
      <p class="sub">${en ? "Repository:" : "Repositório:"} <a href="https://github.com/ymyllee/lenv" target="_blank" rel="noreferrer">github.com/ymyllee/lenv</a></p>
    </article>`;
  $("#juizes-voltar").addEventListener("click", () => {
    if (sessao) { mostrar("me"); renderMe(); } else renderLogin();
  });
}

/* ================= início ================= */
async function iniciar() {
  aplicarTema();
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  try { config = await fetch("/api/config").then((r) => r.json()); } catch { /* segue sem config */ }
  $("#form-busca").addEventListener("submit", (e) => {
    e.preventDefault();
    const texto = $("#busca").value.trim();
    if (texto) buscarPorNecessidade(texto);
  });
  $("#btn-lang").addEventListener("click", alternarIdioma);
  $("#btn-favoritos").addEventListener("click", () => { mostrar("me"); renderMe(); });
  iniciarCampanha();
  if (sessao) entrarNoApp();
  else renderLogin();
}
iniciar();

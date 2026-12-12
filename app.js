import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getDatabase,
  ref,
  set,
  onValue
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";

const STORAGE_KEY = "enxoval-v1";
const AREAS = ["Cozinha", "Sala", "Quarto", "Banheiro", "Lavanderia", "Varanda"];
const FASES = [
  "Pode comprar antes de entrar na casa nova",
  "Comprar 2 meses antes de entrar na casa nova",
  "Comprar somente quando estiver morando na casa nova"
];

const SH = "https://br.shp.ee/";
const SP = "https://shopee.com.br/product/";
const ML = "https://www.mercadolivre.com.br/p/";

const SEED = [
  ["Cozinha","Açucareiro",1,15,1],["Cozinha","Assadeiras/formas de bolo",1,92.89,1],["Cozinha","Bowls inox com tampa",1,54.89,1],["Cozinha","Kit medidor",1,29.99,1],["Cozinha","Escorredor de macarrão",1,18,1],["Cozinha","Espremedor de batata",1,12.5,1],["Cozinha","Espremedor de limão",1,14.99,1],["Cozinha","Bowls de vidro",1,59.99,1],["Cozinha","Fruteira",1,69.9,1],["Cozinha","Jarra de suco",1,22,1],["Cozinha","Jogo de copos",1,49.9,1],["Cozinha","Jogo de taças",1,29.91,1],["Cozinha","Kit utensílios",1,67.83,1],["Cozinha","Kit sobremesa",1,53,1],["Cozinha","Organizador de frios",1,26.9,1],["Cozinha","Panos de prato",1,19.95,1],["Cozinha","Pegador de sorvete",1,13.99,1],["Cozinha","Peneiras",1,39.99,1],["Cozinha","Saleiro grande",1,37.75,1],["Cozinha","Tábua",1,34.5,1],["Cozinha","Tesoura de cozinha",1,13.8,1],["Cozinha","Pazinha de manteiga",1,14.9,1],["Cozinha","Porta guardanapo",1,21.39,1],["Cozinha","Saleiro e paliteiro",1,31.26,1],["Cozinha","Descanso de colher",1,14.99,1],["Cozinha","Descanso de panela",1,21.29,1],["Cozinha","Espremedor de laranja",1,26.49,1],["Cozinha","Potes para temperos",1,57.59,1],["Cozinha","Garrafa de água de vidro",1,38.9,1],["Cozinha","Porta azeite e vinagre",1,89.81,1],["Cozinha","Travessa de vidro com tampa",1,150.57,1],["Cozinha","Escorredor de louças",1,60.29,1],["Cozinha","Porta óleo spray",1,23.4,1],["Cozinha","Jogo de panelas 5 peças",1,474.99,1],["Cozinha","Faqueiro 91 peças",1,312.89,1],["Cozinha","Potes herméticos (22)",1,197.78,1],["Cozinha","Jogo de xícaras 90ml",1,56.99,1],["Cozinha","Taças de vinho",1,60.99,1],["Cozinha","Aparelho de jantar 48 peças",1,598.68,1],
  ["Cozinha","Porta pão",1,73.99,0,SP+"439258327/22199561040"],["Cozinha","Cooktop",1,0,0,"","Dako Supreme, Fischer Fit Line ou Infinity (substitui o item \"Fogão\")"],["Cozinha","Forno",1,0,0],["Cozinha","Geladeira",1,0,0],["Cozinha","Lixo de pia automático",1,0,0],["Cozinha","Batedeira planetária",1,280,0,"https://www.magazineluiza.com.br/batedeira-planetaria-britania-bbp760p-powerplus-700w/p/jb3bc86e50/ep/btdc/","Britânia"],["Cozinha","Micro-ondas",1,0,0],["Cozinha","Mixer",1,196,0,ML+"MLB46002005","Oster"],["Cozinha","Cafeteira",1,122.9,0,ML+"MLB18927374","Electrolux"],["Cozinha","Processador/liquidificador",1,388,0,"https://www.mercadolivre.com.br/up/MLBU2097407878","Philips"],["Cozinha","Sanduicheira",1,132,0,ML+"MLB28116329"],["Cozinha","Toalha de mesa",2,0,0],["Cozinha","Torneira de cozinha",1,170,0,"https://br.shp.ee/Ypetx8e"],["Cozinha","Depurador",1,389.9,0,"https://www.suggar.com.br/produto/depurador-e-exaustor-de-ar-slim-60-cm-prata-suggar-64282"],["Cozinha","Porta papel toalha",1,0,0],["Cozinha","Panela de pressão elétrica",1,0,0],["Cozinha","Dispenser de detergente",1,0,0],["Cozinha","Chaleira",1,0,0],["Cozinha","Airfryer",1,0,0],["Cozinha","Potes para guardar comida",1,0,0],["Cozinha","Puxa-saco",1,0,0],["Cozinha","Toalha de mão",1,0,0],
  ["Sala","Cortina",1,0,0],["Sala","Kit almofadas",4,0,0],["Sala","Mesa de jantar",1,0,0],["Sala","Cadeiras",3,0,0],["Sala","Mesa de centro",1,0,0],["Sala","Mesa de canto",1,0,0],["Sala","Sofá",1,0,0,"","Cinza, estilo escandinavo"],["Sala","Tapete",1,0,0],["Sala","Televisão",1,0,0],["Sala","Alexa",1,0,0],["Sala","Fechadura digital",1,0,0],["Sala","Lustre",2,0,0],["Sala","Planta",1,0,0],["Sala","Extensão",1,36.89,0,SP+"290102866/15870117202"],["Sala","Adaptador de tomada (kit)",1,16.34,0,SP+"268349244/23497468414"],
  ["Quarto","Jogo de cama 150 fios pássaros",1,179.9,1],["Quarto","Colcha azul",1,174.9,1],["Quarto","Abajur",1,0,0],["Quarto","Espelho",1,0,0],["Quarto","Cabeceira",1,0,0],["Quarto","Cama box",1,0,0],["Quarto","Cortina blackout",1,0,0],["Quarto","Colchão casal",1,0,0],["Quarto","Ventilador",1,0,0],["Quarto","Mesas de cabeceira",2,0,0],["Quarto","Colcha branca",1,0,0],["Quarto","Jogo de cama branco",1,0,0],["Quarto","Edredom",1,0,0],["Quarto","Cabides",60,0,0],["Quarto","Manta para frio",1,0,0],["Quarto","Peseira de cama",1,0,0],["Quarto","Tapete",2,0,0],
  ["Banheiro","Porta algodão",1,10.99,1],["Banheiro","Porta cotonete",1,10.99,1],["Banheiro","Tapete do box",1,38.98,1],["Banheiro","Toalha de rosto",1,79.8,1],["Banheiro","Toalha de banho",1,319.6,1],["Banheiro","Porta escova de dente",1,22.73,1],["Banheiro","Porta sabonete e difusor",1,56.9,1],["Banheiro","Escova para vaso sanitário",1,17.99,1],["Banheiro","Box",1,0,0],["Banheiro","Chuveiro",1,0,0],["Banheiro","Lixeira",1,77.8,0,SP+"1495626487/22694197063"],["Banheiro","Porta shampoo",1,0,0],["Banheiro","Porta papel higiênico",1,0,0],["Banheiro","Cuba/pia",1,0,0],["Banheiro","Torneira",1,0,0],["Banheiro","Vaso sanitário",1,0,0],["Banheiro","Toalheiro",3,0,0],
  ["Lavanderia","Aspirador",1,0,0],["Lavanderia","Baldes",2,79.9,0,SH+"UxH1ibx"],["Lavanderia","Vassoura/rodo",1,55.9,0,SH+"wMddEi9"],["Lavanderia","Ferro de passar",1,129.99,0,ML+"MLB15553595"],["Lavanderia","Tábua de passar",1,94.96,0,SH+"ZsBDN4w"],["Lavanderia","Flanelas",10,16.49,0,SH+"6dsbYMs"],["Lavanderia","Lava e seca",1,3865.55,0,"https://share.google/wSWuGLVS6ARSviQAo","LG Smart"],["Lavanderia","Pá de lixo",1,15.9,0,SH+"c2BdHmb"],["Lavanderia","Pano de chão",3,15.59,0,SH+"NP1Rwsm"],["Lavanderia","Potes para produtos",4,138.3,0,SH+"NURBWfc"],["Lavanderia","Tanque 45x45",1,145.98,0,SH+"4bsmLaR"],["Lavanderia","Varal mágico",1,112.99,0,SH+"31JMX5k"],["Lavanderia","Lata de lixo",1,87.98,0,SH+"bwDbw3w"],["Lavanderia","Pregadores",60,14.99,0,SH+"7RyYRYk"],["Lavanderia","Spray para produtos",2,49.9,0,SH+"g5qrNCw"],["Lavanderia","Banquinho",1,0,0],["Lavanderia","Organizadores",1,0,0],
  ["Varanda","Mesinha",1,0,0],["Varanda","Coisas do pet",1,0,0],["Varanda","Tela",1,0,0],["Varanda","Plantas",1,0,0],["Varanda","Churrasqueira",1,0,0],["Varanda","Puff",1,0,0],["Varanda","Cadeiras",1,0,0]
];

const DEFAULT_INFO = {
  couple: "Camila & Gabriel",
  apartment: "Apto. 153",
  entryDate: "2028-01-10",
  style: "Estilo escandinavo",
  colors: "Branco, prata e madeira"
};

let state = {
  items: [],
  view: "cards",
  info: { ...DEFAULT_INFO },
  updatedAt: 0
};

let filters = {
  search: "",
  area: "",
  status: "",
  phase: ""
};

let confirmDeleteId = null;
let confirmDeleteTimer = null;
let currentEditingPhoto = "";
let removePhotoFlag = false;

let dbRef = null;
let isApplyingRemote = false;
let syncTimer = null;

function initFirebase() {
  const cfg = window.FIREBASE_CONFIG;
  if (!cfg || !cfg.databaseURL || cfg.apiKey === "SUA_API_KEY") return null;
  const app = initializeApp(cfg);
  const db = getDatabase(app);
  const room = (window.ENXOVAL_ROOM || "camila-gabriel-153").replace(/[.#$[\]]/g, "_");
  return ref(db, `enxovais/${room}`);
}

function generateId() {
  return "id_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
}

function buildSeedItems() {
  return SEED.map((row, idx) => ({
    id: "seed_" + idx + "_" + Math.random().toString(36).slice(2, 6),
    area: row[0] || "Cozinha",
    name: row[1] || "",
    qty: Number(row[2]) || 1,
    price: Number(row[3]) || 0,
    bought: Boolean(row[4]),
    link: row[5] || "",
    notes: row[6] || "",
    phase: "",
    photo: ""
  }));
}

function normalizePayload(parsed) {
  return {
    items: Array.isArray(parsed.items) ? parsed.items : buildSeedItems(),
    view: ["cards", "table", "phases"].includes(parsed.view) ? parsed.view : "cards",
    info: { ...DEFAULT_INFO, ...(parsed.info || {}) },
    updatedAt: Number(parsed.updatedAt) || 0
  };
}

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      state = normalizePayload(JSON.parse(raw));
      return true;
    }
  } catch (e) {
    console.error("Erro ao carregar localStorage:", e);
  }
  state = {
    items: buildSeedItems(),
    view: "cards",
    info: { ...DEFAULT_INFO },
    updatedAt: 0
  };
  return false;
}

function saveLocalState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      items: state.items,
      view: state.view,
      info: state.info,
      updatedAt: state.updatedAt
    }));
  } catch (e) {
    alert("Não foi possível salvar (espaço cheio?). Tente remover algumas fotos.");
  }
}

function pushRemoteState() {
  if (!dbRef || isApplyingRemote) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(async () => {
    try {
      await set(dbRef, {
        items: state.items,
        view: state.view,
        info: state.info,
        updatedAt: state.updatedAt
      });
    } catch (e) {
      console.error("Erro ao sincronizar com Firebase:", e);
    }
  }, 150);
}

function saveState() {
  state.updatedAt = Date.now();
  saveLocalState();
  pushRemoteState();
}

function startRealtimeSync() {
  dbRef = initFirebase();
  if (!dbRef) return;

  onValue(dbRef, (snapshot) => {
    const remote = snapshot.val();
    if (!remote) {
      if (state.items.length > 0) {
        pushRemoteState();
      }
      return;
    }

    const normalized = normalizePayload(remote);
    if (normalized.updatedAt <= state.updatedAt && state.items.length > 0) {
      return;
    }

    isApplyingRemote = true;
    state = normalized;
    saveLocalState();
    populateFilterSelects();
    render();
    isApplyingRemote = false;
  });
}

function formatCurrency(val) {
  return Number(val || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getAreaClass(area) {
  const idx = AREAS.indexOf(area);
  return idx >= 0 ? `a${idx}` : "a0";
}

function getDaysText(dateStr) {
  if (!dateStr) return "Entrada: defina a data";
  const parts = dateStr.split("-");
  if (parts.length !== 3) return "Entrada: defina a data";
  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);

  const target = new Date(year, month, day);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const diffMs = target.getTime() - today.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
  const formattedDate = `${String(day).padStart(2, "0")}/${String(month + 1).padStart(2, "0")}/${year}`;

  if (diffDays === 0) return `Entrada: ${formattedDate} (é hoje!)`;
  if (diffDays > 0) return `Entrada: ${formattedDate} (faltam ${diffDays} ${diffDays === 1 ? "dia" : "dias"})`;
  const absDays = Math.abs(diffDays);
  return `Entrada: ${formattedDate} (há ${absDays} ${absDays === 1 ? "dia" : "dias"})`;
}

function renderHeader() {
  const coupleEl = document.getElementById("header-couple");
  const metaEl = document.getElementById("header-meta");

  const coupleName = (state.info.couple || "").trim();
  coupleEl.textContent = coupleName || "Nosso enxoval";

  const parts = [];
  if ((state.info.apartment || "").trim()) parts.push(state.info.apartment.trim());
  if ((state.info.style || "").trim()) parts.push(state.info.style.trim());
  if ((state.info.colors || "").trim()) parts.push(`Cores: ${state.info.colors.trim()}`);
  parts.push(getDaysText(state.info.entryDate));

  metaEl.textContent = parts.join(" · ");
}

function renderSummary() {
  const totalItems = state.items.length;
  const boughtItems = state.items.filter(i => i.bought);
  const pendingItems = state.items.filter(i => !i.bought);
  const noPriceCount = state.items.filter(i => !i.price || Number(i.price) === 0).length;

  const totalEstimated = state.items.reduce((acc, i) => acc + (Number(i.price) || 0), 0);
  const alreadySpent = boughtItems.reduce((acc, i) => acc + (Number(i.price) || 0), 0);
  const remainingToSpend = totalEstimated - alreadySpent;
  const pct = totalItems > 0 ? Math.round((boughtItems.length / totalItems) * 100) : 0;

  document.getElementById("summary-grid").innerHTML = `
    <div class="rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 p-3 space-y-1">
      <div class="text-xs text-stone-500 dark:text-stone-400">Total estimado</div>
      <div class="text-xl font-semibold">${formatCurrency(totalEstimated)}</div>
      <div class="text-xs text-stone-500 dark:text-stone-400">${noPriceCount} ${noPriceCount === 1 ? "item" : "itens"} sem preço</div>
    </div>
    <div class="rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 p-3 space-y-1">
      <div class="text-xs text-stone-500 dark:text-stone-400">Já gasto</div>
      <div class="text-xl font-semibold">${formatCurrency(alreadySpent)}</div>
      <div class="text-xs text-stone-500 dark:text-stone-400">${boughtItems.length} ${boughtItems.length === 1 ? "item comprado" : "itens comprados"}</div>
    </div>
    <div class="rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 p-3 space-y-1">
      <div class="text-xs text-stone-500 dark:text-stone-400">Falta gastar</div>
      <div class="text-xl font-semibold">${formatCurrency(remainingToSpend)}</div>
      <div class="text-xs text-stone-500 dark:text-stone-400">${pendingItems.length} ${pendingItems.length === 1 ? "item pendente" : "itens pendentes"}</div>
    </div>
    <div class="rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 p-3 space-y-1.5">
      <div class="text-xs text-stone-500 dark:text-stone-400">Conclusão</div>
      <div class="text-xl font-semibold">${pct}%</div>
      <div class="h-2 rounded bg-stone-200 dark:bg-stone-700 overflow-hidden">
        <div class="h-full bg-emerald-600 transition-all duration-300" style="width: ${pct}%"></div>
      </div>
    </div>
  `;
}

function renderAreaChips() {
  document.getElementById("area-chips").innerHTML = AREAS.map((area, idx) => {
    const areaItems = state.items.filter(i => i.area === area);
    const boughtCount = areaItems.filter(i => i.bought).length;
    const selectedClass = filters.area === area ? " chip-selected" : "";
    return `
      <button type="button" data-chip-area="${escapeHtml(area)}" class="atag achip a${idx}${selectedClass}">
        ${escapeHtml(area)} · ${boughtCount}/${areaItems.length}
      </button>
    `;
  }).join("");
}

function populateFilterSelects() {
  const areaSelect = document.getElementById("filter-area");
  areaSelect.innerHTML = `<option value="">Todas as áreas</option>` +
    AREAS.map(a => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join("");
  areaSelect.value = filters.area;

  const phaseSelect = document.getElementById("filter-phase");
  phaseSelect.innerHTML = `<option value="">Todas as fases</option>` +
    FASES.map(f => `<option value="${escapeHtml(f)}">${escapeHtml(f)}</option>`).join("") +
    `<option value="__none__">Sem fase</option>`;
  phaseSelect.value = filters.phase;
}

function updateViewButtons() {
  document.querySelectorAll(".view-btn").forEach(btn => {
    const isActive = btn.dataset.view === state.view;
    btn.classList.toggle("bg-stone-200", isActive);
    btn.classList.toggle("dark:bg-stone-700", isActive);
  });
}

function getFilteredItems() {
  const q = filters.search.trim().toLowerCase();
  return state.items.filter(item => {
    if (filters.area && item.area !== filters.area) return false;
    if (filters.status === "comprado" && !item.bought) return false;
    if (filters.status === "pendente" && item.bought) return false;
    if (filters.phase) {
      if (filters.phase === "__none__") {
        if (item.phase && item.phase.trim() !== "") return false;
      } else if (item.phase !== filters.phase) {
        return false;
      }
    }
    if (q) {
      const hay = `${item.name} ${item.notes || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderStatusButton(item) {
  if (item.bought) {
    return `<button type="button" data-action="toggle" data-id="${item.id}" class="text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200 font-medium whitespace-nowrap cursor-pointer">✓ Comprado</button>`;
  }
  return `<button type="button" data-action="toggle" data-id="${item.id}" class="text-xs px-2 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200 font-medium whitespace-nowrap cursor-pointer">Pendente</button>`;
}

function renderActions(item) {
  const isConfirming = confirmDeleteId === item.id;
  const linkBtn = item.link
    ? `<a href="${escapeHtml(item.link)}" target="_blank" rel="noopener" title="Abrir link" class="p-1.5 rounded hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-600 dark:text-stone-300 inline-flex items-center">
        <i data-lucide="external-link" class="w-4 h-4"></i>
      </a>`
    : "";

  const deleteBtn = isConfirming
    ? `<button type="button" data-action="delete" data-id="${item.id}" class="px-2 py-1 rounded bg-red-600 text-white text-xs font-medium cursor-pointer">Confirmar?</button>`
    : `<button type="button" data-action="delete" data-id="${item.id}" title="Excluir" class="p-1.5 rounded hover:bg-red-50 dark:hover:bg-red-950/50 text-red-600 dark:text-red-400 inline-flex items-center cursor-pointer">
        <i data-lucide="trash-2" class="w-4 h-4"></i>
      </button>`;

  return `
    <div class="flex items-center justify-end gap-1">
      ${linkBtn}
      <button type="button" data-action="edit" data-id="${item.id}" title="Editar" class="p-1.5 rounded hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-600 dark:text-stone-300 inline-flex items-center cursor-pointer">
        <i data-lucide="pencil" class="w-4 h-4"></i>
      </button>
      ${deleteBtn}
    </div>
  `;
}

function renderCardsView(items) {
  if (items.length === 0) {
    return `<div class="text-center py-12 text-stone-500 dark:text-stone-400 text-sm">Nenhum item encontrado.</div>`;
  }

  return `<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">${items.map(item => {
    const aClass = getAreaClass(item.area);
    const qtyBadge = item.qty > 1 ? ` <span class="text-stone-400 dark:text-stone-500 font-normal">×${item.qty}</span>` : "";
    const phaseText = item.phase ? `<span class="text-xs text-stone-400 dark:text-stone-500"> · ${escapeHtml(item.phase)}</span>` : "";
    const priceText = Number(item.price) > 0 ? formatCurrency(item.price) : "—";
    const notesHtml = item.notes ? `<div class="text-xs text-stone-500 dark:text-stone-400 line-clamp-2">${escapeHtml(item.notes)}</div>` : "";
    const photoHtml = item.photo
      ? `<img src="${item.photo}" alt="${escapeHtml(item.name)}" class="w-full h-full object-cover">`
      : `<i data-lucide="image" class="w-8 h-8 text-stone-400"></i>`;

    return `
      <div class="${aClass} area-card rounded-xl overflow-hidden bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 flex flex-col">
        <div class="h-32 bg-stone-100 dark:bg-stone-900/60 flex items-center justify-center overflow-hidden">
          ${photoHtml}
        </div>
        <div class="p-3 flex-1 flex flex-col gap-1 justify-between">
          <div class="space-y-1">
            <div class="leading-snug">
              <span class="atag ${aClass}">${escapeHtml(item.area)}</span>${phaseText}
            </div>
            <div class="font-medium leading-tight">${escapeHtml(item.name)}${qtyBadge}</div>
            ${notesHtml}
          </div>
          <div class="pt-2 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="font-semibold text-sm">${priceText}</span>
              ${renderStatusButton(item)}
            </div>
            ${renderActions(item)}
          </div>
        </div>
      </div>
    `;
  }).join("")}</div>`;
}

function renderPhaseSelectInline(item) {
  const options = [`<option value="" ${!item.phase ? "selected" : ""}>Sem fase</option>`]
    .concat(FASES.map(f => `<option value="${escapeHtml(f)}" ${item.phase === f ? "selected" : ""}>${escapeHtml(f)}</option>`))
    .join("");

  return `
    <select data-action="phase-change" data-id="${item.id}" class="max-w-[210px] px-2 py-1 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-600">
      ${options}
    </select>
  `;
}

function renderTableView(items) {
  if (items.length === 0) {
    return `<div class="text-center py-12 text-stone-500 dark:text-stone-400 text-sm">Nenhum item encontrado.</div>`;
  }

  return `
    <div class="overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800">
      <table class="w-full text-left border-collapse text-sm">
        <thead class="bg-stone-100 dark:bg-stone-900/70 text-xs text-stone-600 dark:text-stone-300 uppercase">
          <tr>
            <th class="py-2.5 px-3">Item</th>
            <th class="py-2.5 px-3">Área</th>
            <th class="py-2.5 px-3">Fase</th>
            <th class="py-2.5 px-3 text-center">Qtd</th>
            <th class="py-2.5 px-3">Valor</th>
            <th class="py-2.5 px-3">Status</th>
            <th class="py-2.5 px-3 text-right">Ações</th>
          </tr>
        </thead>
        <tbody>
          ${items.map(item => {
            const aClass = getAreaClass(item.area);
            const priceText = Number(item.price) > 0 ? formatCurrency(item.price) : "—";
            const notesHtml = item.notes ? `<div class="text-xs text-stone-500 dark:text-stone-400 mt-0.5">${escapeHtml(item.notes)}</div>` : "";
            return `
              <tr class="${aClass} border-t border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800/70">
                <td class="area-row-cell py-2.5 px-3">
                  <div class="font-medium">${escapeHtml(item.name)}</div>
                  ${notesHtml}
                </td>
                <td class="py-2.5 px-3 whitespace-nowrap"><span class="atag ${aClass}">${escapeHtml(item.area)}</span></td>
                <td class="py-2.5 px-3">${renderPhaseSelectInline(item)}</td>
                <td class="py-2.5 px-3 text-center text-sm">${item.qty}</td>
                <td class="py-2.5 px-3 whitespace-nowrap font-medium text-sm">${priceText}</td>
                <td class="py-2.5 px-3 whitespace-nowrap">${renderStatusButton(item)}</td>
                <td class="py-2.5 px-3 whitespace-nowrap">${renderActions(item)}</td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderPhasesView(items) {
  if (items.length === 0) {
    return `<div class="text-center py-12 text-stone-500 dark:text-stone-400 text-sm">Nenhum item encontrado.</div>`;
  }

  const sections = [
    ...FASES.map(f => ({ title: f, key: f, optional: false })),
    { title: "Sem fase definida", key: "", optional: true }
  ];

  return `<div class="space-y-4">${sections.map(sec => {
    const secItems = items.filter(i => (i.phase || "") === sec.key);
    if (sec.optional && secItems.length === 0) return "";
    const boughtCount = secItems.filter(i => i.bought).length;
    const missingSum = secItems.filter(i => !i.bought).reduce((acc, i) => acc + (Number(i.price) || 0), 0);
    const sortedItems = [...secItems].sort((a, b) => Number(a.bought) - Number(b.bought));

    const bodyHtml = sortedItems.length === 0
      ? `<div class="p-4 text-sm text-stone-500 dark:text-stone-400">Nenhum item nesta fase.</div>`
      : sortedItems.map(item => {
          const aClass = getAreaClass(item.area);
          const qtyBadge = item.qty > 1 ? ` <span class="text-stone-400 dark:text-stone-500">×${item.qty}</span>` : "";
          const nameClass = item.bought ? "line-through text-stone-400 dark:text-stone-500" : "font-medium";
          const priceText = Number(item.price) > 0 ? formatCurrency(item.price) : "—";
          return `
            <div class="${aClass} area-phase-row flex flex-wrap items-center justify-between gap-2 p-3 border-t border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800">
              <div class="flex flex-wrap items-center gap-2 min-w-[200px] flex-1">
                <span class="${nameClass} text-sm">${escapeHtml(item.name)}${qtyBadge}</span>
                <span class="atag ${aClass}">${escapeHtml(item.area)}</span>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-semibold text-sm min-w-[85px] text-right">${priceText}</span>
                ${renderStatusButton(item)}
                ${renderPhaseSelectInline(item)}
                ${renderActions(item)}
              </div>
            </div>
          `;
        }).join("");

    return `
      <div class="rounded-xl overflow-hidden border border-stone-200 dark:border-stone-700">
        <div class="bg-stone-100 dark:bg-stone-800/90 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <h3 class="font-semibold text-sm">${escapeHtml(sec.title)}</h3>
          <span class="text-xs text-stone-600 dark:text-stone-300">${boughtCount} de ${secItems.length} comprados · falta ${formatCurrency(missingSum)}</span>
        </div>
        <div>${bodyHtml}</div>
      </div>
    `;
  }).join("")}</div>`;
}

function render() {
  renderHeader();
  renderSummary();
  renderAreaChips();
  updateViewButtons();

  const filtered = getFilteredItems();
  const mainEl = document.getElementById("main-content");
  if (state.view === "table") mainEl.innerHTML = renderTableView(filtered);
  else if (state.view === "phases") mainEl.innerHTML = renderPhasesView(filtered);
  else mainEl.innerHTML = renderCardsView(filtered);

  if (window.lucide) lucide.createIcons();
}

function openHouseModal() {
  document.getElementById("house-couple").value = state.info.couple || "";
  document.getElementById("house-apt").value = state.info.apartment || "";
  document.getElementById("house-date").value = state.info.entryDate || "";
  document.getElementById("house-style").value = state.info.style || "";
  document.getElementById("house-colors").value = state.info.colors || "";
  const modal = document.getElementById("modal-house");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeHouseModal() {
  const modal = document.getElementById("modal-house");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function populateItemModalSelects() {
  document.getElementById("item-area").innerHTML = AREAS.map(a => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join("");
  document.getElementById("item-phase").innerHTML = `<option value="">Sem fase definida</option>` +
    FASES.map(f => `<option value="${escapeHtml(f)}">${escapeHtml(f)}</option>`).join("");
}

function openItemModal(item = null) {
  populateItemModalSelects();
  const titleEl = document.getElementById("modal-item-title");
  const previewWrap = document.getElementById("item-photo-preview-wrap");
  const previewImg = document.getElementById("item-photo-preview");
  const fileInput = document.getElementById("item-photo");
  fileInput.value = "";
  removePhotoFlag = false;

  if (item) {
    titleEl.textContent = "Editar item";
    document.getElementById("item-id").value = item.id;
    document.getElementById("item-name").value = item.name;
    document.getElementById("item-area").value = item.area;
    document.getElementById("item-status").value = item.bought ? "1" : "0";
    document.getElementById("item-qty").value = item.qty || 1;
    document.getElementById("item-price").value = item.price || 0;
    document.getElementById("item-phase").value = item.phase || "";
    document.getElementById("item-link").value = item.link || "";
    document.getElementById("item-notes").value = item.notes || "";
    currentEditingPhoto = item.photo || "";
    if (currentEditingPhoto) {
      previewImg.src = currentEditingPhoto;
      previewWrap.classList.remove("hidden");
      previewWrap.classList.add("flex");
    } else {
      previewWrap.classList.add("hidden");
      previewWrap.classList.remove("flex");
    }
  } else {
    titleEl.textContent = "Novo item";
    document.getElementById("item-id").value = "";
    document.getElementById("item-name").value = "";
    document.getElementById("item-area").value = filters.area || AREAS[0];
    document.getElementById("item-status").value = "0";
    document.getElementById("item-qty").value = "1";
    document.getElementById("item-price").value = "0";
    document.getElementById("item-phase").value = (filters.phase && filters.phase !== "__none__") ? filters.phase : "";
    document.getElementById("item-link").value = "";
    document.getElementById("item-notes").value = "";
    currentEditingPhoto = "";
    previewWrap.classList.add("hidden");
    previewWrap.classList.remove("flex");
  }

  const modal = document.getElementById("modal-item");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.getElementById("item-name").focus();
}

function closeItemModal() {
  const modal = document.getElementById("modal-item");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function resizeImageToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const MAX_SIZE = 480;
        let { width, height } = img;
        if (width > MAX_SIZE || height > MAX_SIZE) {
          if (width > height) {
            height = Math.round((height * MAX_SIZE) / width);
            width = MAX_SIZE;
          } else {
            width = Math.round((width * MAX_SIZE) / height);
            height = MAX_SIZE;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.75));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

document.getElementById("btn-edit-house").addEventListener("click", openHouseModal);
document.getElementById("btn-cancel-house").addEventListener("click", closeHouseModal);
document.getElementById("modal-house").addEventListener("click", (e) => { if (e.target.id === "modal-house") closeHouseModal(); });

document.getElementById("form-house").addEventListener("submit", (e) => {
  e.preventDefault();
  state.info = {
    couple: document.getElementById("house-couple").value,
    apartment: document.getElementById("house-apt").value,
    entryDate: document.getElementById("house-date").value,
    style: document.getElementById("house-style").value,
    colors: document.getElementById("house-colors").value
  };
  saveState();
  closeHouseModal();
  render();
});

document.getElementById("btn-new-item").addEventListener("click", () => openItemModal(null));
document.getElementById("btn-cancel-item").addEventListener("click", closeItemModal);
document.getElementById("modal-item").addEventListener("click", (e) => { if (e.target.id === "modal-item") closeItemModal(); });

document.getElementById("btn-remove-photo").addEventListener("click", () => {
  removePhotoFlag = true;
  currentEditingPhoto = "";
  document.getElementById("item-photo").value = "";
  const wrap = document.getElementById("item-photo-preview-wrap");
  wrap.classList.add("hidden");
  wrap.classList.remove("flex");
});

document.getElementById("form-item").addEventListener("submit", async (e) => {
  e.preventDefault();
  const nameInput = document.getElementById("item-name");
  const name = nameInput.value.trim();
  if (!name) { nameInput.focus(); return; }

  const id = document.getElementById("item-id").value;
  const area = document.getElementById("item-area").value;
  const bought = document.getElementById("item-status").value === "1";
  const qty = Math.max(1, parseInt(document.getElementById("item-qty").value, 10) || 1);
  const price = Math.max(0, parseFloat(document.getElementById("item-price").value) || 0);
  const phase = document.getElementById("item-phase").value;
  const link = document.getElementById("item-link").value.trim();
  const notes = document.getElementById("item-notes").value.trim();
  const fileInput = document.getElementById("item-photo");

  let photo = removePhotoFlag ? "" : currentEditingPhoto;
  if (fileInput.files && fileInput.files[0]) {
    try { photo = await resizeImageToBase64(fileInput.files[0]); } catch (err) { console.error(err); }
  }

  if (id) {
    const idx = state.items.findIndex(i => i.id === id);
    if (idx !== -1) state.items[idx] = { ...state.items[idx], name, area, bought, qty, price, phase, link, notes, photo };
  } else {
    state.items.unshift({ id: generateId(), name, area, bought, qty, price, phase, link, notes, photo });
  }

  saveState();
  closeItemModal();
  render();
});

document.getElementById("area-chips").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-chip-area]");
  if (!btn) return;
  const area = btn.dataset.chipArea;
  filters.area = filters.area === area ? "" : area;
  document.getElementById("filter-area").value = filters.area;
  render();
});

document.getElementById("filter-search").addEventListener("input", (e) => { filters.search = e.target.value; render(); });
document.getElementById("filter-area").addEventListener("change", (e) => { filters.area = e.target.value; render(); });
document.getElementById("filter-status").addEventListener("change", (e) => { filters.status = e.target.value; render(); });
document.getElementById("filter-phase").addEventListener("change", (e) => { filters.phase = e.target.value; render(); });

document.querySelectorAll(".view-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    state.view = btn.dataset.view;
    saveState();
    render();
  });
});

document.getElementById("main-content").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const { action, id } = btn.dataset;
  const item = state.items.find(i => i.id === id);
  if (!item) return;

  if (action === "toggle") {
    item.bought = !item.bought;
    saveState();
    render();
  } else if (action === "edit") {
    openItemModal(item);
  } else if (action === "delete") {
    if (confirmDeleteId === id) {
      clearTimeout(confirmDeleteTimer);
      confirmDeleteId = null;
      state.items = state.items.filter(i => i.id !== id);
      saveState();
      render();
    } else {
      clearTimeout(confirmDeleteTimer);
      confirmDeleteId = id;
      render();
      confirmDeleteTimer = setTimeout(() => { confirmDeleteId = null; render(); }, 3000);
    }
  }
});

document.getElementById("main-content").addEventListener("change", (e) => {
  const sel = e.target.closest("[data-action='phase-change']");
  if (!sel) return;
  const item = state.items.find(i => i.id === sel.dataset.id);
  if (!item) return;
  item.phase = sel.value;
  saveState();
  render();
});

loadLocalState();
populateFilterSelects();
render();
startRealtimeSync();
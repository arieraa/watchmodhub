// ============================================================
// WATCHMODHUB — SITE LOGIC
// No need to edit this file: products, prices and links live in
// data.js. This file draws the builder, remembers your choices,
// checks compatibility and keeps the summary up to date.
// ============================================================

const LANG = document.documentElement.lang === 'es' ? 'es' : 'en';

const STRINGS = {
  en: {
    labels: { movement: 'Movement', kit: 'Case kit', dial: 'Dial', hands: 'Hands' },
    sub: {
      movement: 'The engine. Start here: it decides which parts fit.',
      kit: 'Case, bezel and strap, sold together.',
      dial: 'The face of your watch.',
      hands: 'Hour, minute and seconds hands.'
    },
    available: n => `${n} options`,
    select: 'Select', selected: 'Selected', remove: 'Remove',
    buy: 'Buy on AliExpress', soon: 'Link coming soon',
    fits: 'Fits your movement', noFit: m => `Doesn't fit the ${m}`,
    notChosen: 'Not chosen yet',
    total: 'Estimated total', ok: 'All your parts fit together.',
    pickMovement: 'Pick a movement first so we can check what fits.',
    warn: (cat, name, m) => `${cat}: “${name}” doesn't fit the ${m}.`,
    share: 'Copy link to this build', copied: 'Link copied!',
    reset: 'Start over', progress: (a, b) => `${a} of ${b} parts`,
    viewSummary: 'View build', size: (d, l) => `${d}mm case · ${l}mm strap`,
    preview: 'Illustration. Real parts may vary slightly.',
    toolsTitle: 'Tools you will need', toolsSub: 'Not optional if you have never done this. Cheap, and they save your dial from scratches.'
  },
  es: {
    labels: { movement: 'Movimiento', kit: 'Kit de caja', dial: 'Esfera', hands: 'Agujas' },
    sub: {
      movement: 'El motor. Empieza aquí: decide qué piezas encajan.',
      kit: 'Caja, bisel y correa, se venden juntos.',
      dial: 'La cara de tu reloj.',
      hands: 'Agujas de horas, minutos y segundos.'
    },
    available: n => `${n} opciones`,
    select: 'Elegir', selected: 'Elegido', remove: 'Quitar',
    buy: 'Comprar en AliExpress', soon: 'Enlace próximamente',
    fits: 'Encaja con tu movimiento', noFit: m => `No encaja con el ${m}`,
    notChosen: 'Sin elegir',
    total: 'Total estimado', ok: 'Todas tus piezas encajan entre sí.',
    pickMovement: 'Elige primero un movimiento para comprobar qué encaja.',
    warn: (cat, name, m) => `${cat}: “${name}” no encaja con el ${m}.`,
    share: 'Copiar enlace de este diseño', copied: '¡Enlace copiado!',
    reset: 'Empezar de nuevo', progress: (a, b) => `${a} de ${b} piezas`,
    viewSummary: 'Ver diseño', size: (d, l) => `Caja ${d}mm · correa ${l}mm`,
    preview: 'Ilustración. Las piezas reales pueden variar un poco.',
    toolsTitle: 'Herramientas que necesitarás', toolsSub: 'Imprescindibles si nunca lo has hecho. Son baratas y evitan rayar la esfera.'
  }
};
const T = STRINGS[LANG];

// ---------- helpers ----------
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nameOf = p => (LANG === 'es' && p.nameEs) ? p.nameEs : p.name;
const noteOf = p => (LANG === 'es' && p.noteEs) ? p.noteEs : (p.note || '');
const hasLink = p => typeof p.buyLink === 'string' && /^https?:\/\//.test(p.buyLink) && !/PLACEHOLDER/i.test(p.buyLink);
const cur = (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.currency) || '€';
function formatPrice(n) {
  const s = n.toFixed(2);
  return LANG === 'es' ? s.replace('.', ',') + ' ' + cur : cur + s;
}
function findPart(cat, id) { return PARTS[cat].find(p => p.id === id) || null; }
function art(cat, part) {
  if (part.img) return `<img src="${esc(part.img)}" alt="${esc(nameOf(part))}" loading="lazy" width="400" height="400">`;
  return WatchArt.partArt(cat, part);
}
function buyButton(part, cls) {
  return hasLink(part)
    ? `<a class="${cls}" href="${esc(part.buyLink)}" target="_blank" rel="noopener sponsored nofollow">${T.buy} ↗</a>`
    : `<span class="${cls} is-soon" aria-disabled="true">${T.soon}</span>`;
}

// ---------- state (also stored in the URL so builds can be shared) ----------
const URL_KEYS = { movement: 'mov', kit: 'kit', dial: 'dial', hands: 'hands' };
const selection = { movement: null, kit: null, dial: null, hands: null };
(function loadFromUrl() {
  const q = new URLSearchParams(location.search);
  CATEGORY_ORDER.forEach(cat => {
    const id = q.get(URL_KEYS[cat]);
    if (id && findPart(cat, id)) selection[cat] = id;
  });
})();
function saveToUrl() {
  const q = new URLSearchParams();
  CATEGORY_ORDER.forEach(cat => { if (selection[cat]) q.set(URL_KEYS[cat], selection[cat]); });
  const s = q.toString();
  history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
}

// ---------- compatibility engine ----------
function currentMovement() { return selection.movement ? findPart('movement', selection.movement) : null; }
function checkCompatibility(cat, part) {
  const mov = currentMovement();
  if (cat !== 'movement' && mov && !part.fitsMovementFamily.includes(mov.family)) {
    return { ok: false, reason: T.noFit(nameOf(mov)) };
  }
  return { ok: true, known: cat !== 'movement' && !!mov };
}
function getWarnings() {
  const mov = currentMovement();
  if (!mov) return [];
  return CATEGORY_ORDER.filter(c => c !== 'movement' && selection[c])
    .map(c => ({ c, p: findPart(c, selection[c]) }))
    .filter(({ c, p }) => !checkCompatibility(c, p).ok)
    .map(({ c, p }) => T.warn(T.labels[c], nameOf(p), nameOf(mov)));
}

// ---------- rendering ----------
function selectPart(cat, id) {
  selection[cat] = selection[cat] === id ? null : id;
  saveToUrl();
  renderAll();
}

function renderCategories() {
  const root = document.getElementById('categories');
  root.innerHTML = CATEGORY_ORDER.map((cat, i) => `
    <section class="category" id="cat-${cat}" aria-labelledby="h-${cat}">
      <header class="category-heading">
        <span class="idx">${String(i + 1).padStart(2, '0')}</span>
        <div><h2 id="h-${cat}">${T.labels[cat]}</h2><p>${T.sub[cat]}</p></div>
        <span class="hint">${T.available(PARTS[cat].length)}</span>
      </header>
      <div class="parts-grid">
        ${PARTS[cat].map(part => partCard(cat, part)).join('')}
      </div>
    </section>`).join('');
}

function partCard(cat, part) {
  const sel = selection[cat] === part.id;
  const compat = checkCompatibility(cat, part);
  const flag = !compat.ok ? `<div class="flag warn">⚠ ${esc(compat.reason)}</div>`
    : compat.known ? `<div class="flag ok">✓ ${T.fits}</div>` : '';
  const size = cat === 'kit' && part.diameter ? `<div class="meta">${T.size(part.diameter, part.lugWidth)}</div>` : '';
  return `
    <article class="part-card${sel ? ' is-selected' : ''}${!compat.ok && !sel ? ' is-incompatible' : ''}">
      <button class="swatch" type="button" data-cat="${cat}" data-id="${esc(part.id)}" aria-pressed="${sel}" aria-label="${T.select}: ${esc(nameOf(part))}">
        ${art(cat, part)}
        ${sel ? `<span class="selected-badge">${T.selected}</span>` : ''}
      </button>
      <h3 class="name">${esc(nameOf(part))}</h3>
      ${size}
      <p class="note">${esc(noteOf(part))}</p>
      <div class="price">≈ ${formatPrice(part.price)}</div>
      ${flag}
      <div class="actions">
        <button class="btn-select${sel ? ' is-active' : ''}" type="button" data-cat="${cat}" data-id="${esc(part.id)}">${sel ? T.remove : T.select}</button>
        ${buyButton(part, 'btn-buy')}
      </div>
    </article>`;
}

function renderStage() {
  const sel = {};
  CATEGORY_ORDER.forEach(c => { sel[c] = selection[c] ? findPart(c, selection[c]) : null; });
  document.getElementById('stage-watch').innerHTML = WatchArt.watch(sel);
}

function renderSummary() {
  let total = 0, chosen = 0;
  document.getElementById('spec-rows').innerHTML = CATEGORY_ORDER.map(cat => {
    const p = selection[cat] ? findPart(cat, selection[cat]) : null;
    if (p) { total += p.price; chosen++; }
    return `<li class="spec-row">
      <a class="label" href="#cat-${cat}">${T.labels[cat]}</a>
      <span class="value${p ? '' : ' empty'}">${p ? esc(nameOf(p)) : T.notChosen}</span>
      ${p ? `<span class="row-price">${formatPrice(p.price)}</span>${buyButton(p, 'row-buy')}` : ''}
    </li>`;
  }).join('');
  document.getElementById('spec-total').textContent = formatPrice(total);

  const warnings = getWarnings();
  const box = document.getElementById('compat-warnings');
  if (warnings.length) box.innerHTML = warnings.map(w => `<div class="warn-item">⚠ ${esc(w)}</div>`).join('');
  else if (chosen && !selection.movement) box.innerHTML = `<div class="info-item">${T.pickMovement}</div>`;
  else if (chosen > 1) box.innerHTML = `<div class="all-ok">✓ ${T.ok}</div>`;
  else box.innerHTML = '';

  const n = CATEGORY_ORDER.length;
  document.querySelectorAll('[data-progress-text]').forEach(el => { el.textContent = T.progress(chosen, n); });
  document.querySelectorAll('[data-progress-fill]').forEach(el => { el.style.width = `${(chosen / n) * 100}%`; });
  document.querySelectorAll('[data-total]').forEach(el => { el.textContent = formatPrice(total); });
}

function renderTools() {
  const el = document.getElementById('tools');
  if (!el || typeof TOOLS === 'undefined' || !TOOLS.length) return;
  el.innerHTML = `
    <header class="category-heading"><span class="idx">+</span>
      <div><h2>${T.toolsTitle}</h2><p>${T.toolsSub}</p></div></header>
    <ul class="tool-list">${TOOLS.map(t => `
      <li><div><strong>${esc(nameOf(t))}</strong><span>${esc(noteOf(t))}</span></div>
      <span class="price">≈ ${formatPrice(t.price)}</span>${buyButton(t, 'btn-buy')}</li>`).join('')}
    </ul>`;
}

function renderAll() {
  renderCategories();
  renderStage();
  renderSummary();
}

// ---------- events ----------
document.getElementById('categories').addEventListener('click', e => {
  const b = e.target.closest('[data-cat][data-id]');
  if (b) selectPart(b.dataset.cat, b.dataset.id);
});
document.getElementById('btn-reset').addEventListener('click', () => {
  CATEGORY_ORDER.forEach(c => { selection[c] = null; });
  saveToUrl(); renderAll();
});
document.getElementById('btn-share').addEventListener('click', async e => {
  const btn = e.currentTarget;
  try { await navigator.clipboard.writeText(location.href); }
  catch (_) { window.prompt('', location.href); return; }
  btn.textContent = T.copied;
  setTimeout(() => { btn.textContent = T.share; }, 1800);
});
document.getElementById('btn-share').textContent = T.share;
document.getElementById('btn-reset').textContent = T.reset;
document.getElementById('stage-note').textContent = T.preview;
document.getElementById('total-label').textContent = T.total;
document.querySelectorAll('[data-view-summary]').forEach(el => { el.textContent = T.viewSummary; });

renderAll();
renderTools();

// Mobile: show the floating summary bar only once the summary card is off screen
const summaryEl = document.getElementById('summary');
if (summaryEl && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => document.body.classList.toggle('show-mobile-bar', !e.isIntersecting))
    .observe(summaryEl);
}

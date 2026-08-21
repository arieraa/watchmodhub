// ============================================================
// WATCHMODHUB — LÓGICA DE LA WEB
// ============================================================
// No necesitas editar este archivo para cambiar productos o
// precios — eso se hace en data.js. Este archivo solo:
//   1. Dibuja las tarjetas de cada pieza
//   2. Recuerda qué has seleccionado
//   3. Comprueba si las piezas encajan entre sí
//   4. Actualiza la "ficha técnica" de la derecha
//
// Si algún día quieres tocar cómo funciona la compatibilidad,
// busca la sección "MOTOR DE COMPATIBILIDAD" más abajo.
// ============================================================

// Aquí guardamos qué pieza está elegida en cada categoría.
// Al principio todo está vacío (null = nada elegido todavía).
const selection = {
  movement: null,
  kit: null,
  dial: null,
  hands: null
};

function formatPrice(n) {
  return n.toFixed(2).replace('.', ',') + ' €';
}

function findPart(category, id) {
  return PARTS[category].find(p => p.id === id) || null;
}

// ------------------------------------------------------------
// MOTOR DE COMPATIBILIDAD
// ------------------------------------------------------------
// Devuelve { ok: true/false, reason: 'texto explicando por qué' }
// para una pieza dada, comparándola con el movimiento elegido.
// Como el kit de caja ya viene con bisel y correa a juego, solo
// hace falta comprobar la familia de movimiento en las 3
// categorías que dependen de él: kit, esfera y agujas.
function checkCompatibility(category, part) {
  const mov = selection.movement ? findPart('movement', selection.movement) : null;

  if ((category === 'kit' || category === 'dial' || category === 'hands') && mov) {
    if (!part.fitsMovementFamily.includes(mov.family)) {
      return { ok: false, reason: `No encaja con ${mov.name}` };
    }
  }

  return { ok: true, reason: '' };
}

// Recorre TODA la selección actual y devuelve una lista de
// conflictos en texto plano, para mostrarla en la ficha técnica.
function getAllWarnings() {
  const warnings = [];
  CATEGORY_ORDER.forEach(cat => {
    const id = selection[cat];
    if (!id) return;
    const part = findPart(cat, id);
    const result = checkCompatibility(cat, part);
    if (!result.ok) {
      warnings.push(`${CATEGORY_LABELS[cat]} · ${part.name}: ${result.reason}`);
    }
  });
  return warnings;
}

// ------------------------------------------------------------
// CABECERA Y BARRA DE PROGRESO
// ------------------------------------------------------------

function renderHero() {
  document.getElementById('brand-name').textContent = SITE_CONFIG.brandName;
  document.getElementById('brand-tagline').textContent = SITE_CONFIG.tagline;
  document.getElementById('hero-kicker').textContent = SITE_CONFIG.heroKicker;
  document.getElementById('hero-title').textContent = SITE_CONFIG.heroTitle;
  document.getElementById('hero-body').textContent = SITE_CONFIG.heroBody;
  document.title = SITE_CONFIG.brandName + ' — Configurador de relojes personalizados';
}

function renderProgress() {
  const total = CATEGORY_ORDER.length;
  const chosen = CATEGORY_ORDER.filter(cat => selection[cat]).length;
  document.getElementById('progress-count').textContent = `${chosen} / ${total}`;
  document.getElementById('progress-fill').style.width = `${(chosen / total) * 100}%`;
}

// ------------------------------------------------------------
// RENDERIZADO
// ------------------------------------------------------------

function selectPart(category, id) {
  // Si ya estaba elegida, al pulsar otra vez la deseleccionamos
  selection[category] = (selection[category] === id) ? null : id;
  renderAll();
}

function renderCategories() {
  const container = document.getElementById('categories');
  container.innerHTML = '';

  CATEGORY_ORDER.forEach((cat, index) => {
    const section = document.createElement('section');
    section.className = 'category';

    const heading = document.createElement('div');
    heading.className = 'category-heading';
    heading.innerHTML = `
      <span class="idx">${String(index + 1).padStart(2, '0')}</span>
      <h2>${CATEGORY_LABELS[cat]}</h2>
      <span class="hint">${PARTS[cat].length} disponibles</span>
    `;
    section.appendChild(heading);

    const grid = document.createElement('div');
    grid.className = 'parts-grid';

    PARTS[cat].forEach(part => {
      const isSelected = selection[cat] === part.id;
      const compat = checkCompatibility(cat, part);

      const card = document.createElement('div');
      card.className = 'part-card';
      if (isSelected) card.classList.add('is-selected');
      if (!compat.ok && !isSelected) card.classList.add('is-incompatible');

      const flagHtml = compat.ok
        ? `<div class="flag ok">✓ compatible</div>`
        : `<div class="flag warn">⚠ ${compat.reason}</div>`;

      card.innerHTML = `
        <div class="img-wrap">
          <img src="${part.img}" alt="${part.name}" loading="lazy">
          ${isSelected ? '<span class="selected-badge">Elegido</span>' : ''}
        </div>
        <div class="name">${part.name}</div>
        <div class="price">${formatPrice(part.price)}</div>
        ${flagHtml}
        <div class="actions">
          <button class="btn-select ${isSelected ? 'is-active' : ''}" data-cat="${cat}" data-id="${part.id}">
            ${isSelected ? 'Quitar' : 'Elegir'}
          </button>
          <a class="btn btn-buy" href="${part.buyLink}" target="_blank" rel="noopener sponsored">Comprar</a>
        </div>
      `;

      grid.appendChild(card);
    });

    section.appendChild(grid);
    container.appendChild(section);
  });

  // Conectamos los botones "Elegir / Quitar" ahora que existen en el DOM
  container.querySelectorAll('.btn-select').forEach(btn => {
    btn.addEventListener('click', () => {
      selectPart(btn.dataset.cat, btn.dataset.id);
    });
  });
}

function renderSpecSheet() {
  const rowsEl = document.getElementById('spec-rows');
  const totalEl = document.getElementById('spec-total');
  const warningsEl = document.getElementById('compat-warnings');

  rowsEl.innerHTML = '';
  let total = 0;

  CATEGORY_ORDER.forEach(cat => {
    const id = selection[cat];
    const part = id ? findPart(cat, id) : null;
    if (part) total += part.price;

    const row = document.createElement('div');
    row.className = 'spec-row';
    row.innerHTML = `
      <span class="label">${CATEGORY_LABELS[cat]}</span>
      <span class="value ${part ? '' : 'empty'}">${part ? part.name : '— sin elegir —'}</span>
    `;
    rowsEl.appendChild(row);
  });

  totalEl.textContent = formatPrice(total);

  const warnings = getAllWarnings();
  if (warnings.length === 0) {
    const anySelected = CATEGORY_ORDER.some(cat => selection[cat]);
    warningsEl.innerHTML = anySelected
      ? `<div class="all-ok">✓ Todas las piezas elegidas son compatibles entre sí</div>`
      : '';
  } else {
    warningsEl.innerHTML = warnings
      .map(w => `<div class="warn-item">⚠ ${w}</div>`)
      .join('');
  }
}

function renderAll() {
  renderCategories();
  renderSpecSheet();
  renderProgress();
}

// Arrancamos la web
renderHero();
renderAll();

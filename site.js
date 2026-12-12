// ============================================================
// WATCHMODHUB — SHARED PAGE SCRIPT (no need to edit)
// Fills in contact details, the year, the animated hero watch
// and the featured builds on the home page.
// ============================================================
(function () {
  const es = document.documentElement.lang === 'es';
  const cfg = typeof SITE_CONFIG !== 'undefined' ? SITE_CONFIG : {};

  document.querySelectorAll('[data-brand]').forEach(el => { el.textContent = cfg.brandName || 'WatchModHub'; });
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
  document.querySelectorAll('[data-contact-email]').forEach(el => {
    if (cfg.contactEmail) {
      const a = document.createElement('a');
      a.href = 'mailto:' + cfg.contactEmail;
      a.textContent = cfg.contactEmail;
      el.replaceChildren(a);
    }
  });
  document.querySelectorAll('[data-owner]').forEach(el => { if (cfg.ownerName) el.textContent = cfg.ownerName; });

  // Mobile menu
  const toggle = document.querySelector('.nav-toggle');
  if (toggle) toggle.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', open);
  });

  // Fade sections in as they scroll into view
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else revealEls.forEach(el => el.classList.add('is-visible'));

  if (typeof PARTS === 'undefined' || typeof WatchArt === 'undefined') return;
  const pick = (cat, id) => PARTS[cat].find(p => p.id === id) || null;
  const builds = (typeof FEATURED_BUILDS !== 'undefined' ? FEATURED_BUILDS : []).map(b => ({
    b, sel: { movement: pick('movement', b.movement), kit: pick('kit', b.kit), dial: pick('dial', b.dial), hands: pick('hands', b.hands) }
  }));

  // Featured builds
  const grid = document.getElementById('featured-builds');
  if (grid) {
    const base = grid.dataset.builder || 'builder.html';
    grid.innerHTML = builds.map(({ b, sel }) => {
      const q = new URLSearchParams({ mov: b.movement, kit: b.kit, dial: b.dial, hands: b.hands });
      const total = Object.values(sel).reduce((s, p) => s + (p ? p.price : 0), 0);
      const price = es ? total.toFixed(0) + ' €' : '€' + total.toFixed(0);
      const name = es && b.nameEs ? b.nameEs : b.name;
      return `<a class="build-card" href="${base}?${q}">
        <div class="build-art">${WatchArt.watch(sel, name)}</div>
        <h3>${name}</h3>
        <p>${es ? 'Desde' : 'From'} ≈ ${price} ${es ? 'en piezas' : 'in parts'}</p>
        <span class="link-arrow">${es ? 'Abrir este diseño' : 'Open this build'} →</span>
      </a>`;
    }).join('');
  }

  // Animated hero watch: cycles through the featured builds
  const hero = document.getElementById('hero-watch');
  if (hero && builds.length) {
    let i = 0;
    const show = () => {
      hero.classList.remove('is-in');
      setTimeout(() => {
        hero.innerHTML = WatchArt.watch(builds[i].sel, builds[i].b.name);
        hero.classList.add('is-in');
        i = (i + 1) % builds.length;
      }, 350);
    };
    show();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(show, 4200);
  }
})();

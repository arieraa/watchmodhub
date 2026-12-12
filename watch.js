// ============================================================
// WATCHMODHUB — WATCH ILLUSTRATIONS
// Draws the live watch preview and the part illustrations as
// SVG, using the "look" values in data.js. No need to edit.
// ============================================================

const WatchArt = (() => {
  let uid = 0;
  const C = 200; // centre of the 400x400 canvas

  const polar = (r, deg) => {
    const a = (deg - 90) * Math.PI / 180;
    return [C + r * Math.cos(a), C + r * Math.sin(a)];
  };
  const f = n => n.toFixed(1);

  // ---------- strap ----------
  function strap(kit, extra) {
    const w = (kit.lugWidth || 20) * 4.6;
    const col = extra && extra.look ? extra.look.color : kit.look.strap;
    return `
      <rect x="${f(C - w / 2)}" y="-10" width="${f(w)}" height="150" rx="10" fill="${col}"/>
      <rect x="${f(C - w / 2)}" y="260" width="${f(w)}" height="150" rx="10" fill="${col}"/>
      <rect x="${f(C - w / 2)}" y="-10" width="${f(w)}" height="150" rx="10" fill="url(#strapShade${uid})" opacity=".55"/>
      <rect x="${f(C - w / 2)}" y="260" width="${f(w)}" height="150" rx="10" fill="url(#strapShade${uid})" opacity=".55"/>`;
  }

  // ---------- case + bezel ----------
  function caseBody(kit) {
    const { shape, steel, bezel } = kit.look;
    const lugW = (kit.lugWidth || 20) * 4.6 + 22;
    let out = '';
    // lugs
    out += `<g fill="${steel}">
      <rect x="${f(C - lugW / 2)}" y="42" width="22" height="80" rx="8"/>
      <rect x="${f(C + lugW / 2 - 22)}" y="42" width="22" height="80" rx="8"/>
      <rect x="${f(C - lugW / 2)}" y="278" width="22" height="80" rx="8"/>
      <rect x="${f(C + lugW / 2 - 22)}" y="278" width="22" height="80" rx="8"/></g>`;
    // crown
    out += `<rect x="${shape === 'dress' ? 334 : 346}" y="184" width="26" height="32" rx="6" fill="${steel}"/>
            <rect x="${shape === 'dress' ? 336 : 348}" y="184" width="22" height="32" rx="6" fill="url(#crown${uid})" opacity=".5"/>`;
    if (shape === 'cushion') {
      out += `<rect x="52" y="52" width="296" height="296" rx="96" fill="${steel}"/>
              <rect x="52" y="52" width="296" height="296" rx="96" fill="url(#metal${uid})"/>`;
    } else {
      const r = shape === 'dress' ? 138 : 152;
      out += `<circle cx="${C}" cy="${C}" r="${r}" fill="${steel}"/>
              <circle cx="${C}" cy="${C}" r="${r}" fill="url(#metal${uid})"/>`;
    }
    // bezel
    if (shape === 'diver' || shape === 'cushion') {
      const ro = shape === 'cushion' ? 134 : 142;
      const ri = 112;
      out += `<circle cx="${C}" cy="${C}" r="${ro}" fill="${bezel}"/>`;
      for (let m = 0; m < 60; m++) {
        if (m === 0) continue;
        const deg = m * 6;
        const long = m % 5 === 0;
        const showBars = m <= 15;
        if (!long && !showBars) continue;
        const [x1, y1] = polar(ro - 5, deg);
        const [x2, y2] = polar(ro - (long ? 17 : 11), deg);
        out += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="#e9e6dc" stroke-width="${long ? 3 : 1.6}" stroke-linecap="round" opacity=".9"/>`;
      }
      [10, 20, 30, 40, 50].forEach(n => {
        const [x, y] = polar(ro - 15, n * 6);
        out += `<text x="${f(x)}" y="${f(y)}" font-size="15" font-family="Inter, sans-serif" font-weight="600" fill="#e9e6dc" text-anchor="middle" dominant-baseline="central" transform="rotate(${n * 6} ${f(x)} ${f(y)})">${n}</text>`;
      });
      const [tx, ty] = polar(ro - 10, 0);
      out += `<path d="M ${f(tx - 9)} ${f(ty - 7)} L ${f(tx + 9)} ${f(ty - 7)} L ${f(tx)} ${f(ty + 10)} Z" fill="#e9e6dc"/>
              <circle cx="${f(tx)}" cy="${f(ty - 1)}" r="3" fill="#d8e6c8"/>`;
      out += `<circle cx="${C}" cy="${C}" r="${ri + 3}" fill="${steel}"/>`;
    } else {
      out += `<circle cx="${C}" cy="${C}" r="128" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`;
    }
    return out;
  }

  function dialRadius(kit) {
    if (!kit) return 120;
    return kit.look.shape === 'dress' ? 124 : 112;
  }

  // ---------- dial ----------
  function dial(d, r, movement) {
    const { style, color, marker } = d.look;
    let out = `<circle cx="${C}" cy="${C}" r="${r}" fill="${color}"/>`;
    if (style === 'sunburst') {
      out += `<circle cx="${C}" cy="${C}" r="${r}" fill="url(#sun${uid})"/>`;
      let rays = '';
      for (let i = 0; i < 90; i++) {
        const [x, y] = polar(r, i * 4);
        rays += `<line x1="${C}" y1="${C}" x2="${f(x)}" y2="${f(y)}"/>`;
      }
      out += `<g stroke="#fff" stroke-opacity=".05" stroke-width="1">${rays}</g>`;
    } else {
      out += `<circle cx="${C}" cy="${C}" r="${r}" fill="url(#dialShade${uid})"/>`;
    }
    // minute track
    for (let m = 0; m < 60; m++) {
      if (m % 5 === 0) continue;
      const [x1, y1] = polar(r - 4, m * 6);
      const [x2, y2] = polar(r - 9, m * 6);
      out += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${marker}" stroke-opacity=".6" stroke-width="1.2"/>`;
    }
    // hour markers
    for (let h = 0; h < 12; h++) {
      const deg = h * 30;
      if (h === 3 && movement) continue; // date window
      if (style === 'minimal') {
        const [x1, y1] = polar(r - 14, deg);
        const [x2, y2] = polar(r - (h % 3 === 0 ? 36 : 28), deg);
        out += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${marker}" stroke-width="${h % 3 === 0 ? 4 : 2.5}" stroke-linecap="round"/>`;
      } else if (h === 0) {
        const [x, y] = polar(r - 30, 0);
        out += `<path d="M ${f(x - 13)} ${f(y - 16)} L ${f(x + 13)} ${f(y - 16)} L ${f(x)} ${f(y + 10)} Z" fill="${marker}" stroke="#000" stroke-opacity=".25"/>`;
      } else if (h % 3 === 0) {
        const [x1, y1] = polar(r - 16, deg);
        const [x2, y2] = polar(r - 42, deg);
        out += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${marker}" stroke-width="10" stroke-linecap="round"/>`;
      } else {
        const [x, y] = polar(r - 26, deg);
        out += `<circle cx="${f(x)}" cy="${f(y)}" r="${style === 'sandwich' ? 8 : 7}" fill="${marker}"/>`;
        if (style === 'sandwich') out += `<circle cx="${f(x)}" cy="${f(y)}" r="9.5" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1.5"/>`;
      }
    }
    if (movement) out += dateWindow(movement, r);
    return out;
  }

  function dateWindow(movement, r) {
    const day = movement.look && movement.look.date === 'daydate';
    const w = day ? 58 : 26;
    const x = C + r - 22 - w;
    return `<rect x="${f(x)}" y="${C - 11}" width="${w}" height="22" rx="2" fill="#f4f1ea" stroke="#000" stroke-opacity=".4"/>
      <text x="${f(x + w / 2)}" y="${C + 1}" font-size="13" font-family="Inter, sans-serif" font-weight="600" fill="#15181a" text-anchor="middle" dominant-baseline="central">${day ? 'FRI 12' : '12'}</text>`;
  }

  // ---------- hands ----------
  function hands(h, r) {
    const { style, color, accent } = h.look;
    const s = r / 112;
    const hourDeg = 304.5, minDeg = 54, secDeg = 210;
    const stroke = 'stroke="#000" stroke-opacity=".35" stroke-width="1"';
    let hour, minute;
    if (style === 'sword') {
      hour = `<path d="M ${C - 7} ${C} L ${C - 6} ${C - 50 * s} L ${C} ${C - 64 * s} L ${C + 6} ${C - 50 * s} L ${C + 7} ${C} Z" fill="${color}" ${stroke}/>`;
      minute = `<path d="M ${C - 5} ${C} L ${C - 4.5} ${C - 88 * s} L ${C} ${C - 102 * s} L ${C + 4.5} ${C - 88 * s} L ${C + 5} ${C} Z" fill="${color}" ${stroke}/>`;
    } else if (style === 'snowflake') {
      hour = `<path d="M ${C - 3} ${C} L ${C - 3} ${C - 40 * s} L ${C + 3} ${C - 40 * s} L ${C + 3} ${C} Z" fill="${color}" ${stroke}/>
              <rect x="${C - 10}" y="${f(C - 62 * s)}" width="20" height="20" rx="1.5" fill="${color}" ${stroke}/>
              <path d="M ${C - 3} ${f(C - 62 * s)} L ${C} ${f(C - 70 * s)} L ${C + 3} ${f(C - 62 * s)} Z" fill="${color}"/>`;
      minute = `<path d="M ${C - 4} ${C} L ${C - 3.5} ${C - 92 * s} L ${C} ${C - 104 * s} L ${C + 3.5} ${C - 92 * s} L ${C + 4} ${C} Z" fill="${color}" ${stroke}/>`;
    } else {
      hour = `<path d="M ${C - 3} ${C} L ${C - 2} ${C - 60 * s} L ${C} ${C - 68 * s} L ${C + 2} ${C - 60 * s} L ${C + 3} ${C} Z" fill="${color}"/>`;
      minute = `<path d="M ${C - 2.2} ${C} L ${C - 1.4} ${C - 98 * s} L ${C} ${C - 106 * s} L ${C + 1.4} ${C - 98 * s} L ${C + 2.2} ${C} Z" fill="${color}"/>`;
    }
    const sec = `<line x1="${C}" y1="${f(C + 26 * s)}" x2="${C}" y2="${f(C - 104 * s)}" stroke="${accent}" stroke-width="1.8"/>
                 ${style === 'sword' ? `<circle cx="${C}" cy="${f(C - 74 * s)}" r="5" fill="${accent}"/>` : ''}`;
    return `<g filter="url(#handShadow${uid})">
      <g transform="rotate(${hourDeg} ${C} ${C})">${hour}</g>
      <g transform="rotate(${minDeg} ${C} ${C})">${minute}</g>
      <g transform="rotate(${secDeg} ${C} ${C})">${sec}</g>
      <circle cx="${C}" cy="${C}" r="6" fill="${accent}"/><circle cx="${C}" cy="${C}" r="2.2" fill="#222"/></g>`;
  }

  // ---------- empty slots (nothing chosen yet) ----------
  function ghostCase() {
    return `<circle cx="${C}" cy="${C}" r="150" fill="none" stroke="#cda869" stroke-opacity=".35" stroke-dasharray="4 7" stroke-width="1.5"/>`;
  }

  function defs() {
    return `<defs>
      <radialGradient id="metal${uid}" cx="35%" cy="30%" r="80%">
        <stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
      <linearGradient id="crown${uid}" x1="0" x2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
      <linearGradient id="strapShade${uid}" x1="0" x2="1"><stop offset="0" stop-color="#000"/><stop offset=".25" stop-color="#fff" stop-opacity=".15"/><stop offset=".75" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000"/></linearGradient>
      <radialGradient id="sun${uid}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
      <radialGradient id="dialShade${uid}" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient>
      <linearGradient id="glass${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <filter id="handShadow${uid}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="2" dy="3" stdDeviation="2" flood-opacity=".45"/></filter>
    </defs>`;
  }

  // Full watch: sel = { movement, kit, dial, hands } (part objects or null)
  function watch(sel, label) {
    uid++;
    const { movement, kit, dial: d, hands: h, strap: st } = sel;
    const r = dialRadius(kit);
    let body = defs();
    if (kit) body += strap(kit, st) + caseBody(kit);
    else if (st) body += strap({ lugWidth: st.width, look: {} }, st) + ghostCase();
    else body += ghostCase();
    if (d) body += dial(d, r, movement);
    else {
      body += `<circle cx="${C}" cy="${C}" r="${r}" fill="#161b1e"/>`;
      if (movement) body += dateWindow(movement, r);
      else body += `<circle cx="${C}" cy="${C}" r="${r - 18}" fill="none" stroke="#cda869" stroke-opacity=".25" stroke-dasharray="2 6"/>`;
    }
    if (h) body += hands(h, r);
    if (kit || d) body += `<path d="M ${C - r} ${C} A ${r} ${r} 0 0 1 ${C + r * 0.6} ${C - r * 0.8} L ${C} ${C} Z" fill="url(#glass${uid})"/>`;
    return `<svg viewBox="0 0 400 400" role="img" aria-label="${label || 'Watch preview'}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  }

  // Movement illustration
  function movementArt(m) {
    uid++;
    const daydate = m.look && m.look.date === 'daydate';
    let jewels = '';
    [[150, 120], [262, 150], [118, 236], [284, 236]].forEach(([x, y]) => {
      jewels += `<circle cx="${x}" cy="${y}" r="6" fill="#a3203a"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="2" fill="#ff8aa0"/>`;
    });
    let ribs = '';
    for (let i = -140; i < 140; i += 9) ribs += `<line x1="${C + i}" y1="60" x2="${C + i + 40}" y2="340"/>`;
    return `<svg viewBox="0 0 400 400" role="img" aria-label="${m.name}" xmlns="http://www.w3.org/2000/svg">${defs()}
      <clipPath id="mclip${uid}"><circle cx="${C}" cy="${C}" r="138"/></clipPath>
      <circle cx="${C}" cy="${C}" r="140" fill="#9aa0a4"/>
      <g clip-path="url(#mclip${uid})" stroke="#fff" stroke-opacity=".12" stroke-width="3">${ribs}</g>
      <circle cx="${C}" cy="${C}" r="140" fill="url(#metal${uid})"/>
      <rect x="338" y="188" width="34" height="24" rx="4" fill="#8a9094"/>
      <path d="M ${C} ${C} L ${C - 128} ${C + 30} A 132 132 0 0 1 ${C + 70} ${C - 112} Z" fill="#cda869"/>
      <path d="M ${C} ${C} L ${C - 128} ${C + 30} A 132 132 0 0 1 ${C + 70} ${C - 112} Z" fill="url(#metal${uid})"/>
      ${jewels}
      <circle cx="${C}" cy="${C}" r="16" fill="#6d7275" stroke="#cda869" stroke-width="3"/>
      <text x="${C}" y="${C + 78}" font-size="22" font-family="Fraunces, Georgia, serif" font-weight="600" fill="#1b2024" text-anchor="middle">${m.family === 'MIYOTA82' ? '8215' : m.family}</text>
      <text x="${C}" y="${C + 100}" font-size="11" letter-spacing="2" font-family="Inter, sans-serif" fill="#1b2024" text-anchor="middle">${daydate ? 'DAY · DATE' : 'DATE'}</text>
    </svg>`;
  }

  function dialArt(d) {
    uid++;
    return `<svg viewBox="0 0 400 400" role="img" aria-label="${d.name}" xmlns="http://www.w3.org/2000/svg">${defs()}${dial(d, 150, null)}</svg>`;
  }

  function handsArt(h) {
    uid++;
    const bg = h.look.color === '#1c1f22' ? '#e9e6dc' : '#1a1f23';
    return `<svg viewBox="0 0 400 400" role="img" aria-label="${h.name}" xmlns="http://www.w3.org/2000/svg">${defs()}
      <circle cx="${C}" cy="${C}" r="150" fill="${bg}"/><circle cx="${C}" cy="${C}" r="150" fill="url(#dialShade${uid})"/>${hands(h, 150)}</svg>`;
  }

  function strapArt(s) {
    uid++;
    const w = (s.width || 20) * 5;
    return `<svg viewBox="0 0 400 400" role="img" aria-label="${s.name}" xmlns="http://www.w3.org/2000/svg">${defs()}
      <g transform="rotate(-35 200 200)">
        <rect x="${f(C - w / 2)}" y="10" width="${f(w)}" height="380" rx="14" fill="${s.look.color}"/>
        <rect x="${f(C - w / 2)}" y="10" width="${f(w)}" height="380" rx="14" fill="url(#strapShade${uid})" opacity=".55"/>
        <rect x="${f(C - w / 2 - 6)}" y="170" width="${f(w + 12)}" height="22" rx="5" fill="none" stroke="#c9ccce" stroke-width="6"/>
        ${[250, 285, 320].map(y => `<circle cx="${C}" cy="${y}" r="4.5" fill="#000" opacity=".55"/>`).join('')}
      </g></svg>`;
  }

  function partArt(category, part) {
    if (category === 'movement') return movementArt(part);
    if (category === 'kit') return watch({ kit: part }, part.name);
    if (category === 'dial') return dialArt(part);
    if (category === 'hands') return handsArt(part);
    if (category === 'strap') return strapArt(part);
    return '';
  }

  return { watch, partArt };
})();

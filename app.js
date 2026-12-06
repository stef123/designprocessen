{
  const D = window.DPA;
  const SEQ = ['lightning', 'antagande', 'intervju', 'ai-intervju', 'affinitet', 'empatikarta', 'persona', 'journey', 'pov', 'hmw', 'crazy8', 'scamper', 'kortsortering', 'sajtkarta', 'prioritering', 'skiss', 'pappersprototyp', 'femsek', 'anvandartest', 'heuristisk', 'andringslogg'];
  D.methods.sort((x, y) => (SEQ.indexOf(x.id) + 1 || 99) - (SEQ.indexOf(y.id) + 1 || 99));
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const phaseName = { discover: 'Discover', define: 'Define', develop: 'Develop', deliver: 'Deliver', bridge: 'Define → Develop' };
  const phaseFill = { discover: 'var(--d1)', define: 'var(--d2)', develop: 'var(--d3)', deliver: 'var(--d4)', bridge: 'var(--d2)' };
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('dpa-' + k)) ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('dpa-' + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- Vyer ---------- */
  const views = ['utforska', 'metoder', 'ova', 'mallar', 'case', 'ordlista'];
  function route() {
    const v = views.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'utforska';
    views.forEach((n) => { const el = $('#view-' + n); const on = n === v; el.classList.toggle('on', on); if (on) { el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); } });
    document.querySelectorAll('.tabs a').forEach((a) => { if (a.dataset.view === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  /* ---------- Utforska: diamanten ---------- */
  const fig = $('#dd');
  function drawDiamond(faded) {
    const L = 230, M1 = 595, J = 960, M2 = 1325, R = 1690, cy = 450, h = 330;
    const halves = [['discover', L, M1, true, 'var(--d1)'], ['define', M1, J, false, 'var(--d2)'], ['develop', J, M2, true, 'var(--d3)'], ['deliver', M2, R, false, 'var(--d4)']];
    let s = `<svg viewBox="0 0 1920 900" role="img" aria-label="Double diamond med fyra faser och metoder">`;
    halves.forEach(([id, a, b, div, fill]) => {
      const pts = div ? `${a},${cy} ${b},${cy - h} ${b},${cy + h}` : `${a},${cy - h} ${b},${cy} ${a},${cy + h}`;
      const ph = D.phases.find((p) => p.id === id);
      s += faded ? `<polygon points="${pts}" fill="${fill}" fill-opacity="0.45" stroke="var(--bg)" stroke-width="6"/>` : `<polygon class="half" data-phase="${id}" points="${pts}" fill="${fill}" stroke="var(--bg)" stroke-width="6" tabindex="0" role="button" aria-label="${ph.name}"/>`;
      s += `<text x="${(a + b) / 2}" y="${cy - h - 34}" text-anchor="middle" font-size="34" font-weight="700" fill="var(--muted)">${ph.mode}</text>`;
      s += `<text x="${(a + b) / 2}" y="${cy + h + 60}" text-anchor="middle" font-size="40" font-weight="700" fill="var(--ink)">${ph.name}</text>`;
      const list = faded ? [] : D.methods.filter((m) => m.phase === id);
      const cw = 260, ch = 58, gap = 14, cx = div ? b - cw / 2 - 18 : a + cw / 2 + 18;
      const top = cy - (list.length * ch + (list.length - 1) * gap) / 2;
      list.forEach((m, i) => {
        const y = top + i * (ch + gap);
        s += `<g class="chip" data-method="${m.id}" tabindex="0" role="button" aria-label="Metod: ${esc(m.name)}"><rect x="${cx - cw / 2}" y="${y}" width="${cw}" height="${ch}" rx="29" fill="var(--bg)" stroke="var(--ind)" stroke-width="3"/><text x="${cx}" y="${y + 38}" text-anchor="middle" font-size="25" font-weight="700" fill="var(--ink)">${esc(m.name)}</text></g>`;
      });
    });
    if (!faded) s += `<g class="chip" data-method="hmw" tabindex="0" role="button" aria-label="Metod: HMW"><rect x="${J - 70}" y="${cy - 32}" width="140" height="64" rx="32" fill="var(--ind)"/><text x="${J}" y="${cy + 10}" text-anchor="middle" font-size="30" font-weight="700" fill="var(--bg)">HMW</text></g>`;
    s += `<text x="${L - 14}" y="${cy + 10}" text-anchor="end" font-size="28" font-weight="700" fill="var(--ink)">Utmaning</text><text x="${R + 14}" y="${cy + 10}" font-size="28" font-weight="700" fill="var(--ink)">Lösning</text>`;
    fig.innerHTML = s + '</svg>';
    fig.querySelectorAll('svg text').forEach((t) => t.setAttribute('font-family', 'Inter, sans-serif'));
  }
  /* Metodkarta: metoderna inne i diamanterna */
  const textW = (s, fs) => { const c = textW.c || (textW.c = document.createElement('canvas').getContext('2d')); c.font = `700 ${fs}px Inter, system-ui, sans-serif`; return c.measureText(s).width; };
  let mapOrient = null;
  const isVert = () => matchMedia('(max-width: 760px)').matches;
  function drawMap() {
    const vert = isVert(); mapOrient = vert ? 'v' : 'h';
    const ids = ['discover', 'define', 'develop', 'deliver'], fills = ['var(--d1)', 'var(--d2)', 'var(--d3)', 'var(--d4)'];
    const byPhase = (id) => D.methods.filter((m) => m.phase === id);
    let s = '', W, H;
    const chip = (m, cx, cy, w, h, fs) => `<g class="chip" data-method="${m.id}" tabindex="0" role="button" aria-label="Metod: ${esc(m.name)}"><rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="var(--bg)" stroke="var(--ind)" stroke-width="2.5"/><text x="${cx}" y="${cy + fs * 0.36}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="var(--ink)">${esc(m.name)}</text></g>`;
    if (!vert) {
      W = 1920; H = 960;
      const L = 70, R = 1850, P = (R - L) / 4, cy = 480, h = 380, fs = 24, ch = 50, pitch = 60, pad = 14, apexGap = 95;
      ids.forEach((id, k) => {
        const a = L + k * P, b = a + P, div = k % 2 === 0, ph = D.phases[k];
        const pts = div ? `${a},${cy} ${b},${cy - h} ${b},${cy + h}` : `${a},${cy - h} ${b},${cy} ${a},${cy + h}`;
        s += `<polygon class="half" data-phase="${id}" points="${pts}" fill="${fills[k]}" stroke="var(--bg)" stroke-width="6" tabindex="0" role="button" aria-label="${ph.name}"/>`;
        s += `<text x="${(a + b) / 2}" y="${cy - h - 24}" text-anchor="middle" font-size="26" font-weight="700" fill="var(--muted)">${ph.mode}</text>`;
        s += `<text x="${(a + b) / 2}" y="${cy + h + 50}" text-anchor="middle" font-size="36" font-weight="700" fill="var(--ink)">${ph.name}</text>`;
        const list = byPhase(id).map((m) => ({ m, w: textW(m.name, fs) + 36 })).sort((x, y) => y.w - x.w);
        const n = list.length, rows = [...Array(n).keys()].map((i) => (i - (n - 1) / 2) * pitch).sort((x, y) => Math.abs(x) - Math.abs(y) || x - y);
        list.forEach((c, i) => {
          const dy = rows[i], edge = Math.abs(dy) + ch / 2, narrow = P * edge / h;
          let lo = a + pad, hi = b - pad;
          if (div) lo = a + narrow + pad; else hi = b - narrow - pad;
          if (k === 1) hi = Math.min(hi, b - apexGap); if (k === 2) lo = Math.max(lo, a + apexGap);
          s += chip(c.m, (lo + hi) / 2, cy + dy, c.w, ch, fs);
        });
      });
      const J = L + 2 * P;
      s += `<g class="chip hmw" data-method="hmw" tabindex="0" role="button" aria-label="Metod: HMW"><rect x="${J - 62}" y="${cy - 28}" width="124" height="56" rx="28" fill="var(--ind)"/><text x="${J}" y="${cy + 9}" text-anchor="middle" font-size="26" font-weight="700" fill="var(--bg)">HMW</text></g>`;
      s += `<text x="${L}" y="${cy - h - 24}" font-size="22" font-weight="700" fill="var(--muted)">Utmaning →</text><text x="${R}" y="${cy - h - 24}" text-anchor="end" font-size="22" font-weight="700" fill="var(--muted)">→ Lösning</text>`;
    } else {
      W = 900;
      const T = 70, P = 600, cx = 450, h = 420, fs = 28, ch = 54, pitch = 64, pad = 18;
      H = T + 4 * P + 70;
      ids.forEach((id, k) => {
        const a = T + k * P, b = a + P, div = k % 2 === 0, ph = D.phases[k];
        const pts = div ? `${cx},${a} ${cx - h},${b} ${cx + h},${b}` : `${cx - h},${a} ${cx + h},${a} ${cx},${b}`;
        s += `<polygon class="half" data-phase="${id}" points="${pts}" fill="${fills[k]}" stroke="var(--bg)" stroke-width="6" tabindex="0" role="button" aria-label="${ph.name}"/>`;
        const ly = div ? a + 50 : b - 70;
        s += `<text x="24" y="${ly}" font-size="38" font-weight="700" fill="var(--ink)">${ph.name}</text><text x="24" y="${ly + 36}" font-size="26" font-weight="700" fill="var(--muted)">${ph.mode}</text>`;
        const list = byPhase(id).map((m) => ({ m, w: textW(m.name, fs) + 40 })).sort((x, y) => y.w - x.w);
        list.forEach((c, i) => {
          const y = div ? b - pad - ch / 2 - i * pitch : a + pad + ch / 2 + i * pitch;
          s += chip(c.m, cx, y, c.w, ch, fs);
        });
      });
      const J = T + 2 * P;
      s += `<g class="chip hmw" data-method="hmw" tabindex="0" role="button" aria-label="Metod: HMW"><rect x="${cx - 70}" y="${J - 32}" width="140" height="64" rx="32" fill="var(--ind)"/><text x="${cx}" y="${J + 11}" text-anchor="middle" font-size="30" font-weight="700" fill="var(--bg)">HMW</text></g>`;
      s += `<text x="${cx}" y="${T - 24}" text-anchor="middle" font-size="26" font-weight="700" fill="var(--muted)">Utmaning ↓</text><text x="${cx}" y="${H - 22}" text-anchor="middle" font-size="26" font-weight="700" fill="var(--muted)">↓ Lösning</text>`;
    }
    fig.style.aspectRatio = `${W}/${H}`;
    fig.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Double diamond med alla metoder placerade i sina faser">${s}</svg>`;
  }
  function markSelected(sel, attr, id) {
    fig.classList.add('has-sel');
    fig.querySelectorAll(sel).forEach((el) => el.classList.toggle('sel', el.dataset[attr] === id));
  }
  function swapInfo(html) {
    const box = $('#phase-info');
    box.innerHTML = html; box.classList.remove('swap'); void box.offsetWidth; box.classList.add('swap');
  }
  function showPhase(id) {
    markSelected('.half', 'phase', id);
    const p = D.phases.find((x) => x.id === id);
    const btns = D.methods.filter((m) => m.phase === id).map((m) => `<button class="mini" data-open="${m.id}">${esc(m.name)}</button>`).join(' ');
    swapInfo(`<h2>${p.name}: ${esc(p.short)}</h2><p><span class="mode">${p.mode}.</span> ${esc(p.text)}</p><p class="minis"><b>Metoder:</b> ${btns}</p>`);
  }
  /* ---------- Design thinking ---------- */
  const DT_ARROW = '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ind)"/></marker></defs>';
  function dtCircles(pos, r, cy, labels) {
    let s = '';
    D.dtSteps.forEach((st, i) => {
      if (i < D.dtSteps.length - 1) s += `<line x1="${pos[i] + r + 8}" y1="${cy}" x2="${pos[i + 1] - r - 12}" y2="${cy}" stroke="var(--ind)" stroke-width="6" marker-end="url(#ah)"/>`;
    });
    D.dtSteps.forEach((st, i) => {
      s += `<g class="dt" data-dt="${st.id}" tabindex="0" role="button" aria-label="${st.name}: ${esc(st.sv)}"><circle cx="${pos[i]}" cy="${cy}" r="${r}" fill="var(--ind)" stroke="var(--bg)" stroke-width="5"/>`;
      s += `<text x="${pos[i]}" y="${cy + 11}" text-anchor="middle" font-size="${Math.round(r / 3.8)}" font-weight="700" fill="var(--bg)">${st.name}</text></g>`;
      if (labels) s += `<text x="${pos[i]}" y="${cy + r + 52}" text-anchor="middle" font-size="30" font-weight="700" fill="var(--ink)">${esc(st.sv)}</text>`;
    });
    return s;
  }
  function drawDT() {
    const pos = [260, 610, 960, 1310, 1660], cy = 340, r = 130;
    let s = `<svg viewBox="0 0 1920 900" role="img" aria-label="Design thinking i fem steg: Empathize, Define, Ideate, Prototype och Test">${DT_ARROW}`;
    s += dtCircles(pos, r, cy, true);
    s += `<path d="M ${pos[4]} ${cy + r + 80} C ${pos[4]} 790, ${pos[0]} 790, ${pos[0]} ${cy + r + 80}" fill="none" stroke="var(--ind)" stroke-width="5" stroke-dasharray="14 10" marker-end="url(#ah)"/>`;
    s += `<text x="960" y="850" text-anchor="middle" font-size="30" font-style="italic" fill="var(--muted)">Iterera: testet kan skicka dig tillbaka till vilket steg som helst</text>`;
    fig.innerHTML = s + '</svg>';
  }
  function drawBoth() {
    drawDiamond(true);
    fig.querySelector('svg').insertAdjacentHTML('beforeend', DT_ARROW + dtCircles([412, 777, 1142, 1395, 1605], 82, 450, false));
  }
  function showDT(id) {
    markSelected('.dt', 'dt', id);
    const st = D.dtSteps.find((x) => x.id === id);
    const dd = D.phases.find((p) => p.id === st.dd);
    const ms = st.methods.map((mid) => D.methods.find((m) => m.id === mid)).filter(Boolean)
      .map((m) => `<button class="mini" data-open="${m.id}">${esc(m.name)}</button>`).join(' ');
    swapInfo(`<h2>${st.name}: ${esc(st.sv)}</h2><p>${esc(st.text)}</p><p><b>Motsvarar i double diamond:</b> ${dd.name} – ${esc(dd.short.toLowerCase())}.</p><p class="minis"><b>Metoder:</b> ${ms}</p>`);
  }
  const leads = {
    dd: 'Fyra faser, två diamanter. Först hittar ni rätt problem, sedan rätt lösning. Klicka på en fas eller en metod.',
    dt: D.dtIntro + ' Klicka på ett steg.',
    both: 'Design thinking ovanpå double diamond. Samma tänk: design thinking lyfter empati och test, double diamond visar när ni öppnar upp och när ni väljer. Klicka på en cirkel.'
  };
  function setModel(m) {
    fig.classList.remove('has-sel');
    fig.classList.remove('draw'); void fig.offsetWidth; fig.classList.add('draw');
    $('#models').querySelectorAll('button').forEach((b) => { const on = b.dataset.model === m; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('#model-lead').textContent = leads[m];
    fig.style.aspectRatio = '';
    if (m === 'dd') { drawMap(); showPhase('discover'); }
    else if (m === 'dt') { drawDT(); showDT('empathize'); }
    else { drawBoth(); showDT('empathize'); }
  }
  $('#models').addEventListener('click', (e) => { const b = e.target.closest('[data-model]'); if (b) setModel(b.dataset.model); });
  $('#phase-info').addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) openCard(b.dataset.open); });
  function activate(e) {
    const d = e.target.closest('.dt'); if (d) { showDT(d.dataset.dt); return true; }
    const c = e.target.closest('.chip'); if (c) { openCard(c.dataset.method); return true; }
    const h = e.target.closest('.half'); if (h) { showPhase(h.dataset.phase); return true; }
    return false;
  }
  fig.addEventListener('click', activate);
  fig.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && activate(e)) e.preventDefault(); });

  /* ---------- Mallar ---------- */
  const tplLinks = (mid) => D.templates.filter((t) => t.method === mid)
    .map((t) => `<p class="tpl-links"><b>Mall:</b> <a href="mallar/${t.slug}.pdf" download>${esc(t.name)} (PDF)</a></p>`).join('');
  function renderTemplates() {
    $('#tpls').innerHTML = D.templates.map((t, i) => `<article class="card" style="--i:${i}"><span class="tag">${phaseName[t.phase]}</span><h3>${esc(t.name)}</h3><p>${esc(t.text)}</p>
      <div class="row tpl-actions"><a class="btn on" href="mallar/${t.slug}.pdf" download>Ladda ner PDF</a><a class="btn" href="mallar/${t.slug}.html" target="_blank" rel="noopener">Öppna och skriv ut</a></div>
      <button class="more" data-open="${t.method}">Om metoden</button></article>`).join('');
  }
  $('#tpls').addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) openCard(b.dataset.open); });

  /* ---------- Metodkort ---------- */
  const cardHTML = (m, full) => `
    <span class="tag">${phaseName[m.phase]}</span>
    <h3>${esc(m.name)}</h3>
    <p>${esc(m.why)}</p>
    ${full ? `<h4>Så här</h4><ol>${m.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
    <h4>Klart när</h4><p>${esc(m.done)}</p>
    <h4>Vanliga misstag</h4><ul>${m.mistakes.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
    ${tplLinks(m.id)}` : ''}
    <div class="ex"><div class="w"><b>Svagt</b>${esc(m.weak)}</div><div class="g"><b>Bättre</b>${esc(m.good)}</div></div>`;
  let filter = 'alla';
  function renderCards() {
    const fs = [['alla', 'Alla'], ['discover', 'Discover'], ['define', 'Define'], ['bridge', 'HMW'], ['develop', 'Develop'], ['deliver', 'Deliver']];
    $('#filters').innerHTML = fs.map(([id, n]) => `<button data-f="${id}" class="${filter === id ? 'on' : ''}" aria-pressed="${filter === id}">${n}</button>`).join('');
    $('#cards').innerHTML = D.methods.filter((m) => filter === 'alla' || m.phase === filter)
      .map((m, i) => `<article class="card" style="--i:${i}">${cardHTML(m, false)}<button class="more" data-open="${m.id}">Hela kortet</button></article>`).join('');
  }
  $('#filters').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { filter = b.dataset.f; renderCards(); } });
  $('#cards').addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) openCard(b.dataset.open); });
  $('#card-dialog').addEventListener('click', (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });
  const phaseMeta = { discover: ['d1', 'Divergera'], define: ['d2', 'Konvergera'], bridge: ['br', 'Bron mellan diamanterna'], develop: ['d3', 'Divergera'], deliver: ['d4', 'Konvergera'] };
  function dialogHTML(m) {
    const [tone, mode] = phaseMeta[m.phase] || ['d1', ''];
    const dt = D.dtSteps.filter((s) => s.methods.includes(m.id)).map((s) => s.name).join(', ');
    const i = D.methods.indexOf(m), prev = D.methods[i - 1], next = D.methods[i + 1];
    const tpls = D.templates.filter((t) => t.method === m.id)
      .map((t) => `<a class="md-tpl" href="mallar/${t.slug}.pdf" download><span aria-hidden="true">↓</span> ${esc(t.name)} <small>PDF</small></a>`).join('');
    return `<header class="md-head t-${tone}">
        <div class="md-meta"><span class="md-phase">${phaseName[m.phase]}</span><span class="md-mode">${mode}</span>${dt ? `<span class="md-dt">Design thinking: ${esc(dt)}</span>` : ''}</div>
        <h2 id="md-title">${esc(m.name)}</h2>
        <p class="md-why">${esc(m.why)}</p>
        <form method="dialog"><button class="md-x" aria-label="Stäng">×</button></form>
      </header>
      <div class="md-body">
        <section class="md-steps"><h3>Så här gör du</h3><ol>${m.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></section>
        <div class="md-side">
          <section class="md-done"><h3><span aria-hidden="true">✓</span> Klart när</h3><p>${esc(m.done)}</p></section>
          <section class="md-pit"><h3><span aria-hidden="true">!</span> Vanliga misstag</h3><ul>${m.mistakes.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></section>
        </div>
        <section class="md-ex"><h3>Exempel från korpenlaget</h3>
          <div class="md-pair"><div class="md-w"><b><span aria-hidden="true">✗</span> Svagt</b><p>${esc(m.weak)}</p></div><div class="md-g"><b><span aria-hidden="true">✓</span> Bättre</b><p>${esc(m.good)}</p></div></div>
        </section>
        ${tpls ? `<section class="md-tpls"><h3>Mall att skriva ut</h3><div class="row">${tpls}</div></section>` : ''}
      </div>
      <footer class="md-foot">
        ${prev ? `<button class="md-nav" data-open="${prev.id}"><span aria-hidden="true">←</span> ${esc(prev.name)}</button>` : '<span></span>'}
        ${next ? `<button class="md-nav" data-open="${next.id}">${esc(next.name)} <span aria-hidden="true">→</span></button>` : '<span></span>'}
      </footer>`;
  }
  function openCard(id) {
    const m = D.methods.find((x) => x.id === id); if (!m) return;
    const d = $('#card-dialog');
    $('#dialog-body').innerHTML = dialogHTML(m);
    d.setAttribute('aria-labelledby', 'md-title');
    d.scrollTop = 0;
    if (!d.open) { try { d.showModal(); } catch (e) { d.setAttribute('open', ''); } }
    else d.querySelector('.md-head').animate([{ opacity: .4 }, { opacity: 1 }], { duration: 200 });
  }
  $('#dialog-body').addEventListener('click', (e) => { const b = e.target.closest('.md-nav'); if (b) openCard(b.dataset.open); });

  /* ---------- Öva ---------- */
  let cur = D.exercises[0].id, idx = 0, answered = false, right = 0;
  const shuffle = (arr) => { const r = arr.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  function prepare(x) {
    if (x.pool) {
      x.items = shuffle(x.pool).slice(0, x.pick).map((it) => {
        if (!it.choices) return it;
        const order = shuffle(it.choices.map((c, i) => i));
        return { ...it, choices: order.map((i) => it.choices[i]), kinds: it.kinds && order.map((i) => it.kinds[i]), a: order.indexOf(it.a) };
      });
      return;
    }
    if (!x.variants) return;
    const opts = x.variants.map((v, i) => i).filter((i) => x.variants.length < 2 || i !== x.vi);
    x.vi = opts[Math.floor(Math.random() * opts.length)];
    const v = x.variants[x.vi];
    x.texts = [{ who: v.who, lines: v.lines }];
    const multis = shuffle(v.items.filter((i) => i.multi)), singles = shuffle(v.items.filter((i) => !i.multi));
    const nm = multis.length ? 1 : 0;
    x.items = shuffle([...multis.slice(0, nm), ...singles.slice(0, x.pick - nm)]).map((it) => ({ ...it, text: 0 }));
  }
  D.exercises.forEach(prepare);
  const scores = store.get('scores', {});
  function updateBadge() {
    const done = D.exercises.filter((x) => scores[x.id] === x.items.length).length;
    const b = $('#ova-badge'); if (!b) return;
    b.textContent = `${done}/${D.exercises.length}`;
    b.title = `${done} av ${D.exercises.length} övningar med alla rätt`;
    b.classList.toggle('full', done === D.exercises.length);
  }
  function renderList() {
    $('#exlist').innerHTML = D.exercises.map((x) => {
      const sc = scores[x.id]; const on = x.id === cur; const full = sc === x.items.length;
      return `<button role="tab" aria-selected="${on}" class="${on ? 'on' : ''}" data-ex="${x.id}"><span>${esc(x.title)}</span><span class="score ${full ? 'full' : ''}">${full ? '✓ ' : ''}${sc != null ? sc + '/' + x.items.length : ''}</span></button>`;
    }).join('');
    updateBadge();
  }
  function renderEx() {
    const x = D.exercises.find((e) => e.id === cur);
    if (idx === 0 && (x.variants || x.pool)) prepare(x);
    const it = x.items[idx];
    if (!it) {
      const best = Math.max(scores[x.id] ?? 0, right), first = scores[x.id] == null;
      scores[x.id] = best; store.set('scores', scores); renderList();
      const n = x.items.length, pct = right / n, full = right === n;
      const next = D.exercises.find((e) => (scores[e.id] ?? -1) < e.items.length && e.id !== x.id);
      const C = 2 * Math.PI * 52;
      const msg = full ? 'Alla rätt – du träffar rätt.' : pct >= 0.6 ? 'Nästan! Läs förklaringarna på de du missade och prova igen.' : 'Bra start. Läs förklaringarna och prova en gång till – det sitter bättre andra gången.';
      $('#exbox').innerHTML = `<div class="result ${full ? 'full' : ''}">
        <svg class="ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="track"/><circle cx="60" cy="60" r="52" class="bar" style="stroke-dasharray:${C};--off:${C * (1 - pct)}px;stroke-dashoffset:${C}px"/></svg>
        <div class="res-text"><h2>${esc(x.title)}</h2><p class="q"><span class="count" data-to="${right}">0</span> av ${n} rätt</p><p>${msg}${!first && best > right ? ` Ditt bästa: ${best} av ${n}.` : ''}</p>
        ${x.map ? `<p><b>Nu är kartan fylld.</b> Vilket behov skulle du ringa in som grund för en POV?${x.items.some((i) => i.miss) ? ' Streckade lappar är de du missade.' : ''}</p>` : ''}
        <div class="row"><button data-act="again">Gör om</button>${next ? `<button class="on" data-act="goto" data-ex="${next.id}">Nästa övning: ${esc(next.title)}</button>` : ''}</div></div></div>`;
      const cnt = $('#exbox .count'); let k = 0;
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) cnt.textContent = right; else { const t = setInterval(() => { cnt.textContent = Math.min(++k, right); if (k >= right) clearInterval(t); }, 90); }
      if (x.map) $('#exbox').insertAdjacentHTML('beforeend', `<div class="emap done">${mapHTML(x, x.items.length)}</div>`);
      requestAnimationFrame(() => requestAnimationFrame(() => { const bar = $('#exbox .ring .bar'); if (bar) bar.style.strokeDashoffset = 'var(--off)'; }));
      const nb = $('#exbox [data-act=goto]') || $('#exbox [data-act=again]'); nb && nb.focus({ preventScroll: true });
      return;
    }
    if (x.find) return renderFind(x, it);
    if (x.map) return renderMap(x, it);
    const opts = x.choose ? it.choices : x.options;
    const ctx = x.context ? `<blockquote class="transcript">${x.context.map((l, i) => `<p><b>${i % 2 ? 'Spelaren' : 'Du'}:</b> ${esc(l)}</p>`).join('')}</blockquote>` : '';
    $('#exbox').innerHTML = `<h2>${esc(x.title)}</h2><p>${esc(x.intro)}</p>${ctx}
      <div class="progress-row"><div class="progress" aria-hidden="true"><i style="width:${(Math.max(idx - 1, 0) / x.items.length) * 100}%" data-w="${(idx / x.items.length) * 100}%"></i></div><span class="pcount">${idx + 1} / ${x.items.length}</span></div>
      ${it.pov ? `<div class="povcard"><span>POV</span>${esc(it.pov)}</div><p class="q">Vilken HMW-fråga bygger bäst vidare på POV:n?</p>` : `<p class="q">${x.choose ? esc(it.q) + ': välj den bästa' : esc(it.q)}</p>`}
      <div class="answers ${x.choose ? 'col' : ''}">${opts.map((o, i) => `<button data-a="${i}"><kbd aria-hidden="true">${i + 1}</kbd>${esc(o)}</button>`).join('')}</div>
      <p class="hint">Tips: svara med siffertangenterna, gå vidare med Enter.</p>
      <div id="fb" aria-live="polite"></div>`;
    answered = false;
    requestAnimationFrame(() => { const bar = $('#exbox .progress i'); if (bar) bar.style.width = bar.dataset.w; });
  }
  const personaHTML = (who, label) => {
    const [name, ...rest] = who.split(',').map((p) => p.trim());
    let h = 0; for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360;
    return `<div class="persona" style="--hue:${h}"><span class="avatar" aria-hidden="true">${esc(name[0])}</span><div class="pinfo"><span class="plabel">${esc(label)}</span><b class="pname">${esc(name)}</b><span class="pmeta">${esc(rest.join(', '))}</span></div></div>`;
  };
  function renderFind(x, it) {
    const t = x.texts[it.text];
    const box = $('#findx');
    const name = t.who.split(',')[0];
    if (!box || idx === 0 || box.dataset.t !== t.who) {
      const body = t.lines.map((l) => l.q ? `<p class="iq"><b>Du:</b> ${esc(l.q)}</p>` : `<p class="ia"><b>${esc(name)}:</b> ${l.s.map(([id, s]) => `<span class="seg" role="button" tabindex="0" data-s="${id}">${esc(s)}</span>`).join(' ')}</p>`).join('');
      $('#exbox').innerHTML = `<h2>${esc(x.title)}</h2><p>${esc(x.intro)}</p>
        <div class="qcard" id="qcard"><div class="qtop"><span class="qlabel" id="qlabel"></span><div class="progress" aria-hidden="true"><i style="width:0%"></i></div></div><p class="qtext" id="findq"></p><p class="qhint" id="qhint">Klicka på meningen i intervjun som svarar på frågan.</p><div id="fb" aria-live="polite"></div></div>
        <div class="iv">${personaHTML(t.who, x.texts.length > 1 ? `Intervju ${it.text + 1} av ${x.texts.length}` : 'Intervju')}
          <div class="transcript find plain" id="findx" data-t="${esc(t.who)}">${body}</div></div>`;
    } else {
      $('#fb').innerHTML = ''; $('#qhint').hidden = false;
      box.classList.remove('answered');
      box.querySelectorAll('.seg').forEach((s) => { s.removeAttribute('aria-disabled'); s.removeAttribute('aria-pressed'); s.classList.remove('correct', 'wrong', 'picked', 'missed'); });
      $('#qcard').animate([{ transform: 'scale(.985)', opacity: .6 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
      const q = $('#qcard'); if (q.getBoundingClientRect().top < 0 || q.getBoundingClientRect().top > innerHeight * 0.6) q.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    $('#findq').textContent = it.q;
    $('#qlabel').textContent = `Fråga ${idx + 1} av ${x.items.length}${it.multi ? ' · flera svar' : ''}`;
    $('#qcard').classList.toggle('multi', !!it.multi);
    $('#qhint').textContent = it.multi ? 'Klicka på alla meningar du hittar – klicka igen för att ångra. Tryck sedan på Kontrollera.' : 'Klicka på meningen i intervjun som svarar på frågan.';
    if (it.multi) { $('#fb').innerHTML = `<div class="row"><button class="on" data-act="check" disabled>Kontrollera <span class="npick">(0 markerade)</span></button></div>`; }
    $('#findx').querySelectorAll('.seg').forEach((s) => { if (it.multi) s.setAttribute('aria-pressed', 'false'); else s.removeAttribute('aria-pressed'); });
    answered = false;
    requestAnimationFrame(() => { const bar = $('#qcard .progress i'); if (bar) bar.style.width = `${((idx + 1) / x.items.length) * 100}%`; });
  }
  const FIELDS = [['sager', 'Säger'], ['tanker', 'Tänker'], ['gor', 'Gör'], ['kanner', 'Känner'], ['hinder', 'Hinder och frustrationer'], ['behov', 'Behov och mål']];
  const fieldName = Object.fromEntries(FIELDS);
  const noteHTML = (it, i, extra = '') => `<li class="note n-${it.cat}${it.miss ? ' miss' : ''}${extra}" style="--r:${((i * 37) % 7) - 3}deg" data-n="${i}">${esc(it.note)}</li>`;
  function mapHTML(x, upto) {
    const cell = ([k, label]) => `<div class="cell c-${k}" data-cell="${k}"><h4>${label}</h4><ul>${x.items.slice(0, upto).map((it, i) => it.cat === k ? noteHTML(it, i) : '').join('')}</ul></div>`;
    return `<div class="quad">${FIELDS.slice(0, 4).map(cell).join('')}<div class="who-dot" aria-hidden="true">${esc(x.person)}</div></div><div class="pair">${FIELDS.slice(4).map(cell).join('')}</div>`;
  }
  function renderMap(x, it) {
    const t = x.text, coded = {};
    x.items.slice(0, idx).forEach((p) => p.a.forEach((s) => { coded[s] = p.cat; }));
    const fresh = !$('#mapx');
    if (fresh) {
      const body = t.lines.map((l) => l.q ? `<p class="iq"><b>Du:</b> ${esc(l.q)}</p>` : `<p class="ia"><b>${esc(x.person)}:</b> ${l.s.map(([id, s]) => `<button class="seg${coded[id] ? ' coded k-' + coded[id] : ''}" data-s="${id}">${esc(s)}</button>`).join(' ')}</p>`).join('');
      $('#exbox').innerHTML = `<h2>${esc(x.title)}</h2><p>${esc(x.intro)}</p>
        <div class="progress-row"><div class="progress" aria-hidden="true"><i style="width:0%"></i></div><span class="pcount"></span></div>
        <div id="mapx" class="mapx">
          <div class="transcript find"><p class="who">${esc(t.who)}</p>${body}</div>
          <div class="side"><p class="q" id="mapq"></p><div class="emap" aria-label="Empatikarta">${mapHTML(x, idx)}</div><div id="fb" aria-live="polite"></div></div>
        </div>`;
    } else {
      $('#fb').innerHTML = '';
      $('#exbox').querySelectorAll('.seg').forEach((s) => { s.disabled = false; s.classList.remove('correct', 'wrong'); });
    }
    $('#mapq').textContent = it.q;
    $('#exbox .pcount').textContent = `${idx + 1} / ${x.items.length}`;
    answered = false;
    requestAnimationFrame(() => { const bar = $('#exbox .progress i'); if (bar) bar.style.width = `${(idx / x.items.length) * 100}%`; });
    if (!fresh) $('#mapq').animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'ease-out' });
  }
  function flyNote(x, it, from) {
    const ul = $(`#mapx [data-cell="${it.cat}"] ul`);
    ul.insertAdjacentHTML('beforeend', noteHTML(it, idx, ' landing'));
    const el = ul.lastElementChild;
    const cell = el.closest('.cell');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const done = () => { el.classList.remove('landing'); cell.animate([{ boxShadow: '0 0 0 0 var(--glow)' }, { boxShadow: '0 0 0 6px transparent' }], { duration: 500, easing: 'ease-out' }); };
    const a = from.getBoundingClientRect(), b = el.getBoundingClientRect();
    const onScreen = b.top < innerHeight && b.bottom > 0 && a.top < innerHeight && a.bottom > 0;
    if (reduce || !onScreen) { el.animate([{ opacity: 0, transform: 'rotate(var(--r)) scale(.8)' }, { opacity: 1, transform: 'rotate(var(--r))' }], { duration: reduce ? 1 : 300, easing: 'ease-out' }).finished.then(done); return; }
    const fly = el.cloneNode(true); fly.classList.remove('landing'); fly.classList.add('flying');
    Object.assign(fly.style, { left: b.left + 'px', top: b.top + 'px', width: b.width + 'px', height: b.height + 'px' });
    document.body.appendChild(fly);
    const dx = a.left + a.width / 2 - (b.left + b.width / 2), dy = a.top + a.height / 2 - (b.top + b.height / 2);
    fly.animate([
      { transform: `translate(${dx}px,${dy}px) scale(.35) rotate(0deg)`, opacity: 0.2 },
      { transform: `translate(${dx * 0.45}px,${dy * 0.45 - 40}px) scale(1.1) rotate(-6deg)`, opacity: 1, offset: 0.55 },
      { transform: `translate(0,0) scale(1) rotate(var(--r))`, opacity: 1 }
    ], { duration: 720, easing: 'cubic-bezier(.3,.7,.2,1)' }).finished.then(() => { fly.remove(); done(); });
  }
  $('#exlist').addEventListener('click', (e) => { const b = e.target.closest('[data-ex]'); if (b) { cur = b.dataset.ex; idx = 0; right = 0; renderList(); renderEx(); } });
  $('#exbox').addEventListener('click', (e) => {
    const x = D.exercises.find((q) => q.id === cur);
    if (e.target.closest('[data-act=again]')) { idx = 0; right = 0; x.items.forEach((i) => delete i.miss); return renderEx(); }
    const g = e.target.closest('[data-act=goto]'); if (g) { cur = g.dataset.ex; idx = 0; right = 0; renderList(); return renderEx(); }
    if (e.target.closest('[data-act=next]')) { idx++; return renderEx(); }
    const sg = e.target.closest('[data-s]');
    if (sg && !answered && x.map) {
      answered = true;
      const it = x.items[idx], ok = it.a.includes(sg.dataset.s); if (ok) right++;
      it.miss = !ok;
      let hit = sg;
      $('#exbox').querySelectorAll('.seg').forEach((s) => { s.disabled = true; if (it.a.includes(s.dataset.s)) { s.classList.add('correct', 'coded', 'k-' + it.cat); hit = ok ? sg : s; } });
      if (!ok) sg.classList.add('wrong');
      flyNote(x, it, hit);
      $('#fb').innerHTML = `<div class="fb ${ok ? 'right' : 'wrong'}"><b>${ok ? '✓ Rätt.' : 'Inte riktigt – rätt mening är markerad i grönt.'}</b> ${esc(it.why)} <span class="cat">Post-it i: ${esc(fieldName[it.cat])}</span></div><div class="row"><button class="on" data-act="next">${idx + 1 < x.items.length ? 'Nästa' : 'Se resultat'} <span aria-hidden="true">→</span></button></div>`;
      $('#fb [data-act=next]').focus({ preventScroll: true });
      return;
    }
    if (sg && !answered && x.find && x.items[idx].multi) {
      const on = sg.classList.toggle('picked'); sg.setAttribute('aria-pressed', String(on));
      const n = $('#findx').querySelectorAll('.picked').length;
      const btn = $('#fb [data-act=check]'); btn.disabled = !n; btn.querySelector('.npick').textContent = `(${n} markerade)`;
      return;
    }
    if (e.target.closest('[data-act=check]') && !answered) {
      answered = true;
      const it = x.items[idx], core = new Set(it.a), okset = new Set([...(it.ok || []), ...it.a]);
      let found = 0, wrong = 0;
      $('#findx').classList.add('answered');
      $('#findx').querySelectorAll('.seg').forEach((s) => {
        const id = s.dataset.s, p = s.classList.contains('picked');
        s.setAttribute('aria-disabled', 'true'); s.removeAttribute('aria-pressed'); s.classList.remove('picked');
        if (p && okset.has(id)) { s.classList.add('correct'); if (core.has(id)) found++; }
        else if (p) { s.classList.add('wrong'); wrong++; }
        else if (core.has(id)) s.classList.add('missed');
      });
      const full = found === core.size && !wrong; if (full) right++;
      const head = full ? '✓ Alla hittade.' : `Du hittade ${found} av ${core.size}${wrong ? ` och markerade ${wrong} som inte passar` : ''}.`;
      const missed = core.size - found;
      const legend = full ? '' : ` <span class="legend">${[missed ? 'Streckat = missad' : '', wrong ? 'rött = passar inte' : ''].filter(Boolean).join(' · ')}</span>`;
      $('#fb').innerHTML = `<div class="fb ${full ? 'right' : 'wrong'}"><b>${head}</b> ${esc(it.why)}${legend}</div><div class="row"><button class="on" data-act="next">${idx + 1 < x.items.length ? 'Nästa fråga' : 'Se resultat'} <span aria-hidden="true">→</span></button></div>`;
      $('#qhint').hidden = true;
      const qc = $('#qcard'); const r = qc.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) qc.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      $('#fb [data-act=next]').focus({ preventScroll: true });
      return;
    }
    if (sg && !answered && x.find) {
      answered = true;
      const it = x.items[idx], ok = it.a.includes(sg.dataset.s); if (ok) right++;
      $('#findx')?.classList.add('answered');
      $('#exbox').querySelectorAll('[data-s]').forEach((s) => { s.disabled = true; s.setAttribute('aria-disabled', 'true'); if (it.a.includes(s.dataset.s)) s.classList.add('correct'); });
      if (!ok) sg.classList.add('wrong');
      $('#fb').innerHTML = `<div class="fb ${ok ? 'right' : 'wrong'}"><b>${ok ? '✓ Rätt.' : 'Inte riktigt – rätt mening är markerad i grönt.'}</b> ${esc(it.why)} <span class="cat">Empatikartan: ${esc(it.cat)}</span></div><div class="row"><button class="on" data-act="next">${idx + 1 < x.items.length ? 'Nästa fråga' : 'Se resultat'} <span aria-hidden="true">→</span></button></div>`;
      const qh = $('#qhint'); if (qh) qh.hidden = true;
      const qc = $('#qcard'); if (qc) { const r = qc.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) qc.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
      $('#fb [data-act=next]').focus({ preventScroll: true });
      return;
    }
    const b = e.target.closest('[data-a]'); if (!b || answered) return;
    answered = true;
    const it = x.items[idx], ok = +b.dataset.a === it.a; if (ok) right++;
    const correct = (x.choose ? it.choices : x.options)[it.a];
    $('#exbox').querySelectorAll('[data-a]').forEach((btn) => { btn.disabled = true; if (+btn.dataset.a === it.a) btn.classList.add('correct'); if (it.kinds) btn.insertAdjacentHTML('beforeend', `<span class="kind">${esc(it.kinds[+btn.dataset.a])}</span>`); });
    if (!ok) b.classList.add('wrong');
    $('#fb').innerHTML = `<div class="fb ${ok ? 'right' : 'wrong'}"><b>${ok ? '✓ Rätt.' : 'Inte riktigt – rätt svar: ' + esc(correct) + (/[.?!]$/.test(correct) ? '' : '.')}</b> ${esc(it.why)}</div><div class="row"><button class="on" data-act="next">${idx + 1 < x.items.length ? 'Nästa' : 'Se resultat'} <span aria-hidden="true">→</span></button></div>`;
    $('#fb [data-act=next]').focus({ preventScroll: true });
  });

  $('#exbox').addEventListener('keydown', (e) => { const s = e.target.closest('span.seg'); if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); s.click(); } });
  document.addEventListener('keydown', (e) => {
    if (!$('#view-ova').classList.contains('on') || e.altKey || e.ctrlKey || e.metaKey) return;
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName) || $('#card-dialog').open) return;
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= 9) { const b = $(`#exbox [data-a="${n - 1}"]`); if (b && !b.disabled) { e.preventDefault(); b.click(); } }
  });

  /* ---------- Case ---------- */
  $('#timeline').innerHTML = D.caseSteps.map((s) => `<li class="reveal"><span class="ph" style="background:${phaseFill[s.phase]}">${phaseName[s.phase]}</span><div><h3>${esc(s.method)}</h3><p class="did">${esc(s.did)}</p><p class="why"><b>Varför:</b> ${esc(s.why)}</p></div></li>`).join('');

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: 0.2 });
    document.querySelectorAll('#timeline .reveal').forEach((li) => io.observe(li));
  } else document.querySelectorAll('#timeline .reveal').forEach((li) => li.classList.add('in'));

  /* ---------- Ordlista ---------- */
  const mark = (s, t) => { const e = esc(s); if (!t) return e; const i = s.toLowerCase().indexOf(t); return i < 0 ? e : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + t.length)) + '</mark>' + esc(s.slice(i + t.length)); };
  function renderGloss(q = '') {
    const t = q.trim().toLowerCase();
    const rows = D.glossary.filter((g) => !t || g.join(' ').toLowerCase().includes(t));
    $('#gloss tbody').innerHTML = rows.map(([sv, en, def]) => `<tr><td data-l="Svenska">${mark(sv, t)}</td><td data-l="Engelska">${mark(en, t)}</td><td data-l="Förklaring">${mark(def, t)}</td></tr>`).join('')
      || `<tr><td colspan="3" class="empty">Inga träffar på ”${esc(q.trim())}”. Prova ett kortare ord, eller sök på engelska.</td></tr>`;
    $('#gcount').textContent = t ? `${rows.length} av ${D.glossary.length} begrepp` : `${D.glossary.length} begrepp`;
  }
  $('#q').addEventListener('input', (e) => renderGloss(e.target.value));

  const setTop = () => document.documentElement.style.setProperty('--toph', ($('.top')?.offsetHeight || 64) + 10 + 'px');
  setTop(); addEventListener('resize', () => { setTop(); if ($('#models [data-model=dd]').classList.contains('on') && mapOrient && (isVert() ? 'v' : 'h') !== mapOrient) { const sel = fig.querySelector('.half.sel'); drawMap(); if (sel) markSelected('.half', 'phase', sel.dataset.phase); } });
  setModel('dd'); renderTemplates(); renderCards(); renderList(); renderEx(); renderGloss(); route();
}

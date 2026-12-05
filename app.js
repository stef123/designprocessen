{
  const D = window.DPA;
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
    views.forEach((n) => $('#view-' + n).classList.toggle('on', n === v));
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
  function showPhase(id) {
    const p = D.phases.find((x) => x.id === id);
    const ms = D.methods.filter((m) => m.phase === id).map((m) => esc(m.name)).join(', ');
    $('#phase-info').innerHTML = `<h2>${p.name}: ${esc(p.short)}</h2><p><span class="mode">${p.mode}.</span> ${esc(p.text)}</p><p><b>Metoder:</b> ${ms}</p>`;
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
    const st = D.dtSteps.find((x) => x.id === id);
    const dd = D.phases.find((p) => p.id === st.dd);
    const ms = st.methods.map((mid) => D.methods.find((m) => m.id === mid)).filter(Boolean)
      .map((m) => `<button class="mini" data-open="${m.id}">${esc(m.name)}</button>`).join(' ');
    $('#phase-info').innerHTML = `<h2>${st.name}: ${esc(st.sv)}</h2><p>${esc(st.text)}</p><p><b>Motsvarar i double diamond:</b> ${dd.name} – ${esc(dd.short.toLowerCase())}.</p><p class="minis"><b>Metoder i kursen:</b> ${ms}</p>`;
  }
  const leads = {
    dd: 'Fyra faser, två diamanter. Först hittar ni rätt problem, sedan rätt lösning. Klicka på en fas eller en metod.',
    dt: D.dtIntro + ' Klicka på ett steg.',
    both: 'Design thinking ovanpå double diamond. Samma tänk: design thinking lyfter empati och test, double diamond visar när ni öppnar upp och när ni väljer. Klicka på en cirkel.'
  };
  function setModel(m) {
    $('#models').querySelectorAll('button').forEach((b) => { const on = b.dataset.model === m; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('#model-lead').textContent = leads[m];
    if (m === 'dd') { drawDiamond(); showPhase('discover'); }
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
    $('#tpls').innerHTML = D.templates.map((t) => `<article class="card"><span class="tag">${phaseName[t.phase]}</span><h3>${esc(t.name)}</h3><p>${esc(t.text)}</p>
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
      .map((m) => `<article class="card">${cardHTML(m, false)}<button class="more" data-open="${m.id}">Hela kortet</button></article>`).join('');
  }
  $('#filters').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { filter = b.dataset.f; renderCards(); } });
  $('#cards').addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) openCard(b.dataset.open); });
  function openCard(id) {
    const m = D.methods.find((x) => x.id === id); if (!m) return;
    $('#dialog-body').innerHTML = cardHTML(m, true);
    const d = $('#card-dialog');
    try { d.showModal(); } catch (e) { d.setAttribute('open', ''); }
  }

  /* ---------- Öva ---------- */
  let cur = D.exercises[0].id, idx = 0, answered = false, right = 0;
  const scores = store.get('scores', {});
  function renderList() {
    $('#exlist').innerHTML = D.exercises.map((x) => {
      const sc = scores[x.id]; const on = x.id === cur;
      return `<button role="tab" aria-selected="${on}" class="${on ? 'on' : ''}" data-ex="${x.id}"><span>${esc(x.title)}</span><span class="score">${sc != null ? sc + '/' + x.items.length : ''}</span></button>`;
    }).join('');
  }
  function renderEx() {
    const x = D.exercises.find((e) => e.id === cur), it = x.items[idx];
    if (!it) {
      scores[x.id] = right; store.set('scores', scores); renderList();
      $('#exbox').innerHTML = `<h2>${esc(x.title)}</h2><p class="q">${right} av ${x.items.length} rätt.</p><p>${right === x.items.length ? 'Snyggt – du träffar rätt.' : 'Läs förklaringarna igen och prova en gång till.'}</p><div class="row"><button class="on" data-act="again">Gör om</button></div>`;
      return;
    }
    const opts = x.choose ? it.choices : x.options;
    $('#exbox').innerHTML = `<h2>${esc(x.title)}</h2><p>${esc(x.intro)}</p>
      <div class="progress" aria-hidden="true"><i style="width:${(idx / x.items.length) * 100}%"></i></div>
      <p class="q">${x.choose ? esc(it.q) + ': välj den bästa' : esc(it.q)}</p>
      <div class="answers ${x.choose ? 'col' : ''}">${opts.map((o, i) => `<button data-a="${i}">${esc(o)}</button>`).join('')}</div>
      <div id="fb" aria-live="polite"></div>`;
    answered = false;
  }
  $('#exlist').addEventListener('click', (e) => { const b = e.target.closest('[data-ex]'); if (b) { cur = b.dataset.ex; idx = 0; right = 0; renderList(); renderEx(); } });
  $('#exbox').addEventListener('click', (e) => {
    const x = D.exercises.find((q) => q.id === cur);
    if (e.target.closest('[data-act=again]')) { idx = 0; right = 0; return renderEx(); }
    if (e.target.closest('[data-act=next]')) { idx++; return renderEx(); }
    const b = e.target.closest('[data-a]'); if (!b || answered) return;
    answered = true;
    const it = x.items[idx], ok = +b.dataset.a === it.a; if (ok) right++;
    const correct = (x.choose ? it.choices : x.options)[it.a];
    $('#exbox').querySelectorAll('[data-a]').forEach((btn) => { btn.disabled = true; if (+btn.dataset.a === it.a) btn.classList.add('on'); });
    $('#fb').innerHTML = `<div class="fb ${ok ? 'right' : 'wrong'}"><b>${ok ? 'Rätt.' : 'Inte riktigt – rätt svar: ' + esc(correct) + '.'}</b> ${esc(it.why)}</div><div class="row"><button class="on" data-act="next">${idx + 1 < x.items.length ? 'Nästa' : 'Se resultat'}</button></div>`;
  });

  /* ---------- Case ---------- */
  $('#timeline').innerHTML = D.caseSteps.map((s) => `<li><span class="ph" style="background:${phaseFill[s.phase]}">${phaseName[s.phase]}</span><div><h3>${esc(s.method)}</h3><p class="did">${esc(s.did)}</p><p class="why"><b>Varför:</b> ${esc(s.why)}</p></div></li>`).join('');

  /* ---------- Ordlista ---------- */
  function renderGloss(q = '') {
    const t = q.trim().toLowerCase();
    $('#gloss tbody').innerHTML = D.glossary.filter((g) => !t || g.join(' ').toLowerCase().includes(t))
      .map(([sv, en, def]) => `<tr><td data-l="Svenska">${esc(sv)}</td><td data-l="Engelska">${esc(en)}</td><td data-l="Förklaring">${esc(def)}</td></tr>`).join('') || '<tr><td colspan="3">Inga träffar.</td></tr>';
  }
  $('#q').addEventListener('input', (e) => renderGloss(e.target.value));

  setModel('dd'); renderTemplates(); renderCards(); renderList(); renderEx(); renderGloss(); route();
}

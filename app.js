'use strict';
// Novellverkstan: five stations and a quiz about fiction – the short story's structure, narrators,
// showing instead of telling, descriptions of place and people, and figurative language in poems.
// core.js (stations, stars, sound, quiz, result) stays as the starter has it; the texts are in content.js.

const G = game({ id: 'novellverkstan', stations: [
  { id: 'kurva', max: 4, start: () => withExplore('kurva', startKurva) },
  { id: 'pers', max: 8, start: () => withExplore('pers', () => startSorter('pers')) },
  { id: 'visa', max: 6, start: () => withExplore('visa', () => startSorter('visa')) },
  { id: 'skildr', max: 5, start: () => withExplore('skildr', startSkildr) },
  { id: 'bild', max: 8, start: () => withExplore('bild', () => startSorter('bild')) },
  { id: 'quiz', max: 8, start: startQuiz },
] });
const { feedback } = G;
const MAX = { kurva: 4, pers: 8, visa: 6, skildr: 5, bild: 8, quiz: 8 };
// a station is "klar" (mastered) at three quarters right on the first try
const NEED = (sid) => Math.ceil(MAX[sid] * 0.75);
// the starter's result, plus mastery and a question to talk about in class
function finish(sid, got, max, el, text) {
  G.finish(sid, got, max, el, text);
  const done = el?.querySelector('.done'); if (!done) return;
  const klar = got >= NEED(sid); const again = done.querySelector('[data-again]');
  if (again?.previousElementSibling?.tagName === 'BR') again.previousElementSibling.remove();
  again?.insertAdjacentHTML('beforebegin', `<span class="mastery-line">${klar
    ? '<span class="mk">✔</span>Stationen är <b>klar</b>.'
    : `Klar blir stationen vid ${NEED(sid)} av ${max} rätt på första försöket – fel du gör kommer tillbaka och tränas.`}</span>
    <span class="discuss"><b>Prata om det:</b> ${esc(DISCUSS[sid])}</span>`);
  showMastery();
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const later = (fn, ms) => { const t = setTimeout(fn, ms); G.cleanups.push(() => clearTimeout(t)); };

// ---------- drag a card onto a target (pointer events: finger, pen and mouse) ----------
function draggable(el, targetSel, onDrop) {
  el.addEventListener('pointerdown', (e) => {
    if (el.dataset.lock === '1' || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const sx = e.clientX; const sy = e.clientY; let moved = false; let over = null;
    try { el.setPointerCapture(e.pointerId); } catch { /* not capturable */ }
    const move = (ev) => {
      const dx = ev.clientX - sx; const dy = ev.clientY - sy;
      if (!moved && Math.hypot(dx, dy) < 8) return;
      moved = true; el.classList.add('dragging'); el.style.transform = `translate(${dx}px,${dy}px) rotate(${Math.max(-4, Math.min(4, dx / 40))}deg)`;
      el.style.pointerEvents = 'none';
      const t = document.elementFromPoint(ev.clientX, ev.clientY)?.closest(targetSel);
      el.style.pointerEvents = '';
      const ok = t && !t.disabled ? t : null;
      if (ok !== over) { over?.classList.remove('over'); over = ok; over?.classList.add('over'); }
    };
    const up = (ev) => {
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
      el.classList.remove('dragging'); el.style.transform = ''; over?.classList.remove('over');
      if (moved) { el.dataset.dragged = String(performance.now()); if (over && ev.type === 'pointerup') onDrop(over); }
    };
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  });
}

// a press taken on pointerup (some phones drop the click after a drag); keyboard presses still come as click
let lastPress = -1e9;
// the click that follows a handled press must not land on whatever appeared under the finger
document.addEventListener('click', (e) => { if (performance.now() - lastPress < 300) { e.stopPropagation(); e.preventDefault(); } }, true);
function onPress(btn, fn) {
  let down = false;
  btn.onpointerdown = (e) => { down = e.isPrimary; };
  btn.onpointerleave = () => { down = false; };
  btn.onpointerup = (e) => {
    if (!down) return; down = false;
    if (performance.now() - (+btn.dataset.dragged || 0) < 50) return;   // the end of a drag is no press
    e.preventDefault(); lastPress = performance.now(); if (!btn.disabled && !btn.hidden) fn();
  };
  btn.onclick = () => { if (performance.now() - lastPress < 300) return; if (!btn.disabled) fn(); };
  if (btn.getAttribute('role') === 'button') btn.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } };
}

// ---------- the story curve (tension over time), drawn as SVG ----------
const CURVE_PTS = [[38, 122], [165, 90], [292, 38], [372, 114]];
function curveSVG(states = []) {
  const lab = [[30, 156, 'start'], [165, 124, 'middle'], [292, 18, 'middle'], [380, 150, 'end']];
  const pts = CURVE_PTS.map(([x, y], i) => {
    const st = states[i] || ''; const mark = st === 'right' ? '✔' : st === 'wrong' ? '✘' : String(i + 1);
    return `<g class="pt ${st}"><circle cx="${x}" cy="${y}" r="14"/><text x="${x}" y="${y + 5.5}" text-anchor="middle" class="num">${mark}</text>
      <text x="${lab[i][0]}" y="${lab[i][1]}" text-anchor="${lab[i][2]}" class="lab">${ROLES[i].short}</text></g>`;
  }).join('');
  return `<svg viewBox="0 0 400 162" class="curve" role="img" aria-label="Spänningskurva: anslag, konflikten växer, vändpunkt, slut">
    <line x1="8" y1="150" x2="8" y2="10" class="axis"/><path d="M4,18 L8,8 L12,18" class="axis"/>
    <path d="M14,128 C 70,124 120,104 165,90 C 215,74 255,40 292,38 C 330,36 352,80 372,114 L 392,128" class="line"/>
    ${pts}</svg>`;
}

// ---------- Station 1: put the four parts of a short story in order ----------
function startKurva() {
  const stories = shuffle(STORIES).slice(0, 4); let si = 0; let got = 0;
  $('kurva-play').hidden = false; $('kurva-result').innerHTML = '';
  const slotsEl = $('kurva-slots'); const tray = $('kurva-tray'); const fb = $('kurva-fb'); const next = $('kurva-next');
  let placed = []; let state = []; let tries = 0; let order = [];
  const cur = () => stories[si];
  const text = (k) => cur()[k + 1];
  const draw = () => {
    $('kurva-curve').innerHTML = curveSVG(placed.map((k, i) => (k == null ? '' : state[i] || 'filled')));
    slotsEl.innerHTML = ROLES.map((r, i) => {
      const k = placed[i]; const st = state[i] || '';
      return `<li><button class="slot ${k == null ? 'empty' : 'filled'} ${st}" type="button" data-slot="${i}" ${st === 'right' ? 'disabled' : ''}
        aria-label="${i + 1}. ${esc(r.label)}${k == null ? ': tom' : ': ' + esc(text(k))}"><span class="sl"><span class="mk" aria-hidden="true">${st === 'right' ? '✔' : st === 'wrong' ? '✘' : i + 1}</span>${esc(r.label)}</span>${k == null ? '' : `<span class="pt">${esc(text(k))}</span>`}</button></li>`;
    }).join('');
    tray.innerHTML = order.filter((k) => !placed.includes(k)).map((k) => `<button class="piece" type="button" data-k="${k}">${esc(text(k))}</button>`).join('');
    slotsEl.querySelectorAll('.slot.filled:not([disabled])').forEach((b) => onPress(b, () => { const i = +b.dataset.slot; if (placed[i] == null || busy) return; placed[i] = null; state[i] = ''; draw(); }));
    tray.querySelectorAll('.piece').forEach((b) => {
      onPress(b, () => put(+b.dataset.k));
      draggable(b, '.slot.empty', (t) => put(+b.dataset.k, +t.dataset.slot));
    });
  };
  let busy = false;
  const put = (k, at) => {
    if (busy) return;
    const i = at ?? placed.findIndex((x) => x == null); if (i < 0 || placed[i] != null) return;
    placed[i] = k; state[i] = ''; G.tone(392 + i * 70, 0.08, 0.08); draw();
    if (placed.every((x) => x != null)) check();
  };
  const check = () => {
    tries++; let wrongAt = -1;
    placed.forEach((k, i) => { const ok = k === i; state[i] = ok ? 'right' : 'wrong'; if (!ok && wrongAt < 0) wrongAt = i; });
    draw();
    if (wrongAt < 0) {
      if (tries === 1) got++;
      feedback(fb, true, `<span class="mk">✔</span>Rätt ordning! Anslag → konflikten växer → vändpunkt → slut. ${tries === 1 ? 'Första försöket!' : ''}`);
      next.hidden = false; next.textContent = si < stories.length - 1 ? 'Nästa novell' : 'Se resultatet';
    } else {
      G.sk('hint'); busy = true;
      const k = placed[wrongAt];
      feedback(fb, false, `<span class="mk">✘</span>Ruta ${wrongAt + 1} ska vara <b>${esc(ROLES[wrongAt].label)}</b>. ${esc(ROLES[wrongAt].why)} Delen du lade där är snarare <b>${esc(ROLES[k].label.toLowerCase())}</b>: ${esc(ROLES[k].what)}. De rätta delarna ligger kvar – flytta de andra.`);
      later(() => { busy = false; placed = placed.map((x, i) => (state[i] === 'right' ? x : null)); state = state.map((s) => (s === 'right' ? s : '')); draw(); }, 1500);
    }
  };
  const show = () => {
    placed = [null, null, null, null]; state = []; tries = 0; busy = false; order = shuffle([0, 1, 2, 3]);
    if (order.every((k, i) => k === i)) order.reverse();
    $('kurva-title').textContent = cur()[0]; $('kurva-count').textContent = `${si + 1}/${stories.length}`;
    fb.textContent = ''; fb.className = 'feedback'; next.hidden = true; draw();
  };
  onPress(next, () => {
    si++; if (si < stories.length) { show(); return; }
    $('kurva-play').hidden = true; $('kurva-count').textContent = '';
    finish('kurva', got, stories.length, $('kurva-result'), 'noveller i rätt ordning på första försöket.<br><span class="now">Det här kan du nu: hur en novell är uppbyggd – anslag, en konflikt som växer, en vändpunkt och ett slut som ofta är öppet.</span>');
  });
  show();
}

// ---------- the three sorting stations share one engine ----------
const BILD_ITEMS = POEMS.flatMap(([title, lines]) => lines.map(([text, bin, why], li) => ({ text, bin, why, title, lines: lines.map((l) => l[0]), li })));
const SORTERS = {
  pers: { n: 8, layout: 'three', bins: () => PERS_BINS,
    items: () => shuffle(PERS).slice(0, 8).map(([text, bin, why]) => ({ text, bin, why })),
    hint: () => 'Leta efter "jag" eller "vi". Får vi veta vad en person tänker – eller flera? Vet berättaren något om framtiden?',
    now: 'Det här kan du nu: se vem som berättar – en jag-berättare, en berättare nära en person eller en allvetande berättare – och vad det gör med vad du får veta.' },
  visa: { n: 6, layout: 'four',
    items: () => shuffle(SHOW).slice(0, 6).map(([name, bin, text, why]) => {
      const near = NEAR.filter((p) => p.includes(bin)).flat();
      const opts = shuffle([bin, ...shuffle(FEELINGS.filter((f) => f !== bin && !near.includes(f))).slice(0, 3)]);
      return { name, text, bin, why, opts };
    }),
    bins: (it) => it.opts.map((f) => ({ id: f, label: cap(f), sub: '', sym: '', m: '#7a3e6b', def: '' })),
    hint: () => 'Titta på vad personen gör med kroppen. Hur skulle du själv känna dig om du gjorde så?',
    now: 'Det här kan du nu: läsa det som inte står rakt ut – känslor som gestaltas genom handlingar, kroppen och detaljer.' },
  bild: { n: 8, layout: 'four', bins: () => BILD_BINS,
    // two of each kind, so every round has all four
    items: () => shuffle(['lik', 'met', 'bes', 'rak'].flatMap((k) => shuffle(BILD_ITEMS.filter((i) => i.bin === k)).slice(0, 2))),
    hint: () => 'Står det "som" eller "likt" i en jämförelse? Sägs något VARA något annat? Gör en sak något som bara människor gör?',
    now: 'Det här kan du nu: känna igen bildspråk i en dikt – liknelse, metafor och besjälning – och se när en rad säger det rakt ut.' },
};
for (const sid of Object.keys(SORTERS)) {
  $(sid).insertAdjacentHTML('beforeend', `
    <div class="play" id="${sid}-play">
      <div class="dragzone"><div class="argcard ${sid}" id="${sid}-card" role="group" aria-roledescription="kort att dra" aria-live="polite"></div></div>
      <div class="bins ${SORTERS[sid].layout}" id="${sid}-bins"></div>
      <button class="primary keep" id="${sid}-next" type="button" hidden>Nästa</button>
      <p class="feedback" id="${sid}-fb" aria-live="assertive"></p>
    </div>
    <div class="result" id="${sid}-result"></div>`);
}

function startSorter(sid) {
  const cfg = SORTERS[sid];
  const card = $(sid + '-card'); const binsEl = $(sid + '-bins'); const fb = $(sid + '-fb'); const next = $(sid + '-next');
  const play = $(sid + '-play'); const result = $(sid + '-result');
  play.hidden = false; result.innerHTML = ''; fb.textContent = ''; fb.className = 'feedback';
  const queue = cfg.items().map((it) => ({ ...it }));
  let pos = 0; let got = 0; let streak = 0; let done = 0; let item = null; let locked = false; let bins = [];
  const binOf = (id) => bins.find((b) => b.id === id);

  const showCount = () => {
    $(sid + '-count').textContent = `${Math.min(done + 1, cfg.n)}/${cfg.n}${item?.repeat ? ' · ny chans' : ''}${streak >= 2 ? ` · 🔥 ${streak} i rad` : ''}`;
  };
  const show = () => {
    item = queue[pos]; locked = false; card.dataset.lock = '0'; bins = cfg.bins(item);
    if (item.lines) card.innerHTML = `<span class="ptitle">${esc(item.title)}</span>` + item.lines.map((l, i) => (i === item.li ? `<mark>${esc(l)}</mark>` : `<span class="dim">${esc(l)}</span>`)).join('');
    else card.innerHTML = esc(item.text);
    card.classList.remove('placed'); card.setAttribute('aria-label', item.text);
    binsEl.innerHTML = bins.map((b) => `<button class="bin" type="button" data-bin="${b.id}" style="--m:${b.m}" aria-label="${esc(b.label)}${b.sub ? ': ' + esc(b.sub) : ''}">
      ${b.sym ? `<span class="sym" aria-hidden="true">${b.sym}</span>` : ''}<span class="bl"><b>${esc(b.label)}</b>${b.sub ? `<small>${esc(b.sub)}</small>` : ''}</span><span class="mk" aria-hidden="true"></span></button>`).join('');
    binsEl.querySelectorAll('.bin').forEach((b) => onPress(b, () => answer(b.dataset.bin)));
    fb.textContent = ''; fb.className = 'feedback'; next.hidden = true; showCount();
  };
  const rightText = () => {
    if (sid === 'visa') return `Rätt – <b>${esc(item.bin)}</b>. ${esc(item.why)} Berättat hade det blivit: <i>"${esc(item.name)} var ${esc(item.bin)}."</i>`;
    return `Rätt – <b>${esc(binOf(item.bin).label)}</b>. ${esc(item.why)}`;
  };
  const answer = (binId) => {
    if (locked) return;
    const btn = binsEl.querySelector(`[data-bin="${binId}"]`);
    if (!btn || btn.disabled) return;
    if (binId === item.bin) {
      locked = true; card.dataset.lock = '1'; card.classList.add('placed');
      btn.classList.add('right'); btn.querySelector('.mk').textContent = '✔';
      if (!item.missed && !item.repeat) { got++; streak++; } else if (!item.repeat) streak = 0;
      if (item.missed && !item.repeat) queue.push({ ...item, missed: false, repeat: true });
      done += item.repeat ? 0 : 1;
      feedback(fb, true, `<span class="mk">✔</span>${rightText()}`);
      next.hidden = false; next.textContent = pos < queue.length - 1 ? 'Nästa' : 'Se resultatet'; showCount();
    } else {
      const chosen = binOf(binId); item.missed = true; streak = 0;
      btn.classList.add('wrong'); btn.disabled = true; btn.querySelector('.mk').textContent = '✘';
      G.sk('hint');
      feedback(fb, false, `<span class="mk">✘</span>Inte <b>${esc(chosen.label.toLowerCase())}</b>. ${esc(chosen.def)} <br><b>Så här kan du tänka:</b> ${esc(cfg.hint(item))} Prova igen!`);
      showCount();
    }
  };
  onPress(next, () => {
    pos++;
    if (pos < queue.length) { show(); return; }
    play.hidden = true; $(sid + '-count').textContent = '';
    finish(sid, got, cfg.n, result, `rätt på första försöket.<br><span class="now">${esc(cfg.now)}</span>`);
  });
  card._drop = (t) => answer(t.dataset.bin);
  show();
}
for (const sid of Object.keys(SORTERS)) { const card = $(sid + '-card'); draggable(card, '.bin', (t) => card._drop?.(t)); }

// ---------- Station 4: mark the description of the place or of the person ----------
function startSkildr() {
  const first = Math.random() < 0.5 ? 'm' : 'p';
  const queue = shuffle(SCENES).slice(0, 5).map((segs, i) => ({ segs, want: i % 2 ? (first === 'm' ? 'p' : 'm') : first }));
  let pos = 0; let got = 0; let done = 0; let item = null; let marked = new Set(); let checked = false;
  $('skildr-play').hidden = false; $('skildr-result').innerHTML = '';
  const box = $('skildr-text'); const fb = $('skildr-fb'); const chk = $('skildr-check'); const next = $('skildr-next');
  const draw = () => {
    box.innerHTML = item.segs.map(([t, k], i) => {
      let cls = marked.has(i) ? 'seg on' : 'seg'; let mk = '';
      if (checked) {
        const want = k === item.want;
        if (want && marked.has(i)) { cls += ' right'; mk = '✔'; } else if (!want && marked.has(i)) { cls += ' wrong'; mk = '✘'; } else if (want) { cls += ' missed'; mk = '✘ missad'; }
      }
      return `<span class="${cls}" role="button" tabindex="0" aria-pressed="${marked.has(i)}" data-i="${i}">${esc(t)}${mk ? `<b class="mk2" aria-hidden="true"> ${mk}</b>` : ''}</span>`;
    }).join(' ');
    if (!checked) box.querySelectorAll('.seg').forEach((s) => onPress(s, () => { const i = +s.dataset.i; marked.has(i) ? marked.delete(i) : marked.add(i); G.tone(marked.has(i) ? 520 : 400, 0.06, 0.06); draw(); chk.disabled = !marked.size; }));
  };
  const show = () => {
    item = queue[pos]; marked = new Set(); checked = false;
    $('skildr-task').innerHTML = `Tryck på allt som är <b>${KINDS[item.want].label}</b> – det som ${KINDS[item.want].what}. Tryck igen för att ångra.`;
    $('skildr-count').textContent = `${Math.min(done + 1, 5)}/5${item.repeat ? ' · ny chans' : ''}`;
    fb.textContent = ''; fb.className = 'feedback'; chk.hidden = false; chk.disabled = true; next.hidden = true; draw();
  };
  onPress(chk, () => {
    if (checked || !marked.size) return;
    checked = true; draw();
    const errs = item.segs.map(([t, k], i) => [t, k, i]).filter(([, k, i]) => (k === item.want) !== marked.has(i));
    const short = (t) => (t.length > 46 ? t.slice(0, 44).replace(/\s+\S*$/, '') + ' …' : t);
    if (!errs.length) {
      if (!item.repeat) { got++; done++; }
      feedback(fb, true, `<span class="mk">✔</span>Rätt! Du hittade all ${KINDS[item.want].label}.`);
    } else {
      G.sk('hint');
      if (!item.repeat) { done++; queue.push({ ...item, repeat: true }); }
      feedback(fb, false, '<span class="mk">✘</span>' + errs.map(([t, k, i]) => (marked.has(i)
        ? `"${esc(short(t))}" är <b>${KINDS[k].label}</b> – den ${KINDS[k].what}.`
        : `Du missade "${esc(short(t))}" – den ${KINDS[k].what}, alltså ${KINDS[k].label}.`)).join('<br>') + (item.repeat ? '' : '<br>Texten kommer tillbaka senare i omgången.'));
    }
    chk.hidden = true; next.hidden = false; next.textContent = pos < queue.length - 1 ? 'Nästa text' : 'Se resultatet';
  });
  onPress(next, () => {
    pos++; if (pos < queue.length) { show(); return; }
    $('skildr-play').hidden = true; $('skildr-count').textContent = '';
    finish('skildr', got, 5, $('skildr-result'), 'texter rätt markerade på första försöket.<br><span class="now">Det här kan du nu: skilja miljöskildring från personskildring och handling – och se hur de tillsammans bygger en scen.</span>');
  });
  show();
}

// ---------- the worked example and the word lists ----------
(() => {
  const ex = STORIES[0];
  $('guide-title').textContent = ex[0];
  $('guide-curve').innerHTML = curveSVG(['right', 'right', 'right', 'right']);
  $('guide-example').innerHTML = ROLES.map((r, i) => `<li><span class="role role-${r.id}">${esc(r.label)}</span> ${esc(ex[i + 1])}<br><small>${esc(r.why)}</small></li>`).join('');
  $('guide-pers').innerHTML = PERS_BINS.map((b) => `<li><b>${b.label}</b> – ${esc(b.def)}</li>`).join('');
  $('guide-bild').innerHTML = BILD_BINS.map((b) => `<li><b>${b.label}</b> – ${esc(b.def)}</li>`).join('');
})();

// ---------- mastery on the start screen: which stations are "klar" ----------
function showMastery() {
  const stars = G.store.get('stars', {}); let n = 0;
  for (const sid of Object.keys(MAX)) {
    const klar = (stars[sid] || 0) >= NEED(sid); if (klar) n++;
    const el = $('klar-' + sid); if (el) el.hidden = !klar;
  }
  const ids = Object.keys(MAX).length;
  $('mastery').innerHTML = `<span class="mbar" aria-hidden="true"><span style="width:${Math.round(100 * n / ids)}%"></span></span><span>${n} av ${ids} stationer klara</span>`;
  $('mastery').setAttribute('aria-label', `${n} av ${ids} stationer klara. En station är klar vid tre fjärdedelar rätt på första försöket.`);
}
showMastery();

// ---------- try it first: a live model before the first round of a station ----------
const explored = new Set();
function exploreView(sid, i) {
  const cfg = EXPLORE[sid]; const st = cfg.steps[i];
  if (sid === 'kurva') {
    const ex = STORIES[0];
    return { svg: curveSVG(ROLES.map((r, k) => (k < i ? 'right' : k === i ? 'filled' : ''))),
      html: `<p class="extext">${esc(ex[i + 1])}</p><p class="exnote"><b>${esc(ROLES[i].label)}.</b> ${esc(ROLES[i].why)}</p>` };
  }
  if (sid === 'skildr') {
    const segs = SCENES[cfg.scene];
    return { html: `<p class="extext">${segs.map(([t, k]) => (k === st.kind ? `<mark>${esc(t)}</mark>` : `<span class="dim">${esc(t)}</span>`)).join(' ')}</p><p class="exnote">${esc(st.note)}</p>` };
  }
  return { html: `<p class="extext">${esc(st.text)}</p><p class="exnote">${esc(st.note)}</p>` };
}
function withExplore(sid, start) {
  start();
  const sec = $(sid); const play = $(sid + '-play'); const task = sec.querySelector(':scope > .task');
  let box = $(sid + '-explore');
  if (explored.has(sid)) { if (box) box.hidden = true; if (task) task.hidden = false; return; }
  const cfg = EXPLORE[sid]; const labels = cfg.steps.map((s) => (typeof s === 'string' ? s : s.label));
  if (!box) {
    sec.querySelector('h2').insertAdjacentHTML('afterend', `<div class="card explore" id="${sid}-explore">
      <h3>${esc(cfg.title)}</h3>
      ${cfg.control === 'slider'
        ? `<label class="exlabel" for="${sid}-range">${esc(cfg.label)}: <b id="${sid}-rangeval"></b></label>
           <input type="range" class="exrange" id="${sid}-range" min="0" max="${labels.length - 1}" step="1" value="0">
           <div class="ticks" aria-hidden="true"${sid === 'kurva' ? ' hidden' : ''}>${labels.map((l) => `<span>${esc(l)}</span>`).join('')}</div>`
        : `<div class="seg3" role="radiogroup" aria-label="${esc(cfg.label)}">${labels.map((l, i) => `<button type="button" role="radio" data-i="${i}">${esc(l)}</button>`).join('')}</div>`}
      <div class="exview" id="${sid}-exsvg"></div>
      <div class="exview" id="${sid}-exview" aria-live="polite"></div>
      <p class="rule">${esc(cfg.rule)}</p>
      <button class="primary" type="button" id="${sid}-ready">Jag har provat – starta omgången</button>
    </div>`);
    box = $(sid + '-explore');
  }
  let seen = new Set();
  const set = (i) => {
    seen.add(i);
    const v = exploreView(sid, i);
    $(sid + '-exsvg').innerHTML = v.svg || ''; $(sid + '-exsvg').hidden = !v.svg;
    $(sid + '-exview').innerHTML = v.html;
    if (cfg.control === 'slider') { $(sid + '-range').value = i; $(sid + '-rangeval').textContent = labels[i]; $(sid + '-range').setAttribute('aria-valuetext', labels[i]); }
    else box.querySelectorAll('.seg3 button').forEach((b) => { const on = +b.dataset.i === i; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
    G.tone(330 + i * 60, 0.06, 0.08);
  };
  if (cfg.control === 'slider') $(sid + '-range').oninput = (e) => set(+e.target.value);
  else box.querySelectorAll('.seg3 button').forEach((b) => onPress(b, () => set(+b.dataset.i)));
  onPress($(sid + '-ready'), () => { explored.add(sid); box.hidden = true; play.hidden = false; if (task) task.hidden = false; window.scrollTo(0, 0); });
  box.hidden = false; play.hidden = true; if (task) task.hidden = true;
  seen = new Set(); set(0);
}

// ---------- the final quiz: a wrong answer explains THIS mistake, and the question comes back ----------
function startQuiz() {
  const n = 8; const queue = shuffle(BANK).slice(0, n).map((q) => ({ q }));
  let pos = 0; let got = 0; let done = 0; let streak = 0;
  const box = $('q-choices'); const fb = $('q-fb'); const next = $('q-next');
  const show = () => {
    const it = queue[pos]; const [q, ...rest] = it.q; const answers = rest.slice(0, -1);
    $('q-count').textContent = `${Math.min(done + 1, n)}/${n}${it.repeat ? ' · ny chans' : ''}${streak >= 2 ? ` · ${streak} i rad` : ''}`;
    $('q-text').innerHTML = esc(q); fb.textContent = ''; fb.className = 'feedback'; next.hidden = true;
    box.innerHTML = ''; let over = false;
    for (const a of shuffle(answers)) {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = a; box.append(b);
      b.addEventListener('click', () => {
        if (over) return; over = true;
        const why = rest[rest.length - 1]; const ok = a === answers[0];
        box.querySelectorAll('button').forEach((x) => { x.disabled = true; if (x.textContent === answers[0]) { x.classList.add('right'); x.insertAdjacentHTML('afterbegin', '<span class="mk" aria-hidden="true">✔</span>'); } });
        if (ok) {
          if (!it.repeat) { got++; done++; streak++; }
          feedback(fb, true, `<span class="mk">✔</span>Rätt! ${esc(why)}`);
        } else {
          b.classList.add('wrong'); b.insertAdjacentHTML('afterbegin', '<span class="mk" aria-hidden="true">✘</span>'); G.sk('hint'); streak = 0;
          if (!it.repeat) { done++; queue.push({ q: it.q, repeat: true }); }
          const not = QUIZ_WHY_NOT[a];
          feedback(fb, false, `<span class="mk">✘</span>Inte "${esc(a)}".${not ? ' ' + esc(not) : ''}<br><b>Så här är det:</b> rätt svar är "${esc(answers[0])}". ${esc(why)}${it.repeat ? '' : '<br>Frågan kommer tillbaka senare i omgången.'}`);
        }
        next.hidden = false; next.textContent = pos < queue.length - 1 ? 'Nästa fråga' : 'Se resultatet';
      });
    }
  };
  next.onclick = () => {
    pos++; if (pos < queue.length) { show(); return; }
    $('q-count').textContent = ''; $('q-text').textContent = ''; box.innerHTML = ''; next.hidden = true; fb.textContent = ''; fb.className = 'feedback';
    finish('quiz', got, n, box, 'rätt på första försöket.<br><span class="now">Det här kan du nu: använda begreppen för att prata om hur en novell och en dikt är byggda – uppbyggnad, berättare, gestaltning, skildring och bildspråk.</span>');
  };
  show();
}

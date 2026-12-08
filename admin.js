/* admin.js – your creator studio. Edits a DRAFT saved in this browser; "Publish" downloads data.js for the live site. */
(function () {
  const { $, $$, esc, Store, uid, fmtDate, CATS, FUNDS, STATUSES, resizeImage, logoHTML } = IP;
  const C = window.SITE_CONFIG;
  let data = Store.load();
  const view = $('#view');
  const newest = (a, b) => new Date(b.createdAt) - new Date(a.createdAt);
  const toLocalInput = iso => { const d = new Date(iso || Date.now()); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16); };

  function persist() {
    try { Store.save(data); } catch (e) { alert('Your browser could not save this (storage full?). Try smaller images, then download data.js to free space.'); }
    pill();
  }
  function pill() { $('#draft-pill').innerHTML = Store.hasDraft() ? '● <b>Unpublished changes</b>' : '✓ Matches live site'; }

  /* ---------- login ---------- */
  function showApp() { $('#login').hidden = true; $('#app').hidden = false; go('dashboard'); }
  if (sessionStorage.getItem('ip_admin') === '1') showApp(); else { $('#login').hidden = false; }
  $('#login-form').addEventListener('submit', e => {
    e.preventDefault();
    if ($('#pw').value.trim() === String(C.adminPassword).trim()) { sessionStorage.setItem('ip_admin', '1'); showApp(); }
    else $('#login-msg').textContent = 'Wrong password.';
  });
  $('#logout').onclick = e => { e.preventDefault(); sessionStorage.removeItem('ip_admin'); location.reload(); };
  $$('.nv').forEach(b => b.onclick = () => go(b.dataset.view));

  function go(name) {
    $$('.nv').forEach(b => b.classList.toggle('on', b.dataset.view === name));
    ({ dashboard, calls: callsList, news: newsList, publish })[name](); pill(); window.scrollTo(0, 0);
  }

  /* ---------- dashboard ---------- */
  function dashboard() {
    const active = data.calls.filter(c => c.status === 'Active').length;
    view.innerHTML = `<h1>Welcome back, ${esc(C.ownerName)}</h1><p class="sub">Write, edit and delete your calls and articles here.</p>
      <div class="stats">
        <div class="stat"><b>${active}</b>Active calls</div><div class="stat"><b>${data.calls.length}</b>Total calls (history)</div>
        <div class="stat"><b>${data.news.length}</b>Articles</div></div>
      <div class="btnrow"><button class="btn" id="n1">+ New recommendation</button><button class="btn ghost" id="n2">+ New article</button></div>
      <div class="notice ${Store.hasDraft() ? '' : 'ok'}">${Store.hasDraft()
        ? '<b>You have unpublished changes.</b> Visitors can\'t see them yet. Go to <b>Publish &amp; backup</b> and follow the 3 steps.'
        : 'Everything here matches what visitors see.'}</div>`;
    $('#n1').onclick = () => callForm(); $('#n2').onclick = () => newsForm();
  }

  /* ---------- recommendations list ---------- */
  function callsList() {
    const items = [...data.calls].sort(newest);
    view.innerHTML = `<div class="head"><div><h1>Recommendations</h1><p class="sub">All calls, including history. Change a status when a call finishes; delete only when you're sure.</p></div>
      <button class="btn" id="add">+ New call</button></div>
      <div class="table">${items.length ? items.map(c => `<div class="row" data-id="${esc(c.id)}">
        <div class="nm">${logoHTML(c)}<div><b>${esc(c.name)}${c.isDemo ? ' (demo)' : ''}</b><small>${esc(c.symbol)} · ${CATS[c.category]} · ${fmtDate(c.createdAt)}</small></div></div>
        <div>${esc(c.currency)}${esc(c.price)}</div>
        <select data-status aria-label="Status">${STATUSES.map(s => `<option${s === c.status ? ' selected' : ''}>${s}</option>`).join('')}</select>
        <div class="acts"><button class="btn small ghost" data-edit>Edit</button><button class="btn small danger" data-del>Delete</button></div></div>`).join('')
        : '<div class="empty">No calls yet. Press “+ New call”.</div>'}</div>`;
    $('#add').onclick = () => callForm();
    view.onclick = e => {
      const row = e.target.closest('.row'); if (!row) return; const c = data.calls.find(x => x.id === row.dataset.id);
      if (e.target.matches('[data-edit]')) callForm(c);
      if (e.target.matches('[data-del]') && confirm(`Delete "${c.name}"? It will also disappear from the public history.`)) { data.calls = data.calls.filter(x => x.id !== c.id); persist(); callsList(); }
    };
    view.onchange = e => { if (e.target.matches('[data-status]')) { const row = e.target.closest('.row'); data.calls.find(x => x.id === row.dataset.id).status = e.target.value; persist(); } };
  }

  /* ---------- recommendation form ---------- */
  function callForm(c) {
    const isNew = !c;
    c = c ? JSON.parse(JSON.stringify(c)) : { id: uid(), category: 'short', status: 'Active', fundamentals: {}, createdAt: new Date().toISOString() };
    const f = c.fundamentals || {};
    view.onclick = null; view.onchange = null;
    view.innerHTML = `<form class="form" id="cf" novalidate>
      <div class="head"><h1>${isNew ? 'New recommendation' : 'Edit recommendation'}</h1><button type="button" class="btn ghost" id="cancel">← Back</button></div>
      <div class="panel"><h3>The call</h3>
        <div class="grid3">
          <label>Section<select name="category">${Object.entries(CATS).map(([k, v]) => `<option value="${k}"${k === c.category ? ' selected' : ''}>${v}</option>`).join('')}</select></label>
          <label>Stock name<input name="name" required value="${esc(c.name)}" placeholder="e.g. Tata Motors"></label>
          <label>Symbol<input name="symbol" required value="${esc(c.symbol)}" placeholder="e.g. TATAMOTORS or AAPL"></label></div>
        <div class="grid3">
          <label>Price when I posted<input name="price" required value="${esc(c.price)}" placeholder="e.g. 1,250.00"></label>
          <label>Target <span class="opt">(optional)</span><input name="target" value="${esc(c.target)}"></label>
          <label>Stop-loss <span class="opt">(optional)</span><input name="stopLoss" value="${esc(c.stopLoss)}"></label></div>
        <div class="grid2">
          <label>Status<select name="status">${STATUSES.map(s => `<option${s === c.status ? ' selected' : ''}>${s}</option>`).join('')}</select></label>
          <label>Date &amp; time<input type="datetime-local" name="createdAt" value="${toLocalInput(c.createdAt)}"></label></div>
        <label>Logo <span class="opt">(paste an image link, or upload a small image)</span>
          <input name="logo" value="${c.logo && !c.logo.startsWith('data:') ? esc(c.logo) : ''}" placeholder="https://… (optional)"><input type="file" id="logofile" accept="image/*"></label>
        <div id="logoprev">${c.logo ? `<img class="thumb" src="${esc(c.logo)}" alt="">` : ''}</div></div>
      <div class="panel"><h3>Fundamentals</h3>
        <p class="sub">Open Screener or Tickertape with the buttons, then type the numbers in.</p>
        <div class="btnrow" style="margin:0 0 16px"><button type="button" class="btn small ghost" id="scr">Open Screener / Yahoo ↗</button><a class="btn small ghost" href="https://www.tickertape.in/" target="_blank" rel="noopener">Open Tickertape ↗</a></div>
        <div class="grid3">${FUNDS.map(([k, l]) => `<label>${l}<input name="f_${k}" value="${esc(f[k])}"></label>`).join('')}</div></div>
      <div class="panel"><h3>Why I prefer this stock now</h3>
        <label>My opinion<textarea name="opinion" rows="6" required>${esc(c.opinion)}</textarea></label></div>
      <div class="btnrow"><button class="btn" type="submit">${isNew ? 'Post it' : 'Save changes'}</button><button type="button" class="btn ghost" id="cancel2">Cancel</button></div></form>`;
    const form = $('#cf');
    $('#cancel').onclick = $('#cancel2').onclick = () => go('calls');
    $('#logofile').onchange = async e => {
      const file = e.target.files[0]; if (!file) return;
      c.logo = await resizeImage(file, 160, 'image/png', 0.9); form.logo.value = ''; $('#logoprev').innerHTML = `<img class="thumb" src="${c.logo}" alt="">`;
    };
    $('#scr').onclick = () => {
      const s = form.symbol.value.trim(); if (!s) return alert('Type the symbol first.');
      window.open(form.category.value === 'us' ? `https://finance.yahoo.com/quote/${encodeURIComponent(s)}` : `https://www.screener.in/company/${encodeURIComponent(s)}/`, '_blank');
    };
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.name.value.trim() || !form.symbol.value.trim() || !form.price.value.trim() || !form.opinion.value.trim()) return alert('Please fill name, symbol, price and your opinion.');
      const out = { ...c, isDemo: undefined, category: form.category.value, name: form.name.value.trim(), symbol: form.symbol.value.trim().toUpperCase(),
        currency: form.category.value === 'us' ? '$' : '₹', price: form.price.value.trim(), target: form.target.value.trim(), stopLoss: form.stopLoss.value.trim(),
        status: form.status.value, logo: form.logo.value.trim() || c.logo || '', opinion: form.opinion.value.trim(),
        createdAt: new Date(form.createdAt.value || Date.now()).toISOString(), fundamentals: {} };
      if (form.logo.value.trim()) out.logo = form.logo.value.trim();
      FUNDS.forEach(([k]) => out.fundamentals[k] = form['f_' + k].value.trim());
      const i = data.calls.findIndex(x => x.id === out.id); if (i >= 0) data.calls[i] = out; else data.calls.push(out);
      persist(); go('calls');
    });
  }

  /* ---------- news ---------- */
  function newsList() {
    const items = [...data.news].sort(newest);
    view.innerHTML = `<div class="head"><div><h1>News &amp; views</h1><p class="sub">Your economic news posts with your opinion.</p></div><button class="btn" id="add">+ New article</button></div>
      <div class="table">${items.length ? items.map(n => `<div class="row" data-id="${esc(n.id)}" style="grid-template-columns:minmax(0,3fr) 160px 140px">
        <div class="nm"><div><b>${esc(n.headline)}${n.isDemo ? ' (demo)' : ''}</b><small>${esc(n.source)} · ${fmtDate(n.createdAt)}</small></div></div><div></div>
        <div class="acts"><button class="btn small ghost" data-edit>Edit</button><button class="btn small danger" data-del>Delete</button></div></div>`).join('')
        : '<div class="empty">No articles yet.</div>'}</div>`;
    $('#add').onclick = () => newsForm();
    view.onchange = null;
    view.onclick = e => {
      const row = e.target.closest('.row'); if (!row) return; const n = data.news.find(x => x.id === row.dataset.id);
      if (e.target.matches('[data-edit]')) newsForm(n);
      if (e.target.matches('[data-del]') && confirm(`Delete "${n.headline}"?`)) { data.news = data.news.filter(x => x.id !== n.id); persist(); newsList(); }
    };
  }
  function newsForm(n) {
    const isNew = !n;
    n = n ? { ...n } : { id: uid(), createdAt: new Date().toISOString() };
    view.onclick = null; view.onchange = null;
    view.innerHTML = `<form class="form" id="nf" novalidate>
      <div class="head"><h1>${isNew ? 'New article' : 'Edit article'}</h1><button type="button" class="btn ghost" id="cancel">← Back</button></div>
      <div class="panel"><label>Headline<input name="headline" required value="${esc(n.headline)}" placeholder="e.g. RBI hikes repo rate by 25 bps"></label>
        <label>The news (details)<textarea name="details" rows="5" required>${esc(n.details)}</textarea></label>
        <div class="grid2"><label>Source name<input name="source" required value="${esc(n.source)}" placeholder="e.g. Economic Times"></label>
        <label>Source link <span class="opt">(optional)</span><input name="sourceUrl" value="${esc(n.sourceUrl)}" placeholder="https://…"></label></div>
        <label>Cover image <span class="opt">(upload, optional)</span><input type="file" id="img" accept="image/*"></label>
        <div id="prev">${n.image ? `<img class="thumb" src="${esc(n.image)}" alt=""><button type="button" class="btn small ghost" id="rm">Remove image</button>` : ''}</div>
        <label style="margin-top:14px">Date &amp; time<input type="datetime-local" name="createdAt" value="${toLocalInput(n.createdAt)}"></label></div>
      <div class="panel"><label>My point of view<textarea name="views" rows="6" required>${esc(n.views)}</textarea></label></div>
      <div class="btnrow"><button class="btn" type="submit">${isNew ? 'Post it' : 'Save changes'}</button><button type="button" class="btn ghost" id="cancel2">Cancel</button></div></form>`;
    const form = $('#nf');
    $('#cancel').onclick = $('#cancel2').onclick = () => go('news');
    const showPrev = () => { $('#prev').innerHTML = n.image ? `<img class="thumb" src="${n.image}" alt=""><button type="button" class="btn small ghost" id="rm">Remove image</button>` : ''; const r = $('#rm'); if (r) r.onclick = () => { n.image = ''; showPrev(); }; };
    showPrev();
    $('#img').onchange = async e => { const f = e.target.files[0]; if (f) { n.image = await resizeImage(f, 1100, 'image/jpeg', 0.8); showPrev(); } };
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.headline.value.trim() || !form.details.value.trim() || !form.source.value.trim() || !form.views.value.trim()) return alert('Please fill headline, details, source and your view.');
      const out = { ...n, isDemo: undefined, headline: form.headline.value.trim(), details: form.details.value.trim(), source: form.source.value.trim(),
        sourceUrl: form.sourceUrl.value.trim(), views: form.views.value.trim(), image: n.image || '', createdAt: new Date(form.createdAt.value || Date.now()).toISOString() };
      const i = data.news.findIndex(x => x.id === out.id); if (i >= 0) data.news[i] = out; else data.news.push(out);
      persist(); go('news');
    });
  }

  /* ---------- publish & backup ---------- */
  function publish() {
    view.onclick = null; view.onchange = null;
    view.innerHTML = `<h1>Publish &amp; backup</h1><p class="sub">Your edits live in this browser until you publish them.</p>
      <div class="notice ${Store.hasDraft() ? '' : 'ok'}">${Store.hasDraft() ? '<b>You have unpublished changes.</b>' : 'No pending changes.'}</div>
      <div class="panel"><h3>Publish in 3 steps</h3>
        <ol class="steps"><li>Press <b>Download data.js</b> below.</li><li>Replace the old <code>data.js</code> in your website folder with the downloaded one.</li>
        <li>Upload the folder again to your host (Netlify Drop / GitHub Pages). Visitors now see your updates.</li></ol>
        <div class="btnrow"><button class="btn" id="dl">⬇ Download data.js</button></div></div>
      <div class="panel"><h3>Restore from a file</h3><p class="sub">Moved to a new computer? Load a data.js you saved earlier.</p><input type="file" id="imp" accept=".js,.json"></div>
      <div class="panel"><h3>Discard draft</h3><p class="sub">Throw away unpublished changes and go back to the published data.js.</p><button class="btn danger" id="reset">Discard draft</button></div>`;
    $('#dl').onclick = () => {
      const txt = '/* Published content, generated by the admin panel on ' + new Date().toLocaleString() + ' */\nwindow.SITE_DATA = ' + JSON.stringify(data, null, 2) + ';\n';
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/javascript' })); a.download = 'data.js'; a.click(); URL.revokeObjectURL(a.href);
    };
    $('#imp').onchange = async e => {
      const f = e.target.files[0]; if (!f) return; const t = await f.text();
      try { const j = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)); if (!Array.isArray(j.calls) || !Array.isArray(j.news)) throw 0;
        data = j; persist(); alert('Loaded.'); go('dashboard'); } catch (err) { alert('That file does not look like a data.js from this site.'); }
    };
    $('#reset').onclick = () => { if (confirm('Discard all unpublished changes?')) { Store.clear(); data = Store.load(); go('dashboard'); } };
  }
})();

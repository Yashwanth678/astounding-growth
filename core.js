/* core.js – shared helpers used by every page (storage, cards, popup, carousel, header/footer) */
(function () {
  const C = window.SITE_CONFIG;
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const para = s => esc(s).replace(/\n/g, '<br>');
  const uid = () => 'id' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const fmtDate = iso => {
    const d = new Date(iso); if (isNaN(d)) return '';
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' +
           d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
  };

  const CATS = { short: 'Short term', long: 'Long term', us: 'US stocks' };
  const FUNDS = [['pe', 'P/E'], ['pb', 'P/B'], ['marketCap', 'Market cap'], ['de', 'Debt / Equity'],
                 ['profitGrowth', 'Profit growth'], ['salesGrowth', 'Sales growth'], ['divYield', 'Dividend yield'], ['return1y', '1-year return']];
  const STATUSES = ['Active', 'Target hit', 'Stopped out', 'Closed'];
  const statusClass = s => ({ 'Active': 'st-active', 'Target hit': 'st-hit', 'Stopped out': 'st-stop', 'Closed': 'st-closed' }[s] || 'st-closed');

  /* ---------- Storage: published data.js + your private draft in this browser ---------- */
  const KEY = 'ip_draft';
  const Store = {
    published() { return JSON.parse(JSON.stringify(window.SITE_DATA)); },
    load() { try { const d = localStorage.getItem(KEY); if (d) return JSON.parse(d); } catch (e) {} return this.published(); },
    save(data) { localStorage.setItem(KEY, JSON.stringify(data)); },
    clear() { try { localStorage.removeItem(KEY); } catch (e) {} },
    hasDraft() {
      try { const d = localStorage.getItem(KEY); return !!d && JSON.stringify(JSON.parse(d)) !== JSON.stringify(window.SITE_DATA); }
      catch (e) { return false; }
    }
  };

  /* ---------- Small visual pieces ---------- */
  const mono = t => esc((t || '?').replace(/[^A-Za-z0-9 ]/g, '').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase());
  const logoHTML = c => c.logo ? `<img class="logo" src="${esc(c.logo)}" alt="">` : `<span class="logo mono">${mono(c.symbol || c.name)}</span>`;
  const signClass = v => { const n = parseFloat(String(v).replace(/[^0-9.\-+]/g, '')); return isNaN(n) ? '' : n < 0 ? 'neg' : 'pos'; };

  function callCardHTML(c, opts = {}) {
    const f = c.fundamentals || {};
    return `<article class="card call-card${opts.inline ? ' inline' : ''}" data-id="${esc(c.id)}" tabindex="0" role="button" aria-label="Open ${esc(c.name)}">
      <div class="card-top"><span class="tag">${CATS[c.category] || ''}</span>
        <span>${c.isDemo ? '<span class="badge demo">DEMO</span> ' : ''}<span class="badge ${statusClass(c.status)}">${esc(c.status)}</span></span></div>
      <div class="card-id">${logoHTML(c)}<div><h3>${esc(c.name)}</h3><small>${esc(c.symbol)}</small></div></div>
      <div class="price">${esc(c.currency)}${esc(c.price)}</div>
      <div class="mini">${f.return1y ? `1Y <b class="${signClass(f.return1y)}">${esc(f.return1y)}</b>` : ''}${f.pe ? ` · P/E <b>${esc(f.pe)}</b>` : ''}</div>
      <div class="card-foot"><span>${fmtDate(c.createdAt)}</span><span class="more">Read why →</span></div>
      ${opts.inline ? `<div class="detail">${callDetailHTML(c, true)}</div>` : ''}
    </article>`;
  }

  function callDetailHTML(c, inlineMode) {
    const f = c.fundamentals || {};
    return `<div class="detail-inner">
      <div class="d-head">${logoHTML(c)}<div><h2>${esc(c.name)}</h2><small>${esc(c.symbol)} · ${CATS[c.category] || ''}</small></div>
        <div class="d-price">${esc(c.currency)}${esc(c.price)}<span class="badge ${statusClass(c.status)}">${esc(c.status)}</span></div></div>
      ${(c.target || c.stopLoss) ? `<div class="levels">
        ${c.target ? `<div><small>Target</small><b class="pos">${esc(c.currency)}${esc(c.target)}</b></div>` : ''}
        ${c.stopLoss ? `<div><small>Stop-loss</small><b class="neg">${esc(c.currency)}${esc(c.stopLoss)}</b></div>` : ''}</div>` : ''}
      <div class="funds">${FUNDS.map(([k, l]) => `<div class="fund"><small>${l}</small><b class="${k === 'return1y' ? signClass(f[k]) : ''}">${esc(f[k] || '-')}</b></div>`).join('')}</div>
      <div class="opinion"><h4>Why I like it now</h4><p>${para(c.opinion)}</p></div>
      <div class="stamp">Posted ${fmtDate(c.createdAt)}</div>
      <p class="fine">Personal opinion, not investment advice. Do your own research.</p>
    </div>`;
  }

  function newsCardHTML(n, opts = {}) {
    const img = n.image ? `<div class="news-img" style="background-image:url('${esc(n.image)}')"></div>` : `<div class="news-img ph"><span>%</span></div>`;
    return `<article class="card news-card${opts.inline ? ' inline' : ''}" data-id="${esc(n.id)}" tabindex="0" role="button">
      ${img}
      <div class="news-body"><div class="card-top"><span class="tag">${esc(n.source)}</span>${n.isDemo ? '<span class="badge demo">DEMO</span>' : ''}</div>
        <h3>${esc(n.headline)}</h3>
        <div class="card-foot"><span>${fmtDate(n.createdAt)}</span><span class="more">Read my view →</span></div></div>
      ${opts.inline ? `<div class="detail">${newsDetailHTML(n)}</div>` : ''}
    </article>`;
  }

  function newsDetailHTML(n) {
    return `<div class="detail-inner">
      ${n.image ? `<div class="news-hero" style="background-image:url('${esc(n.image)}')"></div>` : ''}
      <h2>${esc(n.headline)}</h2>
      <p>${para(n.details)}</p>
      <p class="source">Source: ${n.sourceUrl ? `<a href="${esc(n.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(n.source)}</a>` : esc(n.source)}</p>
      <div class="opinion"><h4>My point of view</h4><p>${para(n.views)}</p></div>
      <div class="stamp">Posted ${fmtDate(n.createdAt)}</div>
    </div>`;
  }

  function investorCardHTML(i) {
    const face = i.photo ? `<img class="face" src="${esc(i.photo)}" alt="${esc(i.name)}">` : `<span class="face mono">${mono(i.name)}</span>`;
    return `<article class="card inv-card" data-id="${esc(i.id)}" tabindex="0" role="button" aria-label="Open quote by ${esc(i.name)}">
      ${face}<h3>${esc(i.name)}</h3><small>${esc(i.role)}</small>
      <blockquote>“${esc(i.quote)}”</blockquote><span class="more">Why it's my philosophy →</span></article>`;
  }
  function investorDetailHTML(i) {
    const face = i.photo ? `<img class="face lg" src="${esc(i.photo)}" alt="">` : `<span class="face lg mono">${mono(i.name)}</span>`;
    return `<div class="detail-inner center">${face}<h2>${esc(i.name)}</h2><small>${esc(i.role)}</small>
      <blockquote class="big">“${esc(i.quote)}”</blockquote>
      <div class="opinion"><h4>Why I take this as my philosophy</h4><p>${para(i.why)}</p></div></div>`;
  }

  /* ---------- Popup (opens at 40% of the screen width, with a Close button) ---------- */
  let lastFocus = null;
  function closeModal() {
    const o = $('.overlay'); if (!o) return;
    o.remove(); document.body.classList.remove('lock'); if (lastFocus) lastFocus.focus();
  }
  function openModal(html) {
    closeModal(); lastFocus = document.activeElement;
    const o = document.createElement('div'); o.className = 'overlay';
    o.innerHTML = `<div class="modal" role="dialog" aria-modal="true"><button class="modal-close" type="button">✕ Close</button><div class="modal-body">${html}</div></div>`;
    o.addEventListener('click', e => { if (e.target === o) closeModal(); });
    $('.modal-close', o).addEventListener('click', closeModal);
    document.body.appendChild(o); document.body.classList.add('lock'); $('.modal-close', o).focus();
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* ---------- Left/right movable card strip (drag, swipe, arrow buttons) ---------- */
  function makeCarousel(host, items, renderCard, onOpen) {
    host.innerHTML = `<div class="car"><button class="car-btn prev" type="button" aria-label="Scroll left">‹</button>
      <div class="car-track">${items.map(x => renderCard(x)).join('')}</div>
      <button class="car-btn next" type="button" aria-label="Scroll right">›</button></div>`;
    const track = $('.car-track', host);
    $('.prev', host).onclick = () => track.scrollBy({ left: -track.clientWidth * 0.8, behavior: 'smooth' });
    $('.next', host).onclick = () => track.scrollBy({ left: track.clientWidth * 0.8, behavior: 'smooth' });
    let down = false, startX = 0, startLeft = 0, moved = false;
    track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft; });
    window.addEventListener('pointermove', e => {
      if (!down) return; const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) { moved = true; track.classList.add('dragging'); }
      if (moved) track.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', () => { down = false; setTimeout(() => track.classList.remove('dragging'), 0); });
    const open = e => {
      if (moved) { moved = false; return; }
      if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('[data-id]'); if (card) { e.preventDefault(); onOpen(card.dataset.id); }
    };
    track.addEventListener('click', open); track.addEventListener('keydown', open);
  }

  /* ---------- Vertical list where a card expands in place ---------- */
  function makeList(host, items, renderCard) {
    host.innerHTML = items.map(x => renderCard(x, { inline: true })).join('');
    const toggle = e => {
      if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
      if (e.target.closest('.detail a')) return;
      const card = e.target.closest('.card'); if (!card) return;
      if (e.target.closest('.detail')) return;
      e.preventDefault(); card.classList.toggle('open');
    };
    host.addEventListener('click', toggle); host.addEventListener('keydown', toggle);
  }

  /* ---------- Image helper (admin): shrink uploads so the browser can store them ---------- */
  function resizeImage(file, maxW, type, q) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onerror = reject;
      r.onload = () => {
        const img = new Image(); img.onerror = reject;
        img.onload = () => {
          const s = Math.min(1, maxW / img.width), cv = document.createElement('canvas');
          cv.width = Math.round(img.width * s); cv.height = Math.round(img.height * s);
          cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
          resolve(cv.toDataURL(type, q));
        };
        img.src = r.result;
      };
      r.readAsDataURL(file);
    });
  }

  /* ---------- Header, footer, draft banner (injected on every public page) ---------- */
  function chrome(page) {
    const h = $('#site-header'), f = $('#site-footer');
    if (h) h.innerHTML = `<div class="wrap nav">
      <a class="brand" href="${page === 'home' ? '#home' : 'index.html'}"><svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#1f4a39"/><path d="M6 22l7-7 5 4 8-10" fill="none" stroke="#b9dcc6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${esc(C.siteName)}</span></a>
      <nav>${[['home', 'Home'], ['recommendations', 'Recommendations'], ['news', 'News &amp; Views'], ['contact', 'Contact']]
        .map(([id, t]) => `<a href="${page === 'home' ? '' : 'index.html'}#${id}" data-sec="${id}">${t}</a>`).join('')}</nav></div>`;
    if (f) f.innerHTML = `<div class="wrap">
      <p class="script">Thank you for stopping by</p>
      <p class="script small">Wishing you patience, profits &amp; peace of mind. Happy investing!</p>
      <p class="fine">${esc(C.disclaimer)}</p>
      <p class="fine">© ${new Date().getFullYear()} ${esc(C.siteName)} · Made with care by ${esc(C.ownerName)}</p></div>`;
    if (page === 'home' && 'IntersectionObserver' in window) {
      const links = $$('nav a[data-sec]');
      const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle('on', a.dataset.sec === en.target.id)); }), { rootMargin: '-35% 0px -60% 0px' });
      ['home', 'recommendations', 'news', 'contact'].forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    }
    if (Store.hasDraft() && !document.body.dataset.admin) {
      const b = document.createElement('div'); b.className = 'draft-banner';
      b.innerHTML = 'Preview: you are seeing your <b>unpublished draft</b> (visitors don\'t). <a href="admin.html">Open admin</a> · <button type="button" id="discard">Discard draft</button>';
      document.body.prepend(b);
      $('#discard', b).onclick = () => { Store.clear(); location.reload(); };
    }
  }

  window.IP = { $, $$, esc, para, uid, fmtDate, CATS, FUNDS, STATUSES, Store, callCardHTML, callDetailHTML, newsCardHTML, newsDetailHTML,
                investorCardHTML, investorDetailHTML, openModal, closeModal, makeCarousel, makeList, resizeImage, chrome, logoHTML };
})();

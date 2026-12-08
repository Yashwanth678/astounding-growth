/* site.js – the logic for the 3 public pages (home, recommendations, read). Picks the right code by <body data-page="..."> */
(function () {
  const { $, $$, esc, Store, CATS, makeCarousel, makeList, openModal, callCardHTML, callDetailHTML, newsCardHTML, newsDetailHTML,
          investorCardHTML, investorDetailHTML, chrome } = IP;
  const C = window.SITE_CONFIG;
  const data = Store.load();
  const page = document.body.dataset.page;
  const newest = (a, b) => new Date(b.createdAt) - new Date(a.createdAt);
  const empty = t => `<p class="empty">${t}</p>`;
  document.title = C.siteName + ({ home: ' · Stock ideas & economy views', recs: ' · Recommendations', read: ' · News & Views' }[page] || '');
  chrome(page);

  /* ================= HOME ================= */
  function home() {
    $$('[data-cfg]').forEach(el => { el.textContent = C[el.dataset.cfg] || ''; });

    const inv = data.investors.slice(0, 3);          // only 3 cards, no scrolling
    $('#investors').innerHTML = inv.map(investorCardHTML).join('');
    const openInv = e => {
      if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('[data-id]'); if (!card) return; e.preventDefault();
      openModal(investorDetailHTML(inv.find(i => i.id === card.dataset.id)));
    };
    $('#investors').addEventListener('click', openInv); $('#investors').addEventListener('keydown', openInv);

    const calls = [...data.calls].sort(newest).slice(0, C.maxHomeCards || 8);
    if (calls.length) makeCarousel($('#home-calls'), calls, callCardHTML, id => openModal(callDetailHTML(data.calls.find(c => c.id === id))));
    else $('#home-calls').innerHTML = empty('No recommendations yet. Check back soon.');

    const latest = [...data.news].sort(newest)[0];
    $('#home-news').innerHTML = latest ? newsCardHTML(latest) : empty('No articles yet.');
    if (latest) $('#home-news').addEventListener('click', e => { if (e.target.closest('.card')) openModal(newsDetailHTML(latest)); });

    contact();
  }

  function contact() {
    const mail = $('#contact-email'); mail.href = 'mailto:' + C.email; mail.textContent = C.email;
    $('#upi-id').textContent = C.upiId;
    const uri = `upi://pay?pa=${encodeURIComponent(C.upiId)}&pn=${encodeURIComponent(C.upiName || C.ownerName)}&cu=INR&tn=${encodeURIComponent('Thank you')}`;
    $('#upi-open').href = uri;
    const box = $('#qr');
    if (C.upiQrImage) box.innerHTML = `<img src="${esc(C.upiQrImage)}" alt="UPI QR code" width="180" height="180">`;
    else if (window.QRCode) new QRCode(box, { text: uri, width: 180, height: 180, colorDark: '#0f4c3a', colorLight: '#ffffff' });
    else box.textContent = 'QR unavailable offline, use the UPI ID.';
  }

  /* ================= RECOMMENDATIONS ================= */
  function recs() {
    let tab = ['short', 'long', 'us'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'short';
    const tabs = $('#tabs'), list = $('#calls-list'), filter = $('#status-filter');
    function draw() {
      $$('button', tabs).forEach(b => b.setAttribute('aria-selected', b.dataset.tab === tab));
      let items = data.calls.filter(c => c.category === tab).sort(newest);
      if (filter.value === 'active') items = items.filter(c => c.status === 'Active');
      if (filter.value === 'past') items = items.filter(c => c.status !== 'Active');
      $('#count').textContent = items.length + ' call' + (items.length === 1 ? '' : 's');
      if (items.length) makeList(list, items, callCardHTML); else list.innerHTML = empty('Nothing here yet.');
    }
    tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; tab = b.dataset.tab; history.replaceState(null, '', '#' + tab); draw(); });
    filter.addEventListener('change', draw);
    draw();
  }

  /* ================= READ ================= */
  function read() {
    const items = [...data.news].sort(newest);
    const list = $('#news-list');
    if (items.length) makeList(list, items, newsCardHTML); else list.innerHTML = empty('No articles yet.');
  }

  ({ home, recs, read }[page] || (() => {}))();
})();

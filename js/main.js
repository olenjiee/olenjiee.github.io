/* Olenjiee site — vanilla JS */
(function () {
  'use strict';
  var CFG = window.OLJ_CONFIG || { links: {}, queue: {} };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- toast ---------- */
  var toastEl = $('#toast'), toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  /* ---------- links (from config) ---------- */
  $$('[data-link]').forEach(function (a) {
    var url = (CFG.links || {})[a.dataset.link];
    if (a.dataset.link === 'discord' && CFG.links.discordUsername && a.closest('.socials')) a.lastChild.textContent = 'Discord: ' + CFG.links.discordUsername;
    if (url) { a.href = url; return; }
    a.setAttribute('href', '#');
    a.removeAttribute('target');
    var dUser = (CFG.links || {}).discordUsername;
    if (a.dataset.link === 'discord' && dUser) {
      a.setAttribute('aria-label', 'Copy Discord username ' + dUser);
      a.title = 'Click to copy';
      if (a.closest('.socials')) a.lastChild.textContent = 'Discord: ' + dUser;
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var done = function () { toast('Discord username "' + dUser + '" copied ✦ add me there!'); };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(dUser).then(done, function () { toast('Add me on Discord: ' + dUser + ' ✦'); });
        else toast('Add me on Discord: ' + dUser + ' ✦');
      });
      return;
    }
    a.addEventListener('click', function (e) { e.preventDefault(); toast('Link coming soon ✦'); });
  });

  /* ---------- live chat (Tawk.to) ---------- */
  if (/^https:\/\/embed\.tawk\.to\/[\w-]+\/[\w-]+$/.test(CFG.tawkSrc || '')) {
    // Tawk dipasang "embedded" di dalam bingkai #chat-win, jadi bubble bulat bawaannya tidak muncul.
    var fab = $('#chat-fab'), chatWin = $('#chat-win'), chatDot = $('#chat-dot');
    var openChat = function () {
      chatWin.hidden = false; fab.hidden = true; chatDot.hidden = true;
      fab.setAttribute('aria-expanded', 'true'); $('#chat-close').focus();
    };
    var closeChat = function () {
      chatWin.hidden = true; fab.hidden = false;
      fab.setAttribute('aria-expanded', 'false'); fab.focus();
    };
    // Warna & huruf tema untuk isi chat. Kalau Tawk mengubah strukturnya, chat tetap jalan dengan tampilan bawaan.
    var CHAT_CSS = '*{font-family:"Space Grotesk",system-ui,sans-serif!important}' +
      '.tawk-toolbar,.tawk-overlay-header{background:#2A1645!important}' +
      '.tawk-toolbar-agent-name,.tawk-overlay-title{font-family:"Chakra Petch",sans-serif!important;font-weight:700!important}' +
      '.tawk-router-view,.tawk-main-panel,html body .tawk-main-panel .tawk-chat-panel,.tawk-overlay{background:#F6EEFF!important}' +
      'html body .tawk-main-panel .tawk-home-bg{background:#2A1645!important}' +
      '.tawk-agent-chat-bubble{background:#FFFFFF!important;color:#2A1645!important;border:2px solid #2A1645!important;border-radius:14px!important}' +
      '.tawk-agent-chat-bubble *{color:#2A1645!important}' +
      '.tawk-visitor-chat-bubble{background:#2A1645!important;color:#FFFFFF!important;border-radius:14px!important}' +
      '.tawk-message-bubble span[style*="translate"]{background:#F6EEFF!important}' +
      '.tawk-footer{border-top:2px solid #2A1645!important}';
    // Nama & foto bawaan Tawk ("Customer Support") diganti jadi Olenjiee di semua halaman chat.
    var AVATAR = new URL('img/chat-avatar.jpg', document.baseURI).href;
    var CHAT_TEXT = { 'Customer Support': 'Olenjiee', 'We typically reply in a few minutes': 'I usually reply in a few minutes ♡' };
    var brandChat = function (d) {
      Array.prototype.forEach.call(d.querySelectorAll('p,span,div'), function (n) {
        var t = n.firstChild;
        if (!t || t !== n.lastChild || t.nodeType !== 3 || n.closest('.tawk-chat-bubble')) return;
        var k = t.nodeValue.trim();
        if (CHAT_TEXT.hasOwnProperty(k)) t.nodeValue = CHAT_TEXT[k];
      });
      Array.prototype.forEach.call(d.querySelectorAll('.tawk-avatar img[src*="default-profile"]'), function (i) { i.src = AVATAR; });
    };
    var themeChat = function () {
      try {
        var d = $('#olj-tawk iframe').contentDocument;
        if (d.getElementById('olj-theme')) return;
        var f = d.createElement('link'); f.rel = 'stylesheet';
        f.href = 'https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@700&family=Space+Grotesk:wght@400;500;700&display=swap';
        var st = d.createElement('style'); st.id = 'olj-theme'; st.textContent = CHAT_CSS;
        d.head.appendChild(f); d.head.appendChild(st);
        brandChat(d);
        new MutationObserver(function () { brandChat(d); }).observe(d.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['src'] });
      } catch (err) { /* tampilan bawaan Tawk */ }
    };
    window.Tawk_API = window.Tawk_API || {}; window.Tawk_LoadStart = new Date();
    Tawk_API.embedded = 'olj-tawk';
    Tawk_API.onLoad = function () { $('#chat-wait').hidden = true; themeChat(); };
    Tawk_API.onChatMessageAgent = function () { if (chatWin.hidden) chatDot.hidden = false; };
    var ts = document.createElement('script');
    ts.async = true; ts.src = CFG.tawkSrc; ts.charset = 'UTF-8'; ts.setAttribute('crossorigin', '*');
    document.head.appendChild(ts);
    fab.hidden = false;
    fab.addEventListener('click', openChat);
    $('#chat-close').addEventListener('click', closeChat);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !openDlg && !chatWin.hidden) closeChat(); });
    $$('[data-chat]').forEach(function (b) {
      b.removeAttribute('data-link'); b.removeAttribute('target'); b.setAttribute('href', '#');
      b.addEventListener('click', function (e) { e.preventDefault(); openChat(); });
    });
  }

  /* ---------- hero slideshow ---------- */
  (function () {
    var slides = $$('#hero-slides .hero-img'), dotsBox = $('#hero-dots');
    if (slides.length < 2) { dotsBox.hidden = true; return; }
    var cur = 0, timer = null, DELAY = 5000; // 5 detik per gambar
    slides.forEach(function (s, i) { if (i > 0) s.loading = 'lazy'; });
    var dots = slides.map(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', 'Artwork ' + (i + 1) + ': ' + s.alt);
      b.addEventListener('click', function () { show(i); restart(); });
      dotsBox.appendChild(b); return b;
    });
    function show(i) {
      slides[cur].classList.remove('is-on');
      cur = (i + slides.length) % slides.length;
      slides[cur].classList.add('is-on');
      dots.forEach(function (d, k) { d.setAttribute('aria-current', String(k === cur)); });
    }
    function restart() { clearInterval(timer); if (!reduceMotion) timer = setInterval(function () { if (!document.hidden) show(cur + 1); }, DELAY); }
    show(0); restart();
  })();

  /* ---------- mobile menu ---------- */
  var menuBtn = $('.menu-btn'), nav = $('#nav');
  function setMenu(open) { nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.textContent = open ? '×' : '☰'; }
  menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  $$('a, button', nav).forEach(function (el) { el.addEventListener('click', function () { setMenu(false); }); });

  /* ---------- reveal + active nav ---------- */
  var slides = $$('.slide');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    slides.forEach(function (s) { s.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); } });
    }, { threshold: 0.12 });
    slides.forEach(function (s) { io.observe(s); });
  }
  if ('IntersectionObserver' in window) {
    var navLinks = $$('.nav a[href^="#"]');
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id); if (a.hasAttribute('aria-current')) a.setAttribute('aria-current', 'true'); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    slides.forEach(function (s) { navIO.observe(s); });
  }

  /* ---------- dialogs (order + lightbox) ---------- */
  var lastFocus = null, openDlg = null;
  var FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function openDialog(el) {
    lastFocus = document.activeElement;
    el.hidden = false; el.classList.add('open'); openDlg = el;
    document.body.style.overflow = 'hidden';
    var f = $$(FOCUSABLE, el); if (f.length) f[0].focus();
  }
  function closeDialog() {
    if (!openDlg) return;
    openDlg.classList.remove('open'); openDlg.hidden = true; openDlg = null;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('keydown', function (e) {
    if (!openDlg) return;
    if (e.key === 'Escape') { e.preventDefault(); closeDialog(); return; }
    if (e.key === 'Tab') {
      var f = $$(FOCUSABLE, openDlg).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    if (openDlg === lb && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { stepLb(e.key === 'ArrowRight' ? 1 : -1); }
  });
  $$('.modal, .lightbox').forEach(function (m) {
    m.addEventListener('click', function (e) {
      if (e.target === m) { closeDialog(); return; }
      var c = e.target.closest('[data-close]');
      if (c) { var href = c.getAttribute('href'); closeDialog(); if (href && href.charAt(0) === '#') { e.preventDefault(); var t = $(href); if (t) t.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); } }
    });
  });

  var orderModal = $('#order-modal');
  var orderTitle = $('#order-title'), L = CFG.links || {}, SV = CFG.services || {};
  function setOpt(kind, url) {
    $$('.opt[data-link="' + kind + '"]', orderModal).forEach(function (a) { if (url) { a.href = url; a.target = '_blank'; } });
  }
  $$('[data-order]').forEach(function (b) {
    b.addEventListener('click', function () {
      var s = SV[b.dataset.order] || null;
      setOpt('fiverr', (s && s.fiverr) || L.fiverr);
      setOpt('kofi', (s && s.kofi) || L.kofi);
      orderTitle.textContent = s ? 'How do you want to order ' + s.name + '?' : 'How do you want to order?';
      openDialog(orderModal);
    });
  });

  /* ---------- gallery ---------- */
  var tiles = $$('#grid .tile'), filterBtns = $$('[data-filter]'), moreBtn = $('#more-btn');
  var showAll = false, current = 'all';
  function applyFilter() {
    tiles.forEach(function (t) {
      var match = current === 'all' || t.dataset.cat === current;
      var extraHidden = current === 'all' && !showAll && t.hasAttribute('data-extra');
      t.hidden = !match || extraHidden;
    });
    moreBtn.parentElement.hidden = current !== 'all';
    moreBtn.textContent = showAll ? 'Show less' : 'View all work';
    moreBtn.setAttribute('aria-expanded', String(showAll));
  }
  filterBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      current = b.dataset.filter;
      filterBtns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      applyFilter();
    });
  });
  moreBtn.addEventListener('click', function () { showAll = !showAll; applyFilter(); });
  applyFilter();

  var lb = $('#lightbox'), lbImg = $('#lb-img'), lbCap = $('#lb-cap'), lbName = $('#lb-name'), lbIndex = 0;
  function visibleTiles() { return tiles.filter(function (t) { return !t.hidden; }); }
  function showLb(tile) {
    var img = tile.querySelector('img');
    lbImg.src = tile.dataset.full; lbImg.alt = img.alt;
    lbCap.textContent = img.alt;
    lbName.textContent = tile.dataset.full.split('/').pop();
    lbIndex = visibleTiles().indexOf(tile);
  }
  function stepLb(d) { var v = visibleTiles(); if (!v.length) return; lbIndex = (lbIndex + d + v.length) % v.length; showLb(v[lbIndex]); }
  tiles.forEach(function (t) { t.addEventListener('click', function () { showLb(t); openDialog(lb); }); });
  $('#lb-prev').addEventListener('click', function () { stepLb(-1); });
  $('#lb-next').addEventListener('click', function () { stepLb(1); });

  /* ---------- queue ---------- */
  var STAGES = ['Sketch', 'Line art', 'Coloring', 'Finishing', 'Done'];
  var PCT = { 'waiting': 0, 'sketch': 10, 'line art': 35, 'lineart': 35, 'coloring': 60, 'colouring': 60, 'finishing': 85, 'done': 100 };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function parseCSV(text) {
    var rows = [], row = [], f = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(f); f = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
      else f += c;
    }
    if (f || row.length) { row.push(f); rows.push(row); }
    var head = (rows.shift() || []).map(function (h) { return h.trim().toLowerCase(); });
    return rows.filter(function (r) { return r.some(function (x) { return x.trim(); }); }).map(function (r) {
      var o = {}; head.forEach(function (h, k) { o[h] = (r[k] || '').trim(); }); return o;
    });
  }
  function clientName(n) { n = (n || '').trim(); return (!n || /^(anon|anonim|anonymous)$/i.test(n)) ? 'Anonymous' : n; }
  function renderQueue(data) {
    var rows = data.rows || [];
    var body = $('#q-body');
    if (!rows.length) { body.innerHTML = '<tr><td colspan="5">The queue is empty right now ✦</td></tr>'; }
    else {
      body.innerHTML = rows.map(function (r, i) {
        var st = (r.tahap || 'Waiting').trim(), key = st.toLowerCase();
        var pct = PCT.hasOwnProperty(key) ? PCT[key] : 0;
        var at = -1; STAGES.forEach(function (n, k) { if (n.toLowerCase() === key || (key === 'lineart' && k === 1) || (key === 'colouring' && k === 2)) at = k; });
        var chips = at < 0 ? '<span class="chip">Waiting</span>' : STAGES.map(function (n, k) {
          return '<span class="chip' + (k < at || (k === at && at === 4) ? ' done' : k === at ? ' now' : '') + '">' + n + '</span>';
        }).join('');
        return '<tr><td class="q-no">' + String(i + 1).padStart(2, '0') + '</td><td class="q-code">' + esc(clientName(r.klien)) + '</td><td class="q-svc">' + esc(r.layanan) + '</td><td><div class="chips">' + chips + '</div></td>' +
          '<td><div class="bar-wrap"><div class="bar" role="progressbar" aria-label="Progress ' + esc(clientName(r.klien)) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i data-w="' + pct + '%"></i></div><span class="pct">' + pct + '%</span></div></td></tr>';
      }).join('');
      requestAnimationFrame(function () { setTimeout(function () { $$('.bar i', body).forEach(function (b) { b.style.width = b.dataset.w; }); }, reduceMotion ? 0 : 300); });
    }
    var active = rows.filter(function (r) { return (r.tahap || '').trim().toLowerCase() !== 'done'; }).length;
    var max = Number(CFG.queue.maxSlots) || 5;
    var open = Math.max(0, max - active);
    $('#q-count').textContent = active;
    $('#q-open').textContent = open;
    $('#slots-left').textContent = open;
    if (open === 1) $('#hero-status').lastElementChild.lastChild.textContent = ' slot left';
    var status = $('#hero-status');
    if (open === 0) { status.classList.add('closed'); status.lastElementChild.textContent = 'Queue full · join the waitlist'; }
    var updated = data.updated || rows.map(function (r) { return r.update || ''; }).sort().pop() || '';
    $('#q-updated').textContent = updated || '–';
    $('#q-example-flag').innerHTML = data.example ? '<span class="q-example">EXAMPLE</span>These are example rows, not real orders. ' : '';
  }
  function loadFallback() {
    return fetch(CFG.queue.fallbackJson || 'data/queue.json', { cache: 'no-store' }).then(function (r) { return r.json(); });
  }
  (CFG.queue.sheetCsvUrl
    ? fetch(CFG.queue.sheetCsvUrl, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (t) { return { rows: parseCSV(t) }; }).catch(loadFallback)
    : loadFallback()
  ).then(renderQueue).catch(function () {
    $('#q-body').innerHTML = '<tr><td colspan="5">Queue could not be loaded. Please check back later.</td></tr>';
  });

  /* ---------- cursor + star trail ---------- */
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine && !reduceMotion) {
    document.documentElement.classList.add('has-cursor');
    var t1 = $('.trail.t1'), t2 = $('.trail.t2');
    var mx = -100, my = -100, a = { x: -100, y: -100 }, b = { x: -100, y: -100 }, started = false;
    window.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      if (!started) { started = true; a.x = b.x = mx; a.y = b.y = my; t1.classList.add('on'); t2.classList.add('on'); requestAnimationFrame(tick); }
    }, { passive: true });
    document.addEventListener('mouseleave', function () { t1.classList.remove('on'); t2.classList.remove('on'); });
    document.addEventListener('mouseenter', function () { if (started) { t1.classList.add('on'); t2.classList.add('on'); } });
    var tick = function () {
      a.x += (mx + 14 - a.x) * 0.22; a.y += (my + 16 - a.y) * 0.22;
      b.x += (mx + 26 - b.x) * 0.1; b.y += (my + 30 - b.y) * 0.1;
      t1.style.transform = 'translate(' + a.x + 'px,' + a.y + 'px)';
      t2.style.transform = 'translate(' + b.x + 'px,' + b.y + 'px)';
      requestAnimationFrame(tick);
    };
  }
})();
